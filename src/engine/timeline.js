import { PACK_HISTORY_SEEDS } from '../data/historySeed.js';
import { computeMultiverse, getPackDefaultProbs } from './probability.js';

export const FUTURE_STEPS = [
  {
    id: '2027-Q4',
    date: '2027-Q4',
    label: { en: '2027 Sim', zh: '2027 模拟' },
    alpha: 0.35,
    note: {
      en: 'Early 2027 indicators resolve: leading branches separate from low-probability noise while tail scenarios shrink.',
      zh: '2027 年先行实证信号陆续落地：主流与核心竞争路径开始拉开身位，低概率噪音收窄。',
    },
  },
  {
    id: '2028-Q4',
    date: '2028-Q4',
    label: { en: '2028 Sim', zh: '2028 模拟' },
    alpha: 0.65,
    note: {
      en: 'Mid-horizon bottleneck collapse: incompatible macro-political paths steepen exponentially as cumulative evidence arrives.',
      zh: '中期硬约束检验兑现：大量累积实证推动后验急速向 1–2 个主导体制收敛。',
    },
  },
  {
    id: '2030-Q4',
    date: '2030-Q4',
    label: { en: '2030 Sim', zh: '2030 模拟' },
    alpha: 0.92,
    note: {
      en: 'Late-decade path lock-in: near-resolved Bayesian trajectory with tiny (<1.5%) branches pruned to 0.0%.',
      zh: '十年代末期路径锁死：高概率主流分支进入事实定型，低于 1.5% 的边缘分支被时间剪枝排除。',
    },
  },
];

function computeEntropy(probs) {
  return probs.reduce((acc, p) => (p > 1e-12 ? acc - p * Math.log2(p) : acc), 0);
}

/**
 * Compute full historical multiverse snapshot at a past checkpoint.
 * Scales living worlds and regimes by (1 - w0Prob) and sets W0 = w0Prob so sum === 1.000.
 */
export function computeHistoricalMultiverse(pack, historyPoint, currentBaselineMultiverse) {
  const mv = computeMultiverse({}, historyPoint.marginals, { pack });
  const w0Prob = Math.min(0.95, Math.max(0, historyPoint.w0Prob || 0));
  const livingScale = 1 - w0Prob;

  const baseWorldMap = Object.fromEntries(
    (currentBaselineMultiverse?.livingWorlds || []).map((w) => [w.id, w.probability])
  );

  const scaledLiving = mv.livingWorlds.map((w) => {
    const scaledProb = w.probability * livingScale;
    const refProb = baseWorldMap[w.id] ?? scaledProb;
    return {
      ...w,
      probability: scaledProb,
      delta: scaledProb - refProb,
    };
  });

  const sortedByProb = [...scaledLiving].sort((a, b) => b.probability - a.probability);
  const rankMap = new Map(sortedByProb.map((item, idx) => [item.id, idx + 1]));
  const topId = sortedByProb[0]?.id;

  const livingWorlds = scaledLiving.map((w) => ({
    ...w,
    rank: rankMap.get(w.id),
    isMainstream: w.id === topId,
    tier: w.id === topId ? 'mainstream' : w.probability < 0.12 ? 'tail' : 'contender',
  }));

  const regimes = pack.regimes.map((r) => {
    const childSum = livingWorlds
      .filter((w) => w.regimeId === r.id)
      .reduce((acc, w) => acc + w.probability, 0);
    return {
      ...r,
      probability: childSum,
      baselineProbability: mv.regimes.find((x) => x.id === r.id)?.baselineProbability ?? childSum,
      delta: childSum - (currentBaselineMultiverse?.regimes?.find((x) => x.id === r.id)?.probability ?? childSum),
    };
  });

  const collapsedWorld = {
    ...mv.collapsedWorld,
    probability: w0Prob,
    baselineProbability: 0,
    delta: w0Prob,
    collapsed: w0Prob < 1e-4,
    dynamicallyCollapsed: false,
    tier: w0Prob >= 0.01 ? 'contender' : 'collapsed',
  };

  const allProbs = [...livingWorlds.map((w) => w.probability), ...(w0Prob > 0 ? [w0Prob] : [])];
  const entropyBits = computeEntropy(allProbs);

  return {
    ...mv,
    regimes,
    livingWorlds,
    sortedLivingWorlds: [...livingWorlds].sort((a, b) => b.probability - a.probability),
    collapsedWorld,
    allWorlds: [...livingWorlds, collapsedWorld],
    mainstreamWorld: livingWorlds.find((w) => w.id === topId) || livingWorlds[0],
    entropyBits,
    entropyRatio: entropyBits / mv.maxEntropyBits,
    timelineMode: 'history',
    timelineLabel: historyPoint.date,
    timelineEventNote: historyPoint.eventNote,
  };
}

/**
 * Simulate future sequential evidence accumulation & time-collapse pruning along the frontier.
 * Recomputes regimes strictly as exact sums of their child worlds (sum = 1.000).
 */
