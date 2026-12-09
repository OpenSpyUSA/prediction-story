export const VARIABLE_ORDER = [
  'S1_STRAIT_CRISIS',
  'S2_CN_LITHO',
  'S3_NON_TW_FABS',
  'S4_TOTAL_EMBARGO',
  'S5_MINERAL_SHOCK',
  'S6_DETERRENCE_PACT',
];

export const SHORT_CODES = {
  S1_STRAIT_CRISIS: 'S1',
  S2_CN_LITHO: 'S2',
  S3_NON_TW_FABS: 'S3',
  S4_TOTAL_EMBARGO: 'S4',
  S5_MINERAL_SHOCK: 'S5',
  S6_DETERRENCE_PACT: 'S6',
};

export const CAUSAL_CPT = {
  S1_STRAIT_CRISIS: {
    id: 'S1_STRAIT_CRISIS',
    code: 'S1',
    name: { en: 'Strait Blockade / Escalation', zh: '台海急性封锁/冲突' },
    parents: [],
    prior: 0.14,
    rationale: {
      en: 'Root tail-risk prior extended from Polymarket 2027 Taiwan conflict odds (~8–9%) over a 3-year window.',
      zh: '低概率高冲击尾部根节点：基于 Polymarket 2027 台海合约外推至 2027–2029 窗口（14%）。',
    },
  },
  S2_CN_LITHO: {
    id: 'S2_CN_LITHO',
    code: 'S2',
    name: { en: 'CN Indigenous Litho Yield', zh: '中国本土光刻量产良率' },
    parents: [],
    prior: 0.42,
    rationale: {
      en: 'Root engineering prior reflecting domestic DUV/EUV tool progress and advanced packaging workarounds.',
      zh: '工程突破根节点：反映本土光刻光源、多重曝光与先进封装替代路径进展。',
    },
  },
  S3_NON_TW_FABS: {
    id: 'S3_NON_TW_FABS',
    code: 'S3',
    name: { en: 'Overseas 2nm & Packaging Scale', zh: '海外 2nm 与封装替代' },
    parents: ['S1_STRAIT_CRISIS'],
    table: {
      '1': 0.58,
      '0': 0.35,
    },
    rationale: {
      en: 'Strait instability forces emergency capex subsidies into US/JP/EU fabs (58% vs. 35%).',
      zh: '一旦海峡风险升高（S1=1），美日欧紧急补贴加速海外厂良率爬坡（58% vs 35%）。',
    },
  },
  S4_TOTAL_EMBARGO: {
    id: 'S4_TOTAL_EMBARGO',
    code: 'S4',
    name: { en: 'Full EUV/EDA/HBM Embargo', zh: '全面设备与 HBM 断供' },
    parents: ['S1_STRAIT_CRISIS', 'S2_CN_LITHO'],
    table: {
      '1,1': 0.96,
      '1,0': 0.92,
      '0,1': 0.58,
      '0,0': 0.32,
    },
    rationale: {
      en: 'Any Strait conflict locks in near-total embargoes (~94%); domestic litho gains also trigger tighter containment (58%).',
      zh: '海峡冲突几乎必然伴随全面断供（92–96%）；和平期本土突破也会招致更严维保封锁（58%）。',
    },
  },
  S5_MINERAL_SHOCK: {
    id: 'S5_MINERAL_SHOCK',
    code: 'S5',
    name: { en: 'Critical Mineral Retaliation', zh: '关键矿物与化工反制' },
    parents: ['S1_STRAIT_CRISIS', 'S4_TOTAL_EMBARGO'],
    table: {
      '1,1': 0.88,
      '1,0': 0.60,
      '0,1': 0.45,
      '0,0': 0.14,
    },
    rationale: {
      en: 'Full tool embargoes (S4=1) or kinetic crisis (S1=1) dramatically raise mineral & precursor retaliation odds (45%–88%).',
      zh: '全面芯片断供（S4=1）或军事封锁（S1=1）会直接引爆关键矿物加工链出口反制（45%–88%）。',
    },
  },
  S6_DETERRENCE_PACT: {
    id: 'S6_DETERRENCE_PACT',
    code: 'S6',
    name: { en: 'Deterrence & Crisis Guardrails', zh: '威慑均衡与危机护栏' },
    parents: ['S1_STRAIT_CRISIS', 'S3_NON_TW_FABS'],
    table: {
      '1,1': 0.18,
      '1,0': 0.12,
      '0,1': 0.72,
      '0,0': 0.66,
    },
    rationale: {
      en: 'Diversified fabs + absence of conflict sustain functional deterrence (~70%); kinetic clash collapses guardrails (~15%).',
      zh: '海外分散产能叠加大局克制支撑护栏存续（~70%）；一旦爆发冲突则护栏大幅失效（~15%）。',
    },
  },
};

