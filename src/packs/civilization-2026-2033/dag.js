export const VARIABLE_ORDER = [
  'M1_AGI_DISCOVERY',
  'M2_POWER_WALL',
  'M3_US_CN_SPLIT',
  'M4_ORBITAL_REUSE',
  'M5_BIO_REGEN',
  'M6_PUBLIC_COMPACT',
];

export const SHORT_CODES = {
  M1_AGI_DISCOVERY: 'M1',
  M2_POWER_WALL: 'M2',
  M3_US_CN_SPLIT: 'M3',
  M4_ORBITAL_REUSE: 'M4',
  M5_BIO_REGEN: 'M5',
  M6_PUBLIC_COMPACT: 'M6',
};

export const CAUSAL_CPT = {
  M1_AGI_DISCOVERY: {
    id: 'M1_AGI_DISCOVERY',
    code: 'M1',
    name: { en: 'Autonomous R&D Closed Loop', zh: '自主科研闭环阈值' },
    parents: [],
    prior: 0.58,
    rationale: {
      en: 'Root prior anchored on Metaculus #3479/#5121 medians and Manifold live AGI-before-2030 contract.',
      zh: '根节点先验来自 Metaculus #3479/#5121 与 Manifold 2030 前 AGI 实时合约。',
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

export function classifyState(s) {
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

  return {
    regimeId: 'R2',
    worldId: m5 === 1 && m6 === 0 ? 'W4' : 'W3',
  };
}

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
    equationNote: 'M1 ∧ (¬M2 ∨ M4) ∧ ¬M6',
  },
  W2: {
    id: 'W2',
    code: 'W2',
    regimeId: 'R1',
    title: { en: 'The Compute Compact', zh: '算力宪章' },
    enTitle: 'The Compute Compact',
    horizon: '2029–2033',
    equationNote: 'M1 ∧ (¬M2 ∨ M4) ∧ M6',
  },
  W3: {
    id: 'W3',
    code: 'W3',
    regimeId: 'R2',
    title: { en: 'Switchboard War', zh: '配电盘战争' },
    enTitle: 'Switchboard War',
    horizon: '2028–2032',
    equationNote: 'M1 ∧ M2 ∧ ¬M4 ∧ ¬(M5 ∧ ¬M6)',
  },
  W4: {
    id: 'W4',
    code: 'W4',
    regimeId: 'R2',
    title: { en: 'Stratified Regeneration', zh: '分层再生时代' },
    enTitle: 'Stratified Regeneration',
    horizon: '2029–2033',
    equationNote: 'M1 ∧ M2 ∧ ¬M4 ∧ M5 ∧ ¬M6',
  },
  W5: {
    id: 'W5',
    code: 'W5',
    regimeId: 'R3',
    title: { en: 'The Capex Winter', zh: '杠杆寒冬' },
    enTitle: 'The Capex Winter',
    horizon: '2028–2031',
    equationNote: '¬M1 ∧ ¬M6',
  },
  W6: {
    id: 'W6',
    code: 'W6',
    regimeId: 'R3',
    title: { en: 'Verifiable Enclaves', zh: '可审计飞地' },
    enTitle: 'Verifiable Enclaves',
    horizon: '2029–2033',
    equationNote: '¬M1 ∧ M6',
  },
};

export const COLLAPSED_WORLD = {
  id: 'W0',
  code: 'W0',
  regimeId: null,
  title: { en: '2026 AGI Miracle', zh: '2026 AGI 速胜' },
  enTitle: 'The 2026 AGI Miracle',
  horizon: '2026-12 (Falsified)',
  peakProbability: 0.24,
  equationNote: 'Polymarket M0 → ~0% (Collapsed)',
};

export const WORLD_SENSOR_LINKS = {
  W1: ['E05', 'E06', 'E01'],
  W2: ['E09', 'E07', 'E11'],
  W3: ['E01', 'E04', 'E12'],
  W4: ['E07', 'E08', 'E09'],
  W5: ['E10', 'E02', 'E01'],
  W6: ['E11', 'E02', 'E04'],
  W0: ['E03'],
};

export const JOINT_FORECAST_DEFS = [
  {
    id: 'J1',
    label: { en: 'AI Loop ∧ Grid Wall ∧ Decoupling', zh: 'AI 闭环 ∧ 电网硬墙 ∧ 硬脱钩' },
    formula: 'P(M1 ∧ M2 ∧ M3)',
    predicate: (a) => a.M1_AGI_DISCOVERY === 1 && a.M2_POWER_WALL === 1 && a.M3_US_CN_SPLIT === 1,
    note: {
      en: 'Compound probability of R&D breakout colliding with power & geopolitical walls',
      zh: '“算法跃迁与物理/地缘双堵点正面对撞”的复合压力概率',
    },
  },
  {
    id: 'J2',
    label: { en: 'AI Loop ∧ Orbital Bypass', zh: 'AI 闭环 ∧ 轨道复用绕墙' },
    formula: 'P(M1 ∧ M4)',
    predicate: (a) => a.M1_AGI_DISCOVERY === 1 && a.M4_ORBITAL_REUSE === 1,
    note: {
      en: 'Joint odds of heavy AI compute demand meeting viable Starship orbital arrays',
      zh: '离地太阳能算力真正成为刚需并跑通发射经济性的联合概率',
    },
  },
  {
    id: 'J3',
    label: { en: 'Bio Regen ∧ No Public Compact', zh: '再生医疗破壁 ∧ 无公共契约' },
    formula: 'P(M5 ∧ ¬M6)',
    predicate: (a) => a.M5_BIO_REGEN === 1 && a.M6_PUBLIC_COMPACT === 0,
    note: {
      en: 'Risk of biological stratification and frozen upper-tier succession',
      zh: '健康寿命率先私有分层、加剧代际交接冻结的联合风险',
    },
  },
  {
    id: 'J4',
    label: { en: 'No AI Loop ∧ Grid Debt ∧ No Backstop', zh: '无科研闭环 ∧ 高电网沉没 ∧ 无兜底' },
    formula: 'P(¬M1 ∧ M2 ∧ ¬M6)',
    predicate: (a) => a.M1_AGI_DISCOVERY === 0 && a.M2_POWER_WALL === 1 && a.M6_PUBLIC_COMPACT === 0,
    note: {
      en: 'Macro credit risk of stranded data-center take-or-pay debt repricing',
      zh: '算力基建债面临现金流断层与折价重估的宏观信用风险',
    },
  },
];

export const PRESET_SCENARIOS = [
  {
    id: 'baseline',
    name: { en: 'Market Consensus', zh: '市场共识基准' },
    subtitle: {
      en: 'Live synced priors · see the Bifurcation Paradox',
      zh: '当前市场先验 · 呈现 55% 突破率下的“分岔悖论”',
    },
    probs: {},
    locks: {},
  },
  {
    id: 'grid_crunch',
    name: { en: 'What if AGI hits, but grids choke?', zh: '若 AI 突破，但地面电网锁死？' },
    subtitle: {
      en: 'Lock M1=YES, M2=YES, M4=NO → Switchboard War',
      zh: '锁定 M1=YES, M2=YES, M4=NO → 配电盘战争爆发',
    },
    probs: {},
    locks: {
      M1_AGI_DISCOVERY: 1,
      M2_POWER_WALL: 1,
      M4_ORBITAL_REUSE: 0,
    },
  },
  {
    id: 'orbital_leap',
    name: { en: 'What if Starship cracks orbital power?', zh: '若星舰跑通轨道离岸算力？' },
    subtitle: {
      en: 'Lock M1=YES & M4=YES → LEO bypasses Earth grids',
      zh: '锁定 M1=YES & M4=YES → 百兆瓦算力迁入近地轨道',
    },
    probs: {
      M6_PUBLIC_COMPACT: 0.24,
    },
    locks: {
      M1_AGI_DISCOVERY: 1,
      M4_ORBITAL_REUSE: 1,
    },
  },
  {
    id: 'capex_winter',
    name: { en: 'What if AI scaling stalls pre-2030?', zh: '若 2030 前自主科研闭环落空？' },
    subtitle: {
      en: 'Lock M1=NO → W1–W4 collapse; $600B debt reprices',
      zh: '锁定 M1=NO → 四条突破支线归零，算力长约重估',
    },
    probs: {},
    locks: { M1_AGI_DISCOVERY: 0 },
  },
];
