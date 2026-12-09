export const VARIABLE_ORDER = [
  'P1_AI_LABOR',
  'P2_TARIFF_INFLATION',
  'P3_BOND_SHOCK',
  'P4_POPULIST_SWEEP',
  'P5_FED_PIVOT',
  'P6_CAPITAL_TAX',
];

export const SHORT_CODES = {
  P1_AI_LABOR: 'P1',
  P2_TARIFF_INFLATION: 'P2',
  P3_BOND_SHOCK: 'P3',
  P4_POPULIST_SWEEP: 'P4',
  P5_FED_PIVOT: 'P5',
  P6_CAPITAL_TAX: 'P6',
};

export const CAUSAL_CPT = {
  P1_AI_LABOR: {
    id: 'P1_AI_LABOR',
    code: 'P1',
    name: { en: 'AI White-Collar Displacement', zh: 'AI 白领替代潮' },
    parents: [],
    prior: 0.48,
    rationale: {
      en: 'Root labor shock driver tracking corporate AI replacement of routine white-collar & entry-level roles.',
      zh: '就业冲击根节点：反映企业用 AI 代理规模替代初级与中层白领岗位的速度。',
    },
  },
  P2_TARIFF_INFLATION: {
    id: 'P2_TARIFF_INFLATION',
    code: 'P2',
    name: { en: 'Sticky Tariff Inflation (>3.2%)', zh: '关税粘性通胀 (>3.2%)' },
    parents: [],
    prior: 0.52,
    rationale: {
      en: 'Root inflation driver from tariffs, reshoring capex, and tight electrical-grid/commodity supply.',
      zh: '通胀根节点：关税壁垒、制造业回流与电力基建瓶颈支撑核心通胀居高不下。',
    },
  },
  P3_BOND_SHOCK: {
    id: 'P3_BOND_SHOCK',
    code: 'P3',
    name: { en: '10Y Treasury Shock (>5.5%)', zh: '美债期限溢价冲击 (>5.5%)' },
    parents: ['P2_TARIFF_INFLATION'],
    table: {
      '1': 0.52,
      '0': 0.18,
    },
    rationale: {
      en: 'Sticky >3.2% inflation (P2=1) forces bond vigilantes to demand higher term premia (52% vs. 18%).',
      zh: '粘性通胀持续（P2=1）迫使长债投资者索取更高期限溢价，冲击概率从 18% 跳升至 52%。',
    },
  },
  P4_POPULIST_SWEEP: {
    id: 'P4_POPULIST_SWEEP',
    code: 'P4',
    name: { en: '2028 Populist Sweep', zh: '2028 强干预阵营大胜' },
    parents: ['P1_AI_LABOR', 'P2_TARIFF_INFLATION'],
    table: {
      '1,1': 0.64,
      '1,0': 0.48,
      '0,1': 0.42,
      '0,0': 0.24,
    },
    rationale: {
      en: 'Simultaneous white-collar job anxiety (P1=1) and high living-cost inflation (P2=1) trigger anti-incumbent sweep odds (64%).',
      zh: '就业焦虑（P1=1）与高生活通胀（P2=1）共振，把 2028 强干预民粹阵营横扫概率推至 64%。',
    },
  },
  P5_FED_PIVOT: {
    id: 'P5_FED_PIVOT',
    code: 'P5',
    name: { en: 'Fed Yield-Curve Pivot / QE', zh: '美联储被迫转向 / YCC' },
    parents: ['P1_AI_LABOR', 'P3_BOND_SHOCK', 'P4_POPULIST_SWEEP'],
    table: {
      '1,1,1': 0.85,
      '1,1,0': 0.68,
      '1,0,1': 0.66,
      '1,0,0': 0.48,
      '0,1,1': 0.62,
      '0,1,0': 0.34,
      '0,0,1': 0.38,
      '0,0,0': 0.22,
    },
    rationale: {
      en: 'Fed pivots fastest when labor shock (P1=1), bond dysfunction (P3=1), and White House pressure (P4=1) align (85%).',
      zh: '当失业冲击（P1）、美债失稳（P3）与白宫政治施压（P4）同时出现时，美联储最可能被迫转向兜底（85%）。',
    },
  },
  P6_CAPITAL_TAX: {
    id: 'P6_CAPITAL_TAX',
    code: 'P6',
    name: { en: 'Compute-Capital Tax & Dividend', zh: '自动化资本税与分红' },
    parents: ['P1_AI_LABOR', 'P4_POPULIST_SWEEP'],
    table: {
      '1,1': 0.62,
      '1,0': 0.26,
      '0,1': 0.22,
      '0,0': 0.09,
    },
    rationale: {
      en: 'Automation taxation & citizen dividends require both visible job shock (P1=1) and unified legislative control (P4=1) → 62%.',
      zh: '对算力与自动化资本征税既需要显性失业冲击（P1=1），也需要统一执政授权（P4=1）→ 62%。',
    },
  },
};