export function computeFutureSimulatedMultiverse(pack, baseMultiverse, futureStep) {
  const alpha = Math.min(1, Math.max(0.05, futureStep.alpha || 0.5));
  const power = 1 + alpha * 4.2;

  const rawWeights = baseMultiverse.livingWorlds.map((w) => {
    if (w.dynamicallyCollapsed || w.probability <= 1e-9) return 0;
    return Math.pow(w.probability, power);
  });

  let sumRaw = rawWeights.reduce((acc, v) => acc + v, 0) || 1;
  let probs = rawWeights.map((v) => v / sumRaw);

  // Late-horizon pruning of vanishing (<1.5%) outlier worlds
  if (alpha >= 0.85) {
    const pruned = probs.map((p) => (p < 0.015 ? 0 : p));
    const prunedSum = pruned.reduce((acc, v) => acc + v, 0);
    if (prunedSum > 0) {
      probs = pruned.map((p) => p / prunedSum);
    }
  }

  const annotated = baseMultiverse.livingWorlds.map((w, idx) => {
    const prob = probs[idx];
    const collapsed = prob < 1e-9;
    return {
      ...w,
      probability: prob,
      delta: prob - w.probability,
      collapsed,
      dynamicallyCollapsed: collapsed,
    };
  });

  const sortedByProb = [...annotated].sort((a, b) => b.probability - a.probability);
  const topId = sortedByProb[0]?.id;
  const rankMap = new Map(sortedByProb.map((item, idx) => [item.id, idx + 1]));

  const livingWorlds = annotated.map((w) => ({
    ...w,
    rank: rankMap.get(w.id),
    isMainstream: w.id === topId && !w.dynamicallyCollapsed,
    tier: w.dynamicallyCollapsed
      ? 'collapsed'
      : w.id === topId
      ? 'mainstream'
      : w.probability < 0.12
      ? 'tail'
      : 'contender',
  }));

  const regimes = baseMultiverse.regimes.map((r) => {
    const childSum = livingWorlds
      .filter((w) => w.regimeId === r.id)
      .reduce((acc, w) => acc + w.probability, 0);
    return {
      ...r,
      probability: childSum,
      delta: childSum - r.probability,
    };
  });

  const entropyBits = computeEntropy(livingWorlds.map((w) => w.probability));

  return {
    ...baseMultiverse,
    regimes,
    livingWorlds,
    sortedLivingWorlds: [...livingWorlds].sort((a, b) => b.probability - a.probability),
    allWorlds: [...livingWorlds, baseMultiverse.collapsedWorld],
    mainstreamWorld: livingWorlds.find((w) => w.id === topId) || livingWorlds[0],
    entropyBits,
    entropyRatio: entropyBits / baseMultiverse.maxEntropyBits,
    timelineMode: 'future-sim',
    timelineLabel: futureStep.date,
    timelineEventNote: futureStep.note,
    simAlpha: alpha,
  };
}

/**
 * Build unified timeline entries: [historical seeds + GitHub Actions daily snapshots + NOW + Future Sim steps].
 */
export function buildTimelineCatalog(pack, liveHistoryEntries = [], currentMultiverse) {
  const seeds = PACK_HISTORY_SEEDS[pack.manifest.id] || [];
  const defaults = getPackDefaultProbs(pack);

  const seedPoints = seeds.map((pt) => {
    const mv = computeHistoricalMultiverse(pack, pt, currentMultiverse);
    return {
      id: pt.date,
      kind: 'history',
      date: pt.date,
      label: pt.label,
      eventNote: pt.eventNote,
      w0Prob: pt.w0Prob,
      marginals: pt.marginals,
      multiverse: mv,
    };
  });

  // Merge any post-2026-12-08 daily records fetched by GitHub Actions
  const existingDates = new Set(seedPoints.map((s) => s.date));
  const dailyPoints = (liveHistoryEntries || [])
    .filter((entry) => entry?.date && entry.date > '2026-12-08' && !existingDates.has(entry.date))
    .map((entry) => {
      const mergedMarginals = { ...defaults, ...(entry.marginals || {}) };
      const mv = computeHistoricalMultiverse(
        pack,
        {
          date: entry.date,
          w0Prob: 0,
          marginals: mergedMarginals,
          eventNote: {
            en: `Synced GitHub Actions snapshot (${entry.liveCount ?? 0} live feeds).`,
            zh: `GitHub Actions 每日实盘沉淀快照（${entry.liveCount ?? 0} 个实时信号源）。`,
          },
        },
        currentMultiverse
      );
      return {
        id: entry.date,
        kind: 'history',
        date: entry.date,
        label: { en: entry.date.slice(5), zh: entry.date.slice(5) },
        eventNote: mv.timelineEventNote,
        w0Prob: 0,
        marginals: mergedMarginals,
        multiverse: mv,
      };
    });

  const nowPoint = {
    id: 'NOW',
    kind: 'now',
    date: '2026-12',
    label: { en: 'NOW (Live)', zh: '现在 · 实时' },
    eventNote: {
      en: 'Present 64-state causal Bayesian baseline grounded in synced prediction market feeds.',
      zh: '当前现实原点：基于最新同步预测市场与硬物理约束的 64 态贝叶斯后验基准。',
    },
    w0Prob: 0,
    multiverse: currentMultiverse,
  };

  const futurePoints = FUTURE_STEPS.map((fs) => {
    const mv = computeFutureSimulatedMultiverse(pack, currentMultiverse, fs);
    return {
      id: fs.id,
      kind: 'future-sim',
      date: fs.date,
      label: fs.label,
      eventNote: fs.note,
      w0Prob: 0,
      alpha: fs.alpha,
      multiverse: mv,
    };
  });

  const points = [...seedPoints, ...dailyPoints, nowPoint, ...futurePoints];
  const chartPoints = [...seedPoints, ...dailyPoints, nowPoint];
  return { points, chartPoints, nowPoint };
}