export function classifyState(s) {
  const s1 = s.S1_STRAIT_CRISIS;
  const s3 = s.S3_NON_TW_FABS;
  const s4 = s.S4_TOTAL_EMBARGO;
  const s5 = s.S5_MINERAL_SHOCK;
  const s6 = s.S6_DETERRENCE_PACT;

  if (s1 === 1) {
    return {
      regimeId: 'R1',
      worldId: s3 === 1 ? 'W2' : 'W1',
    };
  }

  if (s4 === 1 || s5 === 1) {
    return {
      regimeId: 'R2',
      worldId: s5 === 1 ? 'W3' : 'W4',
    };
  }

  return {
    regimeId: 'R3',
    worldId: s6 === 1 ? 'W6' : 'W5',
  };
}

export const REGIME_META = [
  {
    id: 'R1',
    code: 'R1',
    name: { en: 'Acute Strait Shock', zh: '急性断链冲击态' },
    enName: 'Acute Strait Shock',
    summary: {
      en: 'S1=1: Maritime blockade or kinetic escalation halts Taiwan fab exports and triggers emergency rerouting.',
      zh: 'S1=1：海峡航运或晶圆交付出现急性中断，触发全球算力、电子与金融紧急重构。',
    },
  },
  {
    id: 'R2',
    code: 'R2',
    name: { en: 'Full Tool & Mineral Attrition', zh: '全面封锁与资源消耗战' },
    enName: 'Tool & Mineral Attrition',
    summary: {
      en: '¬S1 ∧ (S4 ∨ S5): No hot war, yet full EUV/HBM embargoes or critical-mineral retaliation lock in hard bifurcation.',
      zh: '¬S1 ∧ (S4 ∨ S5)：未爆发热战，但全面维保断供或关键矿物反制把全球切成硬脱钩双轨。',
    },
  },
  {
    id: 'R3',
    code: 'R3',
    name: { en: 'Deterrence & Fab Diversification', zh: '威慑均衡与多元扩产态' },
    enName: 'Deterrence & Diversification',
    summary: {
      en: '¬S1 ∧ ¬S4 ∧ ¬S5: Shipping stays open and extreme embargoes/mineral halts are avoided.',
      zh: '¬S1 ∧ ¬S4 ∧ ¬S5：海峡保持畅通且各方避免极端全面断供，竞争回归良率、成本与多元扩产。',
    },
  },
];

export const WORLD_META = {
  W1: {
    id: 'W1',
    code: 'W1',
    regimeId: 'R1',
    title: { en: 'Kinetic Silicon Shock', zh: '硅基休克与全球衰退' },
    enTitle: 'Kinetic Silicon Shock',
    horizon: '2027–2030',
    equationNote: 'S1 ∧ ¬S3',
  },
  W2: {
    id: 'W2',
    code: 'W2',
    regimeId: 'R1',
    title: { en: 'Wartime Fab Realignment', zh: '战时紧急替代与阵营重构' },
    enTitle: 'Wartime Fab Realignment',
    horizon: '2027–2031',
    equationNote: 'S1 ∧ S3',
  },
  W3: {
    id: 'W3',
    code: 'W3',
    regimeId: 'R2',
    title: { en: 'Resource & Tooling Attrition', zh: '非对称矿物与设备消耗战' },
    enTitle: 'Resource & Tooling Attrition',
    horizon: '2027–2031',
    equationNote: '¬S1 ∧ S5',
  },
  W4: {
    id: 'W4',
    code: 'W4',
    regimeId: 'R2',
    title: { en: 'Parallel Silicon Cold War', zh: '平行双栈芯片冷战' },
    enTitle: 'Parallel Silicon Cold War',
    horizon: '2027–2031',
    equationNote: '¬S1 ∧ S4 ∧ ¬S5',
  },
  W5: {
    id: 'W5',
    code: 'W5',
    regimeId: 'R3',
    title: { en: 'Multi-Polar Fab Equilibrium', zh: '多极分散制造均衡' },
    enTitle: 'Multi-Polar Fab Equilibrium',
    horizon: '2028–2031',
    equationNote: '¬S1 ∧ ¬S4 ∧ ¬S5 ∧ ¬S6',
  },
  W6: {
    id: 'W6',
    code: 'W6',
    regimeId: 'R3',
    title: { en: 'Pragmatic Guardrail Détente', zh: '务实护栏与可控竞合' },
    enTitle: 'Pragmatic Guardrail Détente',
    horizon: '2027–2031',
    equationNote: '¬S1 ∧ ¬S4 ∧ ¬S5 ∧ S6',
  },
};