export function classifyState(s) {
  const p1 = s.P1_AI_LABOR;
  const p2 = s.P2_TARIFF_INFLATION;
  const p3 = s.P3_BOND_SHOCK;
  const p5 = s.P5_FED_PIVOT;
  const p6 = s.P6_CAPITAL_TAX;

  if (p1 === 1) {
    return {
      regimeId: 'R1',
      worldId: p6 === 1 ? 'W2' : 'W1',
    };
  }

  if (p2 === 1 || p3 === 1) {
    return {
      regimeId: 'R2',
      worldId: p5 === 0 && p3 === 1 ? 'W4' : 'W3',
    };
  }

  return {
    regimeId: 'R3',
    worldId: p5 === 1 ? 'W5' : 'W6',
  };
}

export const REGIME_META = [
  {
    id: 'R1',
    code: 'R1',
    name: { en: 'Automation Labor Shock', zh: '自动化就业冲击态' },
    enName: 'Automation Labor Shock',
    summary: {
      en: 'P1=1: White-collar displacement becomes the dominant US macro & electoral variable.',
      zh: 'P1=1：白领岗位替代超越传统周期波动，成为主导美联储与 2028 大选的首要宏观变量。',
    },
  },
  {
    id: 'R2',
    code: 'R2',
    name: { en: 'Stagflation & Debt Wall', zh: '滞胀与美债硬约束' },
    enName: 'Stagflation & Debt Wall',
    summary: {
      en: '¬P1 ∧ (P2 ∨ P3): Labor remains tight while tariff inflation & 10Y Treasury term premia squeeze policy.',
      zh: '¬P1 ∧ (P2 ∨ P3)：尚未爆发大规模 AI 失业，但粘性通胀与美债利率逼迫财政和货币体系迎头相撞。',
    },
  },
  {
    id: 'R3',
    code: 'R3',
    name: { en: 'Gradual Productivity Drift', zh: '温和生产力爬坡态' },
    enName: 'Gradual Productivity Drift',
    summary: {
      en: '¬P1 ∧ ¬P2 ∧ ¬P3: Disinflation holds without mass white-collar displacement or a bond crisis.',
      zh: '¬P1 ∧ ¬P2 ∧ ¬P3：既未发生剧烈 AI 失业潮，也未引爆美债危机，经济在存量博弈中缓步增长。',
    },
  },
];

export const WORLD_META = {
  W1: {
    id: 'W1',
    code: 'W1',
    regimeId: 'R1',
    title: { en: 'Fiscal Dominance Melt-Up', zh: '财政主导与通胀融涨' },
    enTitle: 'Fiscal Dominance Melt-Up',
    horizon: '2028–2032',
    equationNote: 'P1 ∧ ¬P6',
  },
  W2: {
    id: 'W2',
    code: 'W2',
    regimeId: 'R1',
    title: { en: 'Automation New Deal', zh: '自动化分红新政' },
    enTitle: 'Automation New Deal',
    horizon: '2028–2032',
    equationNote: 'P1 ∧ P6',
  },
  W3: {
    id: 'W3',
    code: 'W3',
    regimeId: 'R2',
    title: { en: 'Stagflation & Bond Vigilantes', zh: '债市义警与滞胀僵局' },
    enTitle: 'Stagflation & Bond Vigilantes',
    horizon: '2027–2031',
    equationNote: '¬P1 ∧ (P2 ∨ P3) ∧ ¬(¬P5 ∧ P3)',
  },
  W4: {
    id: 'W4',
    code: 'W4',
    regimeId: 'R2',
    title: { en: 'Fiscal Austerity Crunch', zh: '紧缩与信用出清' },
    enTitle: 'Fiscal Austerity Crunch',
    horizon: '2028–2031',
    equationNote: '¬P1 ∧ P3 ∧ ¬P5',
  },
  W5: {
    id: 'W5',
    code: 'W5',
    regimeId: 'R3',
    title: { en: 'Productivity Soft Landing', zh: '生产力软着陆' },
    enTitle: 'Productivity Soft Landing',
    horizon: '2027–2031',
    equationNote: '¬P1 ∧ ¬P2 ∧ ¬P3 ∧ P5',
  },
  W6: {
    id: 'W6',
    code: 'W6',
    regimeId: 'R3',
    title: { en: 'Muddle-Through Gridlock', zh: '两党僵局与存量博弈' },
    enTitle: 'Muddle-Through Gridlock',
    horizon: '2028–2032',
    equationNote: '¬P1 ∧ ¬P2 ∧ ¬P3 ∧ ¬P5',
  },
};

export const COLLAPSED_WORLD = {
  id: 'W0',
  code: 'W0',
  regimeId: null,
  title: { en: '2026 Hard Landing', zh: '2026 硬着陆衰退' },
  enTitle: '2026 Hard Landing',
  horizon: '2026-12 (Falsified)',
  peakProbability: 0.38,
  equationNote: '2026 US Recession → ~0% (Collapsed)',
};

