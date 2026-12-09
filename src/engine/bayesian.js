export const MARKET_ORDER = [
  'M1_AGI_DISCOVERY',
  'M2_POWER_WALL',
  'M3_US_CN_SPLIT',
  'M4_ORBITAL_REUSE',
  'M5_BIO_REGEN',
  'M6_PUBLIC_COMPACT',
];

export const MARKET_SHORT_CODES = {
  M1_AGI_DISCOVERY: 'M1',
  M2_POWER_WALL: 'M2',
  M3_US_CN_SPLIT: 'M3',
  M4_ORBITAL_REUSE: 'M4',
  M5_BIO_REGEN: 'M5',
  M6_PUBLIC_COMPACT: 'M6',
};

/**
 * Explicit Conditional Probability Tables (CPT) for the 6-node Causal Bayesian Network.
 * Roots: M1 (AI autonomous science loop), M3 (US-CN hard decoupling).
 */
export const CAUSAL_CPT = {
  M1_AGI_DISCOVERY: {
    id: 'M1_AGI_DISCOVERY',
    code: 'M1',
    name: { en: 'Autonomous R&D Closed Loop', zh: '自主科研闭环阈值' },
    parents: [],
    prior: 0.58,
    rationale: {
      en: 'Root prior anchored on Metaculus #3479/#5121 medians and Workbench 04/05/07/08 R&D loop progress.',
      zh: '根节点先验来自 Metaculus #3479/#5121 与研究工作台 04/05/07/08 科研闭环进展。',
    },
  },
  M3_US_CN_SPLIT: {
    id: 'M3_US_CN_SPLIT',
    code: 'M3',
    name: { en: 'US–China Hard Decoupling', zh: '中美算力与供应硬脱钩' },
    parents: [],
    prior: 0.76,
    rationale: {
      en: 'Root prior inverted from Metaculus #39149 (~10% treaty odds → high probability of sustained dual-stack split).',
      zh: '根节点先验来自 Metaculus #39149（双边条约仅 ~10% YES，即无约束脱钩维持高位）。',
    },
  },
  M2_POWER_WALL: {
    id: 'M2_POWER_WALL',
    code: 'M2',
    name: { en: 'Terrestrial Grid & Thermal Wall', zh: '地面电力与散热硬墙' },
    parents: ['M1_AGI_DISCOVERY', 'M3_US_CN_SPLIT'],
    table: {
      '1,1': 0.80,
      '1,0': 0.66,
      '0,1': 0.50,
      '0,0': 0.34,
    },
    rationale: {
      en: 'Closing R&D loops (M1=1) drives explosive training & lab power demand; adding US–China transformer/supply friction (M3=1) pushes grid bottleneck odds to 80%.',
      zh: 'AI 闭环一旦跑通（M1=1），训练与实验代理算力需求指数攀升；若叠加美中硬脱钩导致主变/电气供应链割裂（M3=1），地面电网硬墙概率升至 80%。',
    },
  },
  M4_ORBITAL_REUSE: {
    id: 'M4_ORBITAL_REUSE',
    code: 'M4',
    name: { en: 'Starship Full Reuse & Orbital Nodes', zh: '星舰全复用与离地算力' },
    parents: ['M1_AGI_DISCOVERY', 'M2_POWER_WALL'],
    table: {
      '1,1': 0.48,
      '1,0': 0.34,
      '0,1': 0.20,
      '0,0': 0.18,
    },
    rationale: {
      en: 'When terrestrial grids stall (M2=1) amid urgent AI demand (M1=1), capital floods into orbital off-grid solar compute (48%); without M1, commercial pull drops to ~18–20%.',
      zh: '地面电网锁死（M2=1）且 AI 科研刚需爆发（M1=1）时，资本与工程力量会最强力押注轨道算力绕墙方案（48%）；无 AI 闭环则缺乏商业买单动力（~18–20%）。',
    },
  },
  M5_BIO_REGEN: {
    id: 'M5_BIO_REGEN',
    code: 'M5',
    name: { en: 'Immune-Evasive Bio-Regeneration', zh: '再生医学免排异规模化' },
    parents: ['M1_AGI_DISCOVERY'],
    table: {
      '1': 0.55,
      '0': 0.24,
    },
    rationale: {
      en: 'AI breakthroughs in enzyme/scaffold design and GMP batch QC (M1=1) raise odds of clearing clinical immune evasion from 24% to 55%.',
      zh: 'AI 在蛋白质/酶设计、组织工程支架与制备批次质控打通闭环（M1=1），将细胞与器官再生跨过免疫排异门槛的概率从 24% 拉升至 55%。',
    },
  },
  M6_PUBLIC_COMPACT: {
    id: 'M6_PUBLIC_COMPACT',
    code: 'M6',
    name: { en: 'Compute Tax & Public Exit Compact', zh: '自动化征税与公共退出契约' },
    parents: ['M1_AGI_DISCOVERY', 'M3_US_CN_SPLIT'],
    table: {
      '1,1': 0.34,
      '1,0': 0.58,
      '0,1': 0.28,
      '0,0': 0.42,
    },
    rationale: {
      en: 'Greater labor shock (M1=1) drives redistribution politics, yet national-security decoupling (M3=1) suppresses compute taxation & international audit accords (34% vs. 58%).',
      zh: '冲击越大（M1=1）越倒逼公共分配立法；但若处于美中硬脱钩军备态势（M3=1），国家安全优先会压低对集中资本征税与国际审计契约的通过率（34% vs 58%）。',
    },
  },
};