export const COLLAPSED_WORLD = {
  id: 'W0',
  code: 'W0',
  regimeId: null,
  title: { en: '2026 Strait Shock', zh: '2026 台海入侵' },
  enTitle: '2026 Strait Shock',
  horizon: '2026-12 (Falsified)',
  peakProbability: 0.12,
  equationNote: 'Polymarket S0 → ~0% (Collapsed)',
};

export const WORLD_SENSOR_LINKS = {
  W1: ['E01', 'E04', 'E06'],
  W2: ['E01', 'E04', 'E07'],
  W3: ['E03', 'E05', 'E06'],
  W4: ['E02', 'E03', 'E07'],
  W5: ['E02', 'E07', 'E08'],
  W6: ['E04', 'E07', 'E08'],
  W0: ['E01'],
};

export const JOINT_FORECAST_DEFS = [
  {
    id: 'J1',
    label: { en: 'Strait Crisis Without Overseas 2nm Buffer', zh: '台海危机 ∧ 海外 2nm 未能顶上' },
    formula: 'P(S1 ∧ ¬S3)',
    predicate: (a) => a.S1_STRAIT_CRISIS === 1 && a.S3_NON_TW_FABS === 0,
    note: {
      en: 'Most severe global electronics & AI hardware supply shock tail risk',
      zh: '全球半导体与算力供应链冲击最剧烈的黑天鹅组合',
    },
  },
  {
    id: 'J2',
    label: { en: 'Dual Embargo & Mineral Retaliation', zh: '设备全面断供 ∧ 关键矿物反制' },
    formula: 'P(S4 ∧ S5)',
    predicate: (a) => a.S4_TOTAL_EMBARGO === 1 && a.S5_MINERAL_SHOCK === 1,
    note: {
      en: 'Compound probability of mutually escalating industrial blockades',
      zh: '双方同时动用光刻维保与关键矿产极限反制的复合断链概率',
    },
  },
  {
    id: 'J3',
    label: { en: 'CN Litho Breakthrough Under Embargo', zh: '全面封锁下本土先进光刻跑通' },
    formula: 'P(S2 ∧ S4)',
    predicate: (a) => a.S2_CN_LITHO === 1 && a.S4_TOTAL_EMBARGO === 1,
    note: {
      en: 'Locks in two permanently self-sufficient competing silicon ecosystems',
      zh: '彻底锁定两套各自闭环、互不依赖的平行半导体生态',
    },
  },
  {
    id: 'J4',
    label: { en: 'Safe-Harbor Diversification', zh: '和平护栏 ∧ 海外替代产能达标' },
    formula: 'P(¬S1 ∧ S3 ∧ S6)',
    predicate: (a) => a.S1_STRAIT_CRISIS === 0 && a.S3_NON_TW_FABS === 1 && a.S6_DETERRENCE_PACT === 1,
    note: {
      en: 'Orderly de-risking without triggering hot war or acute shortage',
      zh: '在保持海峡和平的前提下稳妥分散全球最先进制程集中度',
    },
  },
];

export const PRESET_SCENARIOS = [
  {
    id: 'baseline',
    name: { en: 'Market Consensus', zh: '市场共识基准' },
    subtitle: {
      en: '86% peaceful Strait, yet >50% Silicon Cold War',
      zh: '86% 海峡无热战，却演化出过半概率的芯片消耗战',
    },
    probs: {},
    locks: {},
  },
  {
    id: 'strait_blockade',
    name: { en: 'What if Strait shipping freezes?', zh: '若台海航运遭遇封锁检疫？' },
    subtitle: {
      en: 'Lock S1=YES → Immediate Arizona/Kumamoto buffer test',
      zh: '锁定 S1=YES → 检验美日海外 2nm 产能救火极限',
    },
    probs: {},
    locks: { S1_STRAIT_CRISIS: 1 },
  },
  {
    id: 'cn_breakthrough',
    name: { en: 'What if China cracks indigenous <5nm?', zh: '若全面断供下本土光刻破局？' },
    subtitle: {
      en: 'Lock S1=NO, S2=YES, S4=YES → Two Silicon Stacks',
      zh: '锁定无热战 + 全面断供 + 本土良率跑通 → 平行双栈',
    },
    probs: {},
    locks: { S1_STRAIT_CRISIS: 0, S2_CN_LITHO: 1, S4_TOTAL_EMBARGO: 1 },
  },
  {
    id: 'guardrail_detente',
    name: { en: 'What if quad-hub fabs defuse risk?', zh: '若多极晶圆产能分散化解单岛风险？' },
    subtitle: {
      en: 'Lock S1=NO, S3=YES, S4=NO → Multi-polar peace',
      zh: '锁定海外扩产达标且未全面断供 → 四角稳态均衡',
    },
    probs: { S5_MINERAL_SHOCK: 0.14 },
    locks: { S1_STRAIT_CRISIS: 0, S3_NON_TW_FABS: 1, S4_TOTAL_EMBARGO: 0 },
  },
];
