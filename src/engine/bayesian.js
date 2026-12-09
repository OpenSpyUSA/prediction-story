/**
 * Pack-agnostic 64-State Causal Bayesian Network Engine.
 * Supports:
 * - Arbitrary 6-variable DAG & CPT (including runtime customCpt overrides)
 * - Empirical sensor Bayes factors (confirmed / falsified)
 * - Hard-conditioning locks (YES=1 / NO=0) with forward & backward inference
 * - Minimum-KL Iterative Proportional Fitting (IPF) for continuous What-If sliders
 * - Shannon Mutual Information I(W; Xi) & KL Divergence vs. Market Consensus
 */

function mergeCpt(baseCpt, customCpt = {}) {
  const merged = {};
  for (const [id, node] of Object.entries(baseCpt)) {
    const override = customCpt?.[id];
    if (!override) {
      merged[id] = node;
    } else {
      merged[id] = {
        ...node,
        prior: override.prior !== undefined ? override.prior : node.prior,
        table: override.table ? { ...node.table, ...override.table } : node.table,
      };
    }
  }
  return merged;
}

function buildPriorJointStates(pack, cpt, rootOverrides = {}) {
  const order = pack.variableOrder;
  const states = [];

  for (let mask = 0; mask < 64; mask += 1) {
    const assignment = {};
    for (let idx = 0; idx < order.length; idx += 1) {
      assignment[order[idx]] = (mask >> idx) & 1;
    }

    let prob = 1.0;
    for (const varId of order) {
      const node = cpt[varId];
      let pYes;
      if (!node.parents || node.parents.length === 0) {
        pYes = rootOverrides[varId] !== undefined ? rootOverrides[varId] : node.prior;
      } else {
        const key = node.parents.map((pid) => assignment[pid]).join(',');
        pYes = node.table[key];
      }
      prob *= assignment[varId] === 1 ? pYes : 1 - pYes;
    }

    const { regimeId, worldId } = pack.classifyState(assignment);
    states.push({
      mask,
      assignment,
      regimeId,
      worldId,
      prob,
    });
  }

  return states;
}

function normalizeStates(states) {
  const total = states.reduce((acc, s) => acc + s.prob, 0);
  if (total <= 0) return states;
  return states.map((s) => ({ ...s, prob: s.prob / total }));
}

function computeMarginals(states, order) {
  const marginals = {};
  for (const varId of order) {
    let sum = 0;
    for (const s of states) {
      if (s.assignment[varId] === 1) sum += s.prob;
    }
    marginals[varId] = sum;
  }
  return marginals;
}

function applyIPF(states, targets = {}, locks = {}, iterations = 24) {
  const activeTargets = Object.entries(targets).filter(([id, val]) => {
    if (locks[id] === 0 || locks[id] === 1) return false;
    return Number.isFinite(val);
  });

  if (activeTargets.length === 0) return states;

  let current = states.map((s) => ({ ...s }));

  for (let iter = 0; iter < iterations; iter += 1) {
    for (const [varId, rawTarget] of activeTargets) {
      const target = Math.min(0.99, Math.max(0.01, rawTarget));
      let massYes = 0;
      let massNo = 0;
      for (const s of current) {
        if (s.assignment[varId] === 1) massYes += s.prob;
        else massNo += s.prob;
      }

      if (massYes <= 1e-12 || massNo <= 1e-12) continue;

      const scaleYes = target / massYes;
      const scaleNo = (1 - target) / massNo;

      for (const s of current) {
        s.prob *= s.assignment[varId] === 1 ? scaleYes : scaleNo;
      }
    }
    current = normalizeStates(current);
  }

  return current;
}

