import marketsSnapshot from '../packs/civilization-2026-2033/markets.json';
import {
  CAUSAL_CPT,
  MARKET_ORDER,
  runBayesianInference,
} from './bayesian.js';

export const DEFAULT_MARKET_PROBS = Object.fromEntries(
  marketsSnapshot.markets.map((m) => [m.id, m.snapshotProbability])
);

export const PRESET_SCENARIOS = [
  {
    id: 'baseline',
    name: { en: 'Dec 2026 Baseline', zh: '2026-12 贝叶斯基准' },
    subtitle: {
      en: '64-state DAG calibrated to live market odds',
      zh: '基于 64 态因果网络与当前预测市场校准赔率',
    },
    probs: { ...DEFAULT_MARKET_PROBS },
    locks: {},
  },
  {
    id: 'grid_crunch',
    name: { en: '2027 Grid & Split Crunch', zh: '2027 电网与脱钩双紧缩' },
    subtitle: {
      en: 'Transformer delays + zero US–CN treaty',
      zh: '变压器与并网排队卡死地面扩张，美中条约归零',
    },
    probs: {
      M2_POWER_WALL: 0.88,
      M3_US_CN_SPLIT: 0.92,
      M4_ORBITAL_REUSE: 0.15,
    },
    locks: {},
  },
  {
    id: 'orbital_leap',
    name: { en: 'Starship & R&D Breakout', zh: '星舰全复用与科研跃迁' },
    subtitle: {
      en: 'AI R&D loop + orbital arrays bypass Earth grid',
      zh: 'AI 自主科研闭环 + 星舰高频离地节点打通绕墙',
    },
    probs: {
      M1_AGI_DISCOVERY: 0.84,
      M4_ORBITAL_REUSE: 0.78,
      M6_PUBLIC_COMPACT: 0.22,
    },
    locks: {},
  },
  {
    id: 'capex_winter',
    name: { en: 'AI Capex Winter', zh: 'AI 资本开支泡沫退潮' },
    subtitle: {
      en: 'Lock M1=NO; $100B+ compute leases reprice',
      zh: '锁定自主闭环落空（M1=NO），千亿基建长约触发信用重估',
    },
    probs: {
      M2_POWER_WALL: 0.75,
      M6_PUBLIC_COMPACT: 0.25,
    },
    locks: { M1_AGI_DISCOVERY: 0 },
  },
];

export const REGIME_META = [
  {
    id: 'R1',
    code: 'R1',
    name: { en: 'Breakthrough Unbound', zh: '穿墙纪元' },
    enName: 'Breakthrough Unbound',
    summary: {
      en: 'M1 ∧ (¬M2 ∨ M4): AI closes autonomous R&D loops and clears or bypasses terrestrial power walls.',
      zh: 'M1 ∧ (¬M2 ∨ M4)：AI 跨越自主科研闭环，且物理墙未卡死或经由离地复用节点成功绕过。',
    },
  },
  {
    id: 'R2',
    code: 'R2',
    name: { en: 'Constrained Acceleration', zh: '铁轨上的巨兽' },
    enName: 'Constrained Acceleration',
    summary: {
      en: 'M1 ∧ M2 ∧ ¬M4: AI has R&D autonomy yet remains trapped behind ground power & supply walls.',
      zh: 'M1 ∧ M2 ∧ ¬M4：AI 具备科研自主性，但被困在地面电网硬墙之内且轨道尚未能大规模分流。',
    },
  },
  {
    id: 'R3',
    code: 'R3',
    name: { en: 'Sub-AGI Grind', zh: '慢世纪的算盘' },
    enName: 'Sub-AGI Grind',
    summary: {
      en: '¬M1: Autonomous R&D loops stall; specialized tools, debt repricing & audit laws govern.',
      zh: '¬M1：自主科研闭环未在 2029 年前成立，人类在高能专用工具、算力债务与审计制度间演化。',
    },
  },
];

