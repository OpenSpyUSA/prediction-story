import { DEFAULT_PACK } from '../packs/index.js';
import {
  computeForecastComparison,
  computeThreeWayComparison,
  runBayesianInference,
} from './bayesian.js';

export function getPackDefaultProbs(pack = DEFAULT_PACK) {
  return Object.fromEntries(
    pack.marketsSnapshot.markets.map((m) => [m.id, m.snapshotProbability])
  );
}

export function computeMultiverse(
  whatIfTargets = {},
  baselineReferenceProbs,
  {
    pack = DEFAULT_PACK,
    evidenceStates = {},
    locks = {},
    customCpt = {},
  } = {}
) {
  const effectiveBaseline = baselineReferenceProbs || getPackDefaultProbs(pack);

  const baselineInference = runBayesianInference(pack, {
    baseMarginals: effectiveBaseline,
  });

  const currentInference = runBayesianInference(pack, {
    baseMarginals: effectiveBaseline,
    evidenceStates,
    locks,
    whatIfTargets,
    customCpt,
  });

  const worldIds = Object.keys(pack.worlds);
  const livingEntries = worldIds.map((id) => {
    const probability = currentInference.worlds[id];
    const baselineProbability = baselineInference.worlds[id];
    const dynamicallyCollapsed = probability < 1e-9;

    return {
      ...pack.worlds[id],
      probability,
      baselineProbability,
      delta: probability - baselineProbability,
      collapsed: dynamicallyCollapsed,
      dynamicallyCollapsed,
      peakProbability: null,
    };
  });

  const sortedByProb = [...livingEntries].sort((a, b) => b.probability - a.probability);
  const mainstreamId = sortedByProb[0].id;
  const rankMap = new Map(sortedByProb.map((item, index) => [item.id, index + 1]));

  const livingWorlds = livingEntries.map((world) => {
    const rank = rankMap.get(world.id);
    let tier = 'contender';
    if (world.dynamicallyCollapsed) tier = 'collapsed';
    else if (world.id === mainstreamId) tier = 'mainstream';
    else if (world.probability < 0.12) tier = 'tail';

    return {
      ...world,
      rank,
      isMainstream: world.id === mainstreamId && !world.dynamicallyCollapsed,
      tier,
    };
  });

  const collapsedWorld = {
    ...pack.collapsedWorld,
    probability: 0,
    baselineProbability: 0,
    delta: 0,
    collapsed: true,
    dynamicallyCollapsed: false,
    rank: livingWorlds.length + 1,
    isMainstream: false,
    tier: 'collapsed',
  };

  const entropyBits = currentInference.worldEntropyBits;
  const maxEntropyBits = Math.log2(livingWorlds.length);

  const regimes = pack.regimes.map((r) => ({
    ...r,
    probability: currentInference.regimes[r.id],
    baselineProbability: baselineInference.regimes[r.id],
    delta: currentInference.regimes[r.id] - baselineInference.regimes[r.id],
  }));

  return {
    packId: pack.manifest.id,
    effectiveCpt: currentInference.effectiveCpt,
    inputs: currentInference.finalMarginals,
    postEvidenceMarginals: currentInference.postEvidenceMarginals,
    baselineMarginals: currentInference.baselineMarginals,
    regimes,
    livingWorlds,
    sortedLivingWorlds: [...livingWorlds].sort((a, b) => b.probability - a.probability),
    collapsedWorld,
    allWorlds: [...livingWorlds, collapsedWorld],
    mainstreamWorld: livingWorlds.find((w) => w.id === mainstreamId) || livingWorlds[0],
    entropyBits,
    maxEntropyBits,
    entropyRatio: entropyBits / maxEntropyBits,
    sensitivity: currentInference.sensitivity,
    jointForecasts: currentInference.jointForecasts,
    topAtomicStates: currentInference.topAtomicStates,
    appliedEvidence: currentInference.appliedEvidence,
  };
}

export { computeForecastComparison, computeThreeWayComparison };