export function runBayesianInference(
  pack,
  {
    baseMarginals = {},
    evidenceStates = {},
    locks = {},
    whatIfTargets = {},
    customCpt = {},
  } = {}
) {
  const order = pack.variableOrder;
  const cpt = mergeCpt(pack.causalCpt, customCpt);

  const rootOverrides = {};
  for (const varId of order) {
    const hasCustomPrior = customCpt?.[varId]?.prior !== undefined;
    if (
      !hasCustomPrior &&
      (!cpt[varId].parents || cpt[varId].parents.length === 0) &&
      Number.isFinite(baseMarginals[varId])
    ) {
      rootOverrides[varId] = baseMarginals[varId];
    }
  }

  let states = buildPriorJointStates(pack, cpt, rootOverrides);
  const naturalMarginals = computeMarginals(states, order);

  // Run IPF only when customCpt is inactive AND at least one explicit baseMarginal
  // (e.g., a direct live child market) deviates from pure forward DAG propagation (>0.004).
  const hasCustomCpt = customCpt && Object.keys(customCpt).length > 0;
  if (!hasCustomCpt) {
    const explicitEntries = order.filter((id) => Number.isFinite(baseMarginals[id]));
    const needsChildIpf = explicitEntries.some(
      (id) => Math.abs(baseMarginals[id] - naturalMarginals[id]) > 0.004
    );
    if (needsChildIpf) {
      const allBaselineTargets = Object.fromEntries(
        explicitEntries.map((id) => [id, baseMarginals[id]])
      );
      states = applyIPF(states, allBaselineTargets, {}, 24);
    }
  }

  const baselinePriorStates = states;
  const baselineMarginals = computeMarginals(baselinePriorStates, order);

  // Step 2: Empirical sensors (Bayes factors)
  let evidenceStatesDist = baselinePriorStates.map((s) => ({ ...s }));
  const appliedEvidence = [];

  for (const item of pack.evidenceSensors || []) {
    const status = evidenceStates[item.id];
    if (status !== 'confirmed' && status !== 'falsified') continue;

    appliedEvidence.push({ id: item.id, code: item.code, title: item.title, status });

    for (const impact of item.impacts || []) {
      const lr = status === 'confirmed' ? impact.lrConfirm : impact.lrFalsify;
      if (!Number.isFinite(lr) || lr <= 0) continue;
      for (const s of evidenceStatesDist) {
        if (s.assignment[impact.marketId] === 1) {
          s.prob *= lr;
        }
      }
      evidenceStatesDist = normalizeStates(evidenceStatesDist);
    }
  }

  const postEvidenceMarginals = computeMarginals(evidenceStatesDist, order);

  // Step 3: Hard-conditioning locks
  let conditionedStates = evidenceStatesDist.map((s) => ({ ...s }));
  const activeLocks = Object.entries(locks).filter(([, v]) => v === 0 || v === 1);
  if (activeLocks.length > 0) {
    for (const [varId, requiredVal] of activeLocks) {
      for (const s of conditionedStates) {
        if (s.assignment[varId] !== requiredVal) {
          s.prob = 0;
        }
      }
    }
    const remainingMass = conditionedStates.reduce((acc, s) => acc + s.prob, 0);
    if (remainingMass > 1e-12) {
      conditionedStates = normalizeStates(conditionedStates);
    } else {
      conditionedStates = evidenceStatesDist.map((s) => ({ ...s }));
    }
  }

  // Step 4: Continuous What-If sliders via IPF
  const finalStates = applyIPF(conditionedStates, whatIfTargets, locks, 24);
  const finalMarginals = computeMarginals(finalStates, order);

  const regimes = Object.fromEntries(pack.regimes.map((r) => [r.id, 0]));
  const worldIds = Object.keys(pack.worlds);
  const worlds = Object.fromEntries(worldIds.map((id) => [id, 0]));

  for (const s of finalStates) {
    regimes[s.regimeId] += s.prob;
    worlds[s.worldId] += s.prob;
  }

  const worldEntropyBits = Object.values(worlds).reduce((acc, p) => {
    if (p <= 1e-12) return acc;
    return acc - p * Math.log2(p);
  }, 0);

  const sensitivity = order
    .map((varId) => {
      let mi = 0;
      for (const val of [0, 1]) {
        const pVal = val === 1 ? finalMarginals[varId] : 1 - finalMarginals[varId];
        if (pVal <= 1e-12) continue;

        for (const worldId of worldIds) {
          const pWorld = worlds[worldId];
          if (pWorld <= 1e-12) continue;

          let pJoint = 0;
          for (const s of finalStates) {
            if (s.assignment[varId] === val && s.worldId === worldId) {
              pJoint += s.prob;
            }
          }
          if (pJoint > 1e-12) {
            mi += pJoint * Math.log2(pJoint / (pVal * pWorld));
          }
        }
      }

      return {
        marketId: varId,
        code: pack.shortCodes[varId],
        name: cpt[varId].name,
        mutualInfoBits: Math.max(0, mi),
        shareOfEntropy: worldEntropyBits > 1e-9 ? Math.max(0, mi) / worldEntropyBits : 0,
        isLocked: locks[varId] === 0 || locks[varId] === 1,
      };
    })
    .sort((a, b) => b.mutualInfoBits - a.mutualInfoBits);

  const jointSum = (pred) =>
    finalStates.reduce((acc, s) => (pred(s.assignment) ? acc + s.prob : acc), 0);

  const jointForecasts = (pack.jointForecastDefs || []).map((def) => ({
    id: def.id,
    label: def.label,
    formula: def.formula,
    probability: jointSum(def.predicate),
    note: def.note,
  }));

  const topAtomicStates = [...finalStates]
    .sort((a, b) => b.prob - a.prob)
    .slice(0, 10)
    .map((s, idx) => ({
      rank: idx + 1,
      ...s,
    }));

  return {
    effectiveCpt: cpt,
    baselineMarginals,
    postEvidenceMarginals,
    finalMarginals,
    regimes,
    worlds,
    worldEntropyBits,
    sensitivity,
    jointForecasts,
    topAtomicStates,
    appliedEvidence,
  };
}