export const WORLD_META = {
  W1: {
    id: 'W1',
    code: 'W1',
    regimeId: 'R1',
    title: { en: 'Orbital Concession', zh: '轨道租界' },
    enTitle: 'Orbital Concession',
    horizon: '2029–2033',
    tagline: {
      en: 'Compute, solar arrays & offshore jurisdiction move off-Earth.',
      zh: '当算力、太阳能散热与离岸司法豁免在公共契约缺位下搬离地球大气层。',
    },
    equationNote: 'M1 ∧ (¬M2 ∨ M4) ∧ ¬M6',
  },
  W2: {
    id: 'W2',
    code: 'W2',
    regimeId: 'R1',
    title: { en: 'The Compute Compact', zh: '算力宪章' },
    enTitle: 'The Compute Compact',
    horizon: '2029–2033',
    tagline: {
      en: 'Citizen dividends & regen care pass—then hit aging-voter lock-in.',
      zh: '自动化分红与再生医疗普惠大多数人，却在选票里撞上高龄延寿与青年研发的挤出冲突。',
    },
    equationNote: 'M1 ∧ (¬M2 ∨ M4) ∧ M6',
  },
  W3: {
    id: 'W3',
    code: 'W3',
    regimeId: 'R2',
    title: { en: 'Switchboard War', zh: '配电盘战争' },
    enTitle: 'Switchboard War',
    horizon: '2028–2032',
    tagline: {
      en: 'Grids, EUV tools & US–China decoupling turn megawatts into power politics.',
      zh: 'AI 科研能力足够强，但地面主变、并网排队与美中硬脱钩把算力锁定成零和能源资产。',
    },
    equationNote: 'M1 ∧ M2 ∧ ¬M4 ∧ ¬(M5 ∧ ¬M6)',
  },
  W4: {
    id: 'W4',
    code: 'W4',
    regimeId: 'R2',
    title: { en: 'Stratified Regeneration', zh: '分层再生时代' },
    enTitle: 'Stratified Regeneration',
    horizon: '2029–2033',
    tagline: {
      en: 'Private longevity trusts capture scarce GMP cell capacity & freeze succession.',
      zh: '地面电网受限下生物工艺率先破壁，稀缺无菌产能与延寿权被私人长寿资本优先锁定。',
    },
    equationNote: 'M1 ∧ M2 ∧ ¬M4 ∧ M5 ∧ ¬M6',
  },
  W5: {
    id: 'W5',
    code: 'W5',
    regimeId: 'R3',
    title: { en: 'The Capex Winter', zh: '杠杆寒冬' },
    enTitle: 'The Capex Winter',
    horizon: '2028–2031',
    tagline: {
      en: 'Delayed R&D loops trigger take-or-pay data-center debt repricing.',
      zh: '通用自主闭环延后且无公共兜底，千亿美元“照付不议”算力长约触发信用清算与电网反哺。',
    },
    equationNote: '¬M1 ∧ ¬M6',
  },
  W6: {
    id: 'W6',
    code: 'W6',
    regimeId: 'R3',
    title: { en: 'Verifiable Enclaves', zh: '可审计飞地' },
    enTitle: 'Verifiable Enclaves',
    horizon: '2029–2033',
    tagline: {
      en: 'Offline human-auditable engineering becomes a high-margin trust moat.',
      zh: '在慢速渐进与外部互疑之间，“全流程可独立复核与公共退出权”成为最高溢价壁垒。',
    },
    equationNote: '¬M1 ∧ M6',
  },
  W0: {
    id: 'W0',
    code: 'W0',
    regimeId: null,
    title: { en: '2026 AGI Miracle', zh: '2026 AGI 速胜' },
    enTitle: 'The 2026 AGI Miracle',
    horizon: '2026-12 (Falsified)',
    tagline: {
      en: 'Polymarket branch peaked near ~24% before collapsing toward zero.',
      zh: '曾经在 2026 年保有 24% 峰值赔率的速胜路径，刚刚在现实年末结算归零。',
    },
    equationNote: 'Polymarket M0 → ~0% (Collapsed)',
  },
};

export { CAUSAL_CPT, MARKET_ORDER };

export function computeMultiverse(
  whatIfTargets = {},
  baselineReferenceProbs = DEFAULT_MARKET_PROBS,
  { evidenceItems = [], evidenceStates = {}, locks = {} } = {}
) {
  const baselineInference = runBayesianInference({
    baseMarginals: baselineReferenceProbs,
  });

  const currentInference = runBayesianInference({
    baseMarginals: baselineReferenceProbs,
    evidenceItems,
    evidenceStates,
    locks,
    whatIfTargets,
  });

  const livingEntries = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'].map((id) => {
    const probability = currentInference.worlds[id];
    const baselineProbability = baselineInference.worlds[id];
    const dynamicallyCollapsed = probability < 1e-9;

    return {
      ...WORLD_META[id],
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
    ...WORLD_META.W0,
    probability: 0,
    baselineProbability: 0,
    delta: 0,
    collapsed: true,
    dynamicallyCollapsed: false,
    peakProbability: 0.24,
    rank: 7,
    isMainstream: false,
    tier: 'collapsed',
  };

  const entropyBits = currentInference.worldEntropyBits;
  const maxEntropyBits = Math.log2(6);

  const regimes = REGIME_META.map((r) => ({
    ...r,
    probability: currentInference.regimes[r.id],
    baselineProbability: baselineInference.regimes[r.id],
    delta: currentInference.regimes[r.id] - baselineInference.regimes[r.id],
  }));

  return {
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