export const WORLD_SENSOR_LINKS = {
  W1: ['E01', 'E03', 'E05'],
  W2: ['E01', 'E06', 'E08'],
  W3: ['E02', 'E03', 'E07'],
  W4: ['E03', 'E05', 'E07'],
  W5: ['E02', 'E04', 'E05'],
  W6: ['E02', 'E04', 'E06'],
  W0: ['E01'],
};

export const JOINT_FORECAST_DEFS = [
  {
    id: 'J1',
    label: { en: 'AI Shock ∧ Treasury Crisis ∧ Fed Pivot', zh: 'AI 失业 ∧ 美债危机 ∧ 美联储兜底' },
    formula: 'P(P1 ∧ P3 ∧ P5)',
    predicate: (a) => a.P1_AI_LABOR === 1 && a.P3_BOND_SHOCK === 1 && a.P5_FED_PIVOT === 1,
    note: {
      en: 'High-volatility regime of simultaneous labor disruption and sovereign debt monetization',
      zh: '就业萎缩迫使救市、同时长债承压引发货币化兜底的极高波动路径',
    },
  },
  {
    id: 'J2',
    label: { en: '2028 Sweep ∧ Automation Tax Enacted', zh: '2028 民粹大胜 ∧ 自动化资本税落地' },
    formula: 'P(P4 ∧ P6)',
    predicate: (a) => a.P4_POPULIST_SWEEP === 1 && a.P6_CAPITAL_TAX === 1,
    note: {
      en: 'Electoral mandate translating directly into structural corporate/compute redistribution',
      zh: '选举大胜直接转化为永久性资本/算力税制重塑的概率',
    },
  },
  {
    id: 'J3',
    label: { en: 'Sticky Inflation ∧ Bond Vigilantes', zh: '粘性通胀 ∧ 美债收益率破 5.5%' },
    formula: 'P(P2 ∧ P3)',
    predicate: (a) => a.P2_TARIFF_INFLATION === 1 && a.P3_BOND_SHOCK === 1,
    note: {
      en: 'Core macro squeeze forcing hard choices between interest expense and entitlements',
      zh: '通胀与长债利率共振挤压财政空间的硬滞胀概率',
    },
  },
  {
    id: 'J4',
    label: { en: 'Goldilocks: No Labor Shock ∧ No Bond Shock', zh: '金发姑娘态：无失业冲击 ∧ 无美债危机' },
    formula: 'P(¬P1 ∧ ¬P2 ∧ ¬P3)',
    predicate: (a) => a.P1_AI_LABOR === 0 && a.P2_TARIFF_INFLATION === 0 && a.P3_BOND_SHOCK === 0,
    note: {
      en: 'Benign gradual productivity climb without structural shocks',
      zh: '不爆发重大就业冲击或美债危机的温和软着陆空间',
    },
  },
];

export const PRESET_SCENARIOS = [
  {
    id: 'baseline',
    name: { en: 'Market Consensus', zh: '市场共识基准' },
    subtitle: {
      en: '48% AI job shock × 52% sticky tariff inflation',
      zh: '48% 白领替代冲击 × 52% 粘性关税通胀基准',
    },
    probs: {},
    locks: {},
  },
  {
    id: 'bond_vigilantes',
    name: { en: 'What if 10Y yields break 5.5%?', zh: '若 10 年期美债冲破 5.5%？' },
    subtitle: {
      en: 'Lock P3=YES → Bond vigilantes force Fed dilemma',
      zh: '锁定 P3=YES → 债市罢买逼宫美联储与财政部',
    },
    probs: {},
    locks: { P3_BOND_SHOCK: 1 },
  },
  {
    id: 'ai_new_deal',
    name: { en: 'What if AI layoffs force a New Deal?', zh: '若白领失业潮倒逼算力税新政？' },
    subtitle: {
      en: 'Lock P1=YES & P4=YES → Compute dividend compact',
      zh: '锁定 P1=YES & P4=YES → 2028 改写资本征税契约',
    },
    probs: { P6_CAPITAL_TAX: 0.74 },
    locks: { P1_AI_LABOR: 1, P4_POPULIST_SWEEP: 1 },
  },
  {
    id: 'soft_landing',
    name: { en: 'What if AI lifts productivity softly?', zh: '若 AI 温和增效且通胀回落？' },
    subtitle: {
      en: 'Lock P1=NO, P2=NO, P3=NO → Disinflation boom',
      zh: '锁定无失业潮、无粘性通胀与无美债危机 → 软着陆',
    },
    probs: {},
    locks: { P1_AI_LABOR: 0, P2_TARIFF_INFLATION: 0, P3_BOND_SHOCK: 0 },
  },
];