/**
 * Computes KL divergence D_KL(P || Q) and key divergence diagnostics
 * between a user's forecast multiverse and the market baseline multiverse.
 */
export function computeForecastComparison(userMultiverse, marketMultiverse, pack) {
  const worldIds = Object.keys(pack.worlds);
  const eps = 1e-9;

  let klBits = 0;
  let maxWorldShift = null;

  for (const id of worldIds) {
    const p = userMultiverse.livingWorlds.find((w) => w.id === id)?.probability ?? 0;
    const q = marketMultiverse.livingWorlds.find((w) => w.id === id)?.probability ?? 0;
    const pSmooth = Math.max(p, eps);
    const qSmooth = Math.max(q, eps);
    if (p > 1e-6) {
      klBits += p * Math.log2(pSmooth / qSmooth);
    }

    const diff = p - q;
    if (!maxWorldShift || Math.abs(diff) > Math.abs(maxWorldShift.delta)) {
      maxWorldShift = {
        worldId: id,
        world: userMultiverse.livingWorlds.find((w) => w.id === id),
        userProb: p,
        marketProb: q,
        delta: diff,
      };
    }
  }

  let biggestDriverGap = null;
  for (const varId of pack.variableOrder) {
    const u = userMultiverse.inputs[varId] ?? 0;
    const m = marketMultiverse.inputs[varId] ?? 0;
    const delta = u - m;
    if (!biggestDriverGap || Math.abs(delta) > Math.abs(biggestDriverGap.delta)) {
      biggestDriverGap = {
        marketId: varId,
        code: pack.shortCodes[varId],
        name: pack.causalCpt[varId].name,
        userProb: u,
        marketProb: m,
        delta,
      };
    }
  }

  let archetype;
  if (klBits < 0.06) {
    archetype = {
      id: 'aligned',
      label: { en: 'Consensus Aligned', zh: '市场共识派' },
      summary: {
        en: 'Your causal priors track prediction markets closely with minimal structural divergence.',
        zh: '你的判断与当前预测市场高度一致，分歧主要在微调层面。',
      },
    };
  } else if (klBits < 0.35) {
    archetype = {
      id: 'targeted',
      label: { en: 'Targeted Contrarian', zh: '精准逆向派' },
      summary: {
        en: 'You accept most consensus baselines while taking a sharp, high-leverage bet on one or two structural forks.',
        zh: '你在多数问题上尊重市场定价，但在一两个核心分叉上做出了高信噪比逆向押注。',
      },
    };
  } else {
    archetype = {
      id: 'maverick',
      label: { en: 'High-Conviction Maverick', zh: '高信念颠覆派' },
      summary: {
        en: 'You strongly reject market consensus and price a dramatically different future regime.',
        zh: '你强烈反对当前市场隐含分布，正在为一个完全不同的宏观未来定价。',
      },
    };
  }

  return {
    klBits: Math.max(0, klBits),
    archetype,
    biggestDriverGap,
    maxWorldShift,
  };
}

/**
 * Computes 3-way head-to-head comparison between You, a Friend challenger, and Market consensus.
 */
export function computeThreeWayComparison(userMv, friendMv, marketMv, pack) {
  const userVsMarket = computeForecastComparison(userMv, marketMv, pack);
  const friendVsMarket = computeForecastComparison(friendMv, marketMv, pack);
  const userVsFriend = computeForecastComparison(userMv, friendMv, pack);

  const eps = 1e-6;
  let closerToMarket = 'tie';
  if (userVsMarket.klBits + eps < friendVsMarket.klBits) {
    closerToMarket = 'user';
  } else if (friendVsMarket.klBits + eps < userVsMarket.klBits) {
    closerToMarket = 'friend';
  }

  let headToHeadArchetype;
  if (userVsFriend.klBits < 0.05) {
    headToHeadArchetype = {
      en: 'Ideological Twins',
      zh: '所见略同 · 镜像推演者',
    };
  } else if (userVsFriend.klBits < 0.28) {
    headToHeadArchetype = {
      en: 'Tactical Split',
      zh: '战术分歧 · 局部对垒',
    };
  } else {
    headToHeadArchetype = {
      en: 'Parallel Universe Clash',
      zh: '平行宇宙大碰撞',
    };
  }

  return {
    userVsMarket,
    friendVsMarket,
    klUserFriend: userVsFriend.klBits,
    friendGap: userVsFriend.biggestDriverGap,
    maxUserFriendWorldShift: userVsFriend.maxWorldShift,
    closerToMarket,
    headToHeadArchetype,
  };
}
