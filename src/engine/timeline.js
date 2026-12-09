import { PACK_HISTORY_SEEDS } from '../data/historySeed.js';
import { computeMultiverse, getPackDefaultProbs } from './probability.js';

export const FUTURE_STEPS = [
  {
    id: '2028-GATE',
    date: '2028-12',
    cutoff: '2028-12-31',
    minResolvedCount: 1,
    label: { en: '2028 Gate', zh: '2028 结算门' },
  },
  {
    id: '2029-GATE',
    date: '2029-12',
    cutoff: '2029-12-31',
    minResolvedCount: 3,
    label: { en: '2029 Gate', zh: '2029 结算门' },
  },
  {
    id: '2031-GATE',
    date: '2031-01',
    cutoff: '2031-12-31',
    minResolvedCount: 6,
    label: { en: '2031 Resolved', zh: '2031 终局门' },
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
 * Date-Gated Sequential MAP Causal Resolution:
 * Orders markets chronologically by their real `resolutionDate`, and at each future gate
 * conditions due variables sequentially onto their current modal outcome (p >= 0.5 -> YES, else NO)
 * via exact Bayesian inference on the 64-state causal DAG.
 */
export function computeFutureSimulatedMultiverse(
  pack,
  baseMultiverse,
  futureStep,
  {
    whatIfTargets = {},
    baselineProbs = {},
    evidenceStates = {},
    locks = {},
    customCpt = {},
  } = {}
) {
  const marketsSorted = [...(pack.marketsSnapshot?.markets || [])].sort((a, b) =>
    String(a.resolutionDate || '2030-12-31').localeCompare(String(b.resolutionDate || '2030-12-31'))
  );

  const dueIds = [];
  for (const m of marketsSorted) {
    if (
      String(m.resolutionDate || '2030-12-31') <= futureStep.cutoff ||
      dueIds.length < (futureStep.minResolvedCount || 1)
    ) {
      dueIds.push(m.id);
    }
  }

  const runningLocks = { ...locks };
  let runningMv = baseMultiverse;
  const resolvedChips = [];

  for (const varId of dueIds) {
    if (runningLocks[varId] === 0 || runningLocks[varId] === 1) {
      resolvedChips.push(`${pack.shortCodes[varId]}=${runningLocks[varId] === 1 ? 'YES' : 'NO'}`);
      continue;
    }
    const postP = runningMv.inputs[varId] ?? 0.5;
    const modalBit = postP >= 0.5 ? 1 : 0;
    runningLocks[varId] = modalBit;
    resolvedChips.push(`${pack.shortCodes[varId]}=${modalBit === 1 ? 'YES' : 'NO'}`);

    runningMv = computeMultiverse(whatIfTargets, baselineProbs, {
      pack,
      evidenceStates,
      locks: runningLocks,
      customCpt,
    });
  }

  const chipsStr = resolvedChips.join(', ');
  const eventNote = {
    en: `Modal Resolution Gate (${futureStep.date}): Sequential Bayesian conditioning settles [${chipsStr}] by contract resolution date → H(W) drops to ${runningMv.entropyBits.toFixed(2)} bits.`,
    zh: `最可能路径结算门（${futureStep.date}）：按合约到期日依次沿最高后验结算 [${chipsStr}] → 未来熵收敛至 ${runningMv.entropyBits.toFixed(2)} bits。`,
  };

  const livingWorlds = runningMv.livingWorlds.map((w, idx) => ({
    ...w,
    delta: w.probability - (baseMultiverse.livingWorlds[idx]?.probability ?? w.probability),
  }));

  const regimes = runningMv.regimes.map((r, idx) => ({
    ...r,
    delta: r.probability - (baseMultiverse.regimes[idx]?.probability ?? r.probability),
  }));

  return {
    ...runningMv,
    regimes,
    livingWorlds,
    sortedLivingWorlds: [...livingWorlds].sort((a, b) => b.probability - a.probability),
    allWorlds: [...livingWorlds, runningMv.collapsedWorld],
    mainstreamWorld:
      livingWorlds.find((w) => w.id === runningMv.mainstreamWorld.id) || livingWorlds[0],
    timelineMode: 'future-sim',
    timelineLabel: futureStep.date,
    timelineEventNote: eventNote,
    resolvedGateChips: resolvedChips,
  };
}

/**
 * Build unified timeline entries: [historical seeds + GitHub Actions daily snapshots + NOW + Date-Gated Resolution steps].
 */
export function buildTimelineCatalog(
  pack,
  liveHistoryEntries = [],
  currentMultiverse,
  inferenceContext = {}
) {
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
    const mv = computeFutureSimulatedMultiverse(pack, currentMultiverse, fs, inferenceContext);
    return {
      id: fs.id,
      kind: 'future-sim',
      date: fs.date,
      label: fs.label,
      eventNote: mv.timelineEventNote,
      w0Prob: 0,
      multiverse: mv,
    };
  });

  const points = [...seedPoints, ...dailyPoints, nowPoint, ...futurePoints];
  const chartPoints = [...seedPoints, ...dailyPoints, nowPoint];
  return { points, chartPoints, nowPoint };
}
