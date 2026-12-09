export const EVIDENCE_SENSORS = [
  {
    id: 'E01',
    code: 'E01',
    window: '2027 Q1–Q4',
    category: { en: 'US Labor Market', zh: '美国白领就业市场' },
    title: {
      en: 'US college-grad (22–29) & software/support unemployment jumps >1.5pp YoY',
      zh: '美国 22–29 岁高学历与软件/客服类岗位失业率同比跃升超 1.5%',
    },
    criterion: {
      en: 'BLS CPS data shows 3-month rolling unemployment for ages 22–29 with bachelor degrees rising ≥1.5pp alongside flat/growing overall GDP.',
      zh: '美国劳工统计局 CPS 数据显示本科学历青年失业率 3 个月均值上升 ≥1.5 个百分点，且非由传统衰退驱动。',
    },
    workbenchRef: { en: 'BLS CPS · S&P 500 Payrolls', zh: 'BLS 就业统计 · 标普企业裁员追踪' },
    impacts: [
      { marketId: 'P1_AI_LABOR', lrConfirm: 3.4, lrFalsify: 0.38 },
      { marketId: 'P4_POPULIST_SWEEP', lrConfirm: 1.5, lrFalsify: 0.8 },
    ],
  },
  {
    id: 'E02',
    code: 'E02',
    window: '2027 Q1–Q4',
    category: { en: 'Inflation & Tariffs', zh: '通胀与关税传导' },
    title: {
      en: 'US Core PCE stays above 3.2% YoY for two consecutive quarters',
      zh: '美国核心 PCE 连续两个季度停留在 3.2% 以上',
    },
    criterion: {
      en: 'BEA Core PCE annualized 6-month rate prints ≥3.2% across consecutive releases driven by goods tariffs and utility/housing costs.',
      zh: 'BEA 核心 PCE 连续多期年化维持在 3.2% 及以上，商品关税与电价/房租形成二次粘性。',
    },
    workbenchRef: { en: 'BEA Core PCE · Tariff Schedule', zh: 'BEA 核心 PCE · 关税生效清单' },
    impacts: [
      { marketId: 'P2_TARIFF_INFLATION', lrConfirm: 3.2, lrFalsify: 0.35 },
      { marketId: 'P3_BOND_SHOCK', lrConfirm: 1.6, lrFalsify: 0.72 },
    ],
  },
  {
    id: 'E03',
    code: 'E03',
    window: '2027–2028',
    category: { en: 'Treasury Market', zh: '美债市场压力测试' },
    title: {
      en: '10-Year US Treasury yield breaches 5.5% or primary dealers absorb >25% auction tail',
      zh: '10 年期美债收益率突破 5.5% 或国债拍卖出现剧烈尾部折价',
    },
    criterion: {
      en: 'Benchmark 10Y UST closes above 5.50% for 10+ trading days or a quarterly refunding 10Y/30Y auction tails >4 bps.',
      zh: '10 年期美债收盘连续十日站上 5.50%，或季度再融资长债拍卖出现超 4 个基点的剧烈流拍尾部。',
    },
    workbenchRef: { en: 'US Treasury Refunding · MOVE Index', zh: '美国财政部再融资 · 美债波动率' },
    impacts: [
      { marketId: 'P3_BOND_SHOCK', lrConfirm: 3.8, lrFalsify: 0.42 },
      { marketId: 'P5_FED_PIVOT', lrConfirm: 1.85, lrFalsify: 0.78 },
    ],
  },
  {
    id: 'E04',
    code: 'E04',
    window: '2027–2028',
    category: { en: 'Productivity & Disinflation', zh: '生产力与通缩抵消' },
    title: {
      en: 'US nonfarm labor productivity prints ≥3.0% YoY while Core PCE drops ≤2.3%',
      zh: '美国非农劳动生产率同比 ≥3.0% 且核心 PCE 回落至 ≤2.3%',
    },
    criterion: {
      en: 'Sustained productivity surge absorbs tariff costs without triggering mass white-collar unemployment.',
      zh: '全要素与劳动生产率持续抬升吸收掉关税冲击，同时未伴随大规模青年白领失业。',
    },
    workbenchRef: { en: 'BLS Productivity · BEA PCE', zh: 'BLS 生产率公报 · 通胀剪刀差' },
    impacts: [
      { marketId: 'P2_TARIFF_INFLATION', lrConfirm: 0.32, lrFalsify: 1.6 },
      { marketId: 'P3_BOND_SHOCK', lrConfirm: 0.45, lrFalsify: 1.35 },
    ],
  },
  {
    id: 'E05',
    code: 'E05',
    window: '2027–2028',
    category: { en: 'Federal Reserve Policy', zh: '美联储货币独立性' },
    title: {
      en: 'Fed launches emergency liquidity facility or cuts rates while Core PCE > 2.8%',
      zh: '美联储在核心 PCE > 2.8% 的背景下重启降息或变相扩表护盘',
    },
    criterion: {
      en: 'FOMC announces rate cuts or Treasury-market standing repo/QE expansion despite inflation remaining well above its 2% target.',
      zh: 'FOMC 在通胀仍显著高于 2% 的环境下启动降息、临时国债购买或常备流动性扩张。',
    },
    workbenchRef: { en: 'FOMC Minutes · Fed H.4.1', zh: 'FOMC 纪要 · 美联储资产负债表' },
    impacts: [{ marketId: 'P5_FED_PIVOT', lrConfirm: 3.6, lrFalsify: 0.36 }],
  },
  {
    id: 'E06',
    code: 'E06',
    window: '2028 Q1–Q3',
    category: { en: '2028 Election Primaries', zh: '2028 美国大选初选风向' },
    title: {
      en: 'Both major party frontrunners campaign on AI compute levies or household cash transfers',
      zh: '两党领跑候选人均将“算力/资产征税”或“家庭直接补贴”写入核心竞选纲领',
    },
    criterion: {
      en: 'Major party nominees endorse explicit automated-capital taxes, sovereign wealth dividends, or universal AI transition credits.',
      zh: '主要党派提名人正式背书对自动化/数据中心超额收益征税或发放直接居民补贴。',
    },
    workbenchRef: { en: 'Polymarket 2028 · Party Platforms', zh: 'Polymarket 2028 · 竞选纲领追踪' },
    impacts: [
      { marketId: 'P4_POPULIST_SWEEP', lrConfirm: 2.2, lrFalsify: 0.55 },
      { marketId: 'P6_CAPITAL_TAX', lrConfirm: 2.8, lrFalsify: 0.45 },
    ],
  },
  {
    id: 'E07',
    code: 'E07',
    window: '2027–2028',
    category: { en: 'Congressional Fiscal Discipline', zh: '国会财政紧缩阻力' },
    title: {
      en: 'Bipartisan deficit commission forces binding spending caps ahead of 2028',
      zh: '两党在 2028 前达成具备强制触发机制的联邦开支冻结或减赤协议',
    },
    criterion: {
      en: 'Congress enacts statutory discretionary & healthcare growth caps to stabilize Treasury auctions.',
      zh: '国会通过具有法律约束力的支出上限法案，以换取长债拍卖平稳。',
    },
    workbenchRef: { en: 'CBO Budget Score · US Congress', zh: 'CBO 预算评估 · 国会表决' },
    impacts: [
      { marketId: 'P3_BOND_SHOCK', lrConfirm: 0.42, lrFalsify: 1.55 },
      { marketId: 'P6_CAPITAL_TAX', lrConfirm: 0.52, lrFalsify: 1.25 },
    ],
  },
  {
    id: 'E08',
    code: 'E08',
    window: '2028 Q4',
    category: { en: '2028 General Election', zh: '2028 大选最终授权' },
    title: {
      en: 'Unified White House + Congress sweep by an interventionist coalition',
      zh: '强干预/民粹阵营在 2028 年 11 月同时夺得白宫与参众两院多数',
    },
    criterion: {
      en: 'Certified November 2028 election returns deliver unified legislative & executive control to an interventionist platform.',
      zh: '2028 年 11 月大选结果确认强干预阵营赢得行政与两院完全执政权。',
    },
    workbenchRef: { en: '2028 US Election Results', zh: '2028 美国大选最终计票' },
    impacts: [
      { marketId: 'P4_POPULIST_SWEEP', lrConfirm: 4.5, lrFalsify: 0.2 },
      { marketId: 'P6_CAPITAL_TAX', lrConfirm: 1.9, lrFalsify: 0.55 },
    ],
  },
];