/**
 * Deterministic classification of all 64 atomic states into 3 regimes and 6 living worlds.
 * Zero magic weights; guarantees strict tree conservation P(R1)=P(W1)+P(W2), etc.
 */
export function classifyAtomicState(s) {
  const m1 = s.M1_AGI_DISCOVERY;
  const m2 = s.M2_POWER_WALL;
  const m4 = s.M4_ORBITAL_REUSE;
  const m5 = s.M5_BIO_REGEN;
  const m6 = s.M6_PUBLIC_COMPACT;

  if (m1 === 0) {
    return {
      regimeId: 'R3',
      worldId: m6 === 1 ? 'W6' : 'W5',
    };
  }

  if (m2 === 0 || m4 === 1) {
    return {
      regimeId: 'R1',
      worldId: m6 === 1 ? 'W2' : 'W1',
    };
  }

  // m1 === 1 && m2 === 1 && m4 === 0: trapped behind terrestrial grid wall
  return {
    regimeId: 'R2',
    worldId: m5 === 1 && m6 === 0 ? 'W4' : 'W3',
  };
}

function buildPriorJointStates(rootOverrides = {}) {
  const pM1 = rootOverrides.M1_AGI_DISCOVERY ?? CAUSAL_CPT.M1_AGI_DISCOVERY.prior;
  const pM3 = rootOverrides.M3_US_CN_SPLIT ?? CAUSAL_CPT.M3_US_CN_SPLIT.prior;

  const states = [];
  for (let mask = 0; mask < 64; mask += 1) {
    const m1 = (mask >> 0) & 1;
    const m2 = (mask >> 1) & 1;
    const m3 = (mask >> 2) & 1;
    const m4 = (mask >> 3) & 1;
    const m5 = (mask >> 4) & 1;
    const m6 = (mask >> 5) & 1;

    const q1 = pM1;
    const q3 = pM3;
    const q2 = CAUSAL_CPT.M2_POWER_WALL.table[`${m1},${m3}`];
    const q4 = CAUSAL_CPT.M4_ORBITAL_REUSE.table[`${m1},${m2}`];
    const q5 = CAUSAL_CPT.M5_BIO_REGEN.table[`${m1}`];
    const q6 = CAUSAL_CPT.M6_PUBLIC_COMPACT.table[`${m1},${m3}`];

    let prob = 1.0;
    prob *= m1 ? q1 : 1 - q1;
    prob *= m3 ? q3 : 1 - q3;
    prob *= m2 ? q2 : 1 - q2;
    prob *= m4 ? q4 : 1 - q4;
    prob *= m5 ? q5 : 1 - q5;
    prob *= m6 ? q6 : 1 - q6;

    const assignment = {
      M1_AGI_DISCOVERY: m1,
      M2_POWER_WALL: m2,
      M3_US_CN_SPLIT: m3,
      M4_ORBITAL_REUSE: m4,
      M5_BIO_REGEN: m5,
      M6_PUBLIC_COMPACT: m6,
    };

    const { regimeId, worldId } = classifyAtomicState(assignment);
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

function computeMarginals(states) {
  const marginals = {};
  for (const marketId of MARKET_ORDER) {
    let sum = 0;
    for (const s of states) {
      if (s.assignment[marketId] === 1) sum += s.prob;
    }
    marginals[marketId] = sum;
  }
  return marginals;
}

/**
 * Iterative Proportional Fitting (Minimum-KL I-Projection)
 * Adjusts joint probabilities to match user What-If slider targets on unlocked variables
 * while preserving the learned causal dependency structure of the DAG.
 */
function applyIPF(states, targets = {}, locks = {}, iterations = 24) {
  const activeTargets = Object.entries(targets).filter(([id, val]) => {
    if (locks[id] === 0 || locks[id] === 1) return false;
    return Number.isFinite(val);
  });

  if (activeTargets.length === 0) return states;

  let current = states.map((s) => ({ ...s }));

  for (let iter = 0; iter < iterations; iter += 1) {
    for (const [marketId, rawTarget] of activeTargets) {
      const target = Math.min(0.99, Math.max(0.01, rawTarget));
      let massYes = 0;
      let massNo = 0;
      for (const s of current) {
        if (s.assignment[marketId] === 1) massYes += s.prob;
        else massNo += s.prob;
      }

      if (massYes <= 1e-12 || massNo <= 1e-12) continue;

      const scaleYes = target / massYes;
      const scaleNo = (1 - target) / massNo;

      for (const s of current) {
        s.prob *= s.assignment[marketId] === 1 ? scaleYes : scaleNo;
      }
    }
    current = normalizeStates(current);
  }

  return current;
}

export function runBayesianInference({
  baseMarginals = {},
  evidenceItems = [],
  evidenceStates = {},
  locks = {},
  whatIfTargets = {},
} = {}) {
  // Step 1: Build DAG joint prior, then align baseline marginals if live markets shifted
  let states = buildPriorJointStates({
    M1_AGI_DISCOVERY: baseMarginals.M1_AGI_DISCOVERY,
    M3_US_CN_SPLIT: baseMarginals.M3_US_CN_SPLIT,
  });

  const nonRootTargets = {};
  for (const id of ['M2_POWER_WALL', 'M4_ORBITAL_REUSE', 'M5_BIO_REGEN', 'M6_PUBLIC_COMPACT']) {
    if (Number.isFinite(baseMarginals[id])) {
      nonRootTargets[id] = baseMarginals[id];
    }
  }
  if (Object.keys(nonRootTargets).length > 0) {
    states = applyIPF(states, nonRootTargets, {}, 20);
  }

  const baselinePriorStates = states;
  const baselineMarginals = computeMarginals(baselinePriorStates);

  // Step 2: Apply Bayes-factor likelihood updates from active 2027-2028 empirical sensors
  let evidenceStatesDist = baselinePriorStates.map((s) => ({ ...s }));
  const appliedEvidence = [];

  for (const item of evidenceItems) {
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

  const postEvidenceMarginals = computeMarginals(evidenceStatesDist);

  // Step 3: Apply hard-conditioning locks (YES=1 / NO=0) for exact Bayesian updating
  let conditionedStates = evidenceStatesDist.map((s) => ({ ...s }));
  const activeLocks = Object.entries(locks).filter(([, v]) => v === 0 || v === 1);
  if (activeLocks.length > 0) {
    for (const [marketId, requiredVal] of activeLocks) {
      for (const s of conditionedStates) {
        if (s.assignment[marketId] !== requiredVal) {
          s.prob = 0;
        }
      }
    }
    const remainingMass = conditionedStates.reduce((acc, s) => acc + s.prob, 0);
    if (remainingMass > 1e-12) {
      conditionedStates = normalizeStates(conditionedStates);
    } else {
      // Safeguard against impossible contradictory constraints
      conditionedStates = evidenceStatesDist.map((s) => ({ ...s }));
    }
  }

  // Step 4: Apply continuous What-If slider targets via IPF on unlocked variables
  const finalStates = applyIPF(conditionedStates, whatIfTargets, locks, 24);
  const finalMarginals = computeMarginals(finalStates);

  // Aggregate regime and world probabilities from exact 64 atomic states
  const regimes = { R1: 0, R2: 0, R3: 0 };
  const worlds = { W1: 0, W2: 0, W3: 0, W4: 0, W5: 0, W6: 0 };

  for (const s of finalStates) {
    regimes[s.regimeId] += s.prob;
    worlds[s.worldId] += s.prob;
  }

  const worldEntropyBits = Object.values(worlds).reduce((acc, p) => {
    if (p <= 1e-12) return acc;
    return acc - p * Math.log2(p);
  }, 0);

  // Compute Shannon Mutual Information I(W; Mi) = how much resolving Mi reduces uncertainty of W
  const sensitivity = MARKET_ORDER.map((marketId) => {
    let mi = 0;
    for (const val of [0, 1]) {
      const pVal = val === 1 ? finalMarginals[marketId] : 1 - finalMarginals[marketId];
      if (pVal <= 1e-12) continue;

      for (const worldId of Object.keys(worlds)) {
        const pWorld = worlds[worldId];
        if (pWorld <= 1e-12) continue;

        let pJoint = 0;
        for (const s of finalStates) {
          if (s.assignment[marketId] === val && s.worldId === worldId) {
            pJoint += s.prob;
          }
        }
        if (pJoint > 1e-12) {
          mi += pJoint * Math.log2(pJoint / (pVal * pWorld));
        }
      }
    }

    return {
      marketId,
      code: MARKET_SHORT_CODES[marketId],
      name: CAUSAL_CPT[marketId].name,
      mutualInfoBits: Math.max(0, mi),
      shareOfEntropy: worldEntropyBits > 1e-9 ? Math.max(0, mi) / worldEntropyBits : 0,
      isLocked: locks[marketId] === 0 || locks[marketId] === 1,
    };
  }).sort((a, b) => b.mutualInfoBits - a.mutualInfoBits);

  // Cross-bucket joint forecasts summed directly across atomic states
  const jointSum = (pred) =>
    finalStates.reduce((acc, s) => (pred(s.assignment) ? acc + s.prob : acc), 0);

  const jointForecasts = [
    {
      id: 'J1',
      label: { en: 'AI Loop ∧ Grid Wall ∧ Decoupling', zh: 'AI 闭环 ∧ 电网硬墙 ∧ 硬脱钩' },
      formula: 'P(M1 ∧ M2 ∧ M3)',
      probability: jointSum((a) => a.M1_AGI_DISCOVERY === 1 && a.M2_POWER_WALL === 1 && a.M3_US_CN_SPLIT === 1),
      note: {
        en: 'Compound probability of R&D breakout colliding with power & geopolitical walls',
        zh: '“算法跃迁与物理/地缘双堵点正面对撞”的复合压力概率',
      },
    },
    {
      id: 'J2',
      label: { en: 'AI Loop ∧ Orbital Bypass', zh: 'AI 闭环 ∧ 轨道复用绕墙' },
      formula: 'P(M1 ∧ M4)',
      probability: jointSum((a) => a.M1_AGI_DISCOVERY === 1 && a.M4_ORBITAL_REUSE === 1),
      note: {
        en: 'Joint odds of heavy AI compute demand meeting viable Starship orbital arrays',
        zh: '离地太阳能算力真正成为刚需并跑通发射经济性的联合概率',
      },
    },
    {
      id: 'J3',
      label: { en: 'Bio Regen ∧ No Public Compact', zh: '再生医疗破壁 ∧ 无公共契约' },
      formula: 'P(M5 ∧ ¬M6)',
      probability: jointSum((a) => a.M5_BIO_REGEN === 1 && a.M6_PUBLIC_COMPACT === 0),
      note: {
        en: 'Risk of biological stratification and frozen upper-tier succession',
        zh: '健康寿命率先私有分层、加剧代际交接冻结的联合风险',
      },
    },
    {
      id: 'J4',
      label: { en: 'No AI Loop ∧ Grid Debt ∧ No Backstop', zh: '无科研闭环 ∧ 高电网沉没 ∧ 无兜底' },
      formula: 'P(¬M1 ∧ M2 ∧ ¬M6)',
      probability: jointSum((a) => a.M1_AGI_DISCOVERY === 0 && a.M2_POWER_WALL === 1 && a.M6_PUBLIC_COMPACT === 0),
      note: {
        en: 'Macro credit risk of stranded data-center take-or-pay debt repricing',
        zh: '算力基建债面临现金流断层与折价重估的宏观信用风险',
      },
    },
  ];

  // Top 10 highest-probability atomic states for transparent audit
  const topAtomicStates = [...finalStates]
    .sort((a, b) => b.prob - a.prob)
    .slice(0, 10)
    .map((s, idx) => ({
      rank: idx + 1,
      ...s,
    }));

  return {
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
