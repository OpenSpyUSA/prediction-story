export const ACTORS = [
  {
    id: 'fed',
    name: { en: 'The Federal Reserve (FOMC)', zh: '美联储（FOMC）' },
    shortName: { en: 'Federal Reserve', zh: '美联储' },
    entities: 'FOMC / Primary Dealers / Treasury Repo Desk',
    baseline2026: {
      en: 'Caught between sticky >3% tariff/grid inflation and rising Treasury debt-service costs exceeding $1T annually.',
      zh: '夹在 3% 上方粘性通胀与年超万亿美元的美债利息支出之间，货币政策空间持续收窄。',
    },
    bottleneck: {
      en: 'Cannot simultaneously cap 10Y Treasury yields AND crush sticky supply-side inflation with rate hikes.',
      zh: '无法同时用高利率压低供应链通胀，又保证联邦长债拍卖不出现流动性危机。',
    },
    leverage: {
      en: 'Balance-sheet expansion, Standing Repo, and implicit Yield Curve Control decide whether deficits monetize.',
      zh: '常备回购便利、降息节奏与隐性收益率曲线控制（YCC）决定了财政赤字是否走向货币化。',
    },
    trajectories: [
      {
        worldId: 'W1',
        regimeShift: { en: 'Subordinated to Fiscal Dominance & YCC', zh: '从属于财政主导，重启收益率封顶' },
        mechanism: {
          en: 'White-collar layoffs plus Treasury stress force the Fed to cap long yields and let nominal inflation run 3.5–4.5%.',
          zh: '白领失业叠加美债压力迫使美联储压低长端利率，容忍通胀中枢长期上移至 3.5–4.5%。',
        },
        winnerOrLoser: { en: 'Winners: real assets & equity holders; Losers: cash & long-bond savers.', zh: '胜出：实物资产与股权；受损：现金与长债持有人。' },
        keyMetric: { en: 'Fed SOMA Treasury holdings growth while Core PCE > 2.8%.', zh: '核心 PCE >2.8% 时美联储国债持有量重新扩张。' },
      },
      {
        worldId: 'W3',
        regimeShift: { en: 'Pinned at high-for-longer rates amid stagflation', zh: '在滞胀僵局下被迫长期维持限制性高利率' },
        mechanism: {
          en: 'Without mass AI unemployment, sticky inflation keeps FOMC from cutting even as bond vigilantes push 10Y yields past 5.5%.',
          zh: '因未爆发全面失业潮，粘性通胀使 FOMC 无法轻易降息，被迫目睹长端利率持续承压。',
        },
        winnerOrLoser: { en: 'Winners: short-duration T-bills; Losers: levered commercial real estate.', zh: '胜出：短久期美债；受损：高杠杆商业地产与地方基建。' },
        keyMetric: { en: 'Real Fed Funds minus Core PCE spread & MOVE volatility.', zh: '实际政策利率与美债波动率指数。' },
      },
      {
        worldId: 'W5',
        regimeShift: { en: 'Orchestrates clean Productivity Soft Landing', zh: '顺畅兑现生产力驱动的软着陆降息' },
        mechanism: {
          en: 'Disinflationary productivity allows orderly rate cuts back toward neutral without monetization.',
          zh: 'AI 温和提升全要素生产率压低通胀，使美联储从容回归中性利率。',
        },
        winnerOrLoser: { en: 'Broad asset & wage stability.', zh: '全市场资产与居民实际购买力保持平衡。' },
        keyMetric: { en: 'Nonfarm productivity ≥3% with Core PCE ≤2.3%.', zh: '非农生产率 ≥3% 且核心 PCE ≤2.3%。' },
      },
    ],
  },
  {
    id: 'treasury-bond',
    name: { en: 'US Treasury & Global Bond Vigilantes', zh: '美国财政部与全球债市义警' },
    shortName: { en: 'Treasury & Bond Market', zh: '财政部与美债市场' },
    entities: 'US Treasury / Foreign Sovereign Holders / Hedge Funds',
    baseline2026: {
      en: 'Federal deficits near 6–7% of GDP require relentless quarterly refunding supply as foreign central banks diversify at the margin.',
      zh: '占 GDP 约 6–7% 的常态化赤字迫使财政部持续天量发债，而海外央行正边际分散储备。',
    },
    bottleneck: {
      en: 'Primary dealer balance sheets have finite capacity to absorb long-duration auctions when term premia spike.',
      zh: '当期限溢价飙升时，一级交易商资产负债表承接 10Y/30Y 长债的容量存在硬上限。',
    },
    leverage: {
      en: 'Refunding auction tails instantaneously discipline Congress and the White House.',
      zh: '国债拍卖利率飙升能在几周内迫使白宫与国会重新定价预算方案。',
    },
    trajectories: [
      {
        worldId: 'W1',
        regimeShift: { en: 'Relies on short-bill issuance & Fed backstops', zh: '转向短债滚动发行并依赖央行流动性兜底' },
        mechanism: {
          en: 'Treasury leans on T-bills while Fed liquidity absorbs duration shocks.',
          zh: '财政部大量缩短发债久期，由央行接盘维持表面平稳，实质通过通胀稀释债务。',
        },
        winnerOrLoser: { en: 'Real debt/GDP stabilized via nominal inflation; bondholders suffer real losses.', zh: '名义增长稀释债务率，长期名义债权人承受实际购买力损失。' },
        keyMetric: { en: 'T-bill share of total marketable US debt.', zh: '短期国库券占可交易美债总额比例。' },
      },
      {
        worldId: 'W4',
        regimeShift: { en: 'Forces statutory austerity & entitlement caps', zh: '逼出强制性财政紧缩与开支上限' },
        mechanism: {
          en: 'A >5.5% 10Y shock without a Fed bailout compels Congress to slash discretionary and healthcare growth.',
          zh: '在美联储拒绝兜底的前提下，突破 5.5% 的长端利率倒逼国会冻结新增开支。',
        },
        winnerOrLoser: { en: 'Bondholders protected; public programs & subsidies cut sharply.', zh: '保住美元信用，但公共基建与补贴大幅收缩。' },
        keyMetric: { en: 'CBO projected 10-year primary deficit trajectory.', zh: 'CBO 未来十年基本赤字率预测斜率。' },
      },
    ],
  },
  {
    id: 'electorate-2028',
    name: { en: '2028 Electoral Coalitions & Congress', zh: '2028 竞选联盟与美国国会' },
    shortName: { en: '2028 Coalitions', zh: '2028 竞选联盟' },
    entities: 'White House Contenders / Swing-State Voters / Senate & House',
    baseline2026: {
      en: 'Traditional wage-tax cuts no longer answer displaced white-collar anxiety or high housing/healthcare costs.',
      zh: '传统的“降低工资税”已难以回应 AI 替代白领岗位与高生活成本的双重焦虑。',
    },
    bottleneck: {
      en: 'Thin Senate majorities and corporate campaign lobbying block rapid structural tax overhauls unless crisis hits.',
      zh: '微弱国会席位差与游说阻力使激进税制改革在非危机期极难过关。',
    },
    leverage: {
      en: 'Controls corporate/compute tax rates, tariff authority, and household dividend legislation.',
      zh: '掌握自动化资本税、关税授权与居民现金分红立法的最终决定权。',
    },
    trajectories: [
      {
        worldId: 'W2',
        regimeShift: { en: 'Enacts Automation New Deal via unified 2028 mandate', zh: '凭借 2028 统一执政授权通过“自动化分红新政”' },
        mechanism: {
          en: 'Visible AI layoffs unite voters behind a compute-rent levy funding direct household transition accounts.',
          zh: '白领替代潮凝聚跨州选民共识，对超大型算力与垄断资本征税并直接分红给家庭。',
        },
        winnerOrLoser: { en: 'Middle-class households gain floor; concentrated tech equity taxed.', zh: '中产家庭获得非工资收入底线；高度集中科技资本让渡部分超额收益。' },
        keyMetric: { en: 'Passage of federal compute-rent or sovereign dividend legislation.', zh: '联邦算力资本税与公民分红法案投票进度。' },
      },
      {
        worldId: 'W6',
        regimeShift: { en: 'Divided government locks DC into muddle-through gridlock', zh: '分裂国会把华盛顿锁入存量僵局' },
        mechanism: {
          en: 'Neither party secures unified control, leaving legacy tax/entitlement fights unresolved into 2032.',
          zh: '两党在白宫与两院间形成僵局，重大财政与 AI 分配改革一再推迟。',
        },
        winnerOrLoser: { en: 'Status quo incumbents persist; structural debt drift continues.', zh: '现有利益格局延续，结构性赤字慢速累积。' },
        keyMetric: { en: 'Split-ticket control of Presidency vs. Senate/House.', zh: '总统与参众两院是否分属不同党派控制。' },
      },
    ],
  },
  {
    id: 'hyperscalers-labor',
    name: { en: 'US Hyperscalers & White-Collar Labor', zh: '美股科技巨头与白领劳动力' },
    shortName: { en: 'Big Tech & Labor', zh: '科技巨头与白领群体' },
    entities: 'Hyperscalers / Enterprise Software / Professional Workforce',
    baseline2026: {
      en: 'Hyperscalers drive equity-index earnings and capex, while entry-level coding, legal, and support hiring slows.',
      zh: '大型科技平台撑起美股盈利与资本开支，同时初级编程、法务与客服岗位招聘明显收缩。',
    },
    bottleneck: {
      en: 'If household purchasing power stalls under displacement, B2C/B2B revenue faces demand feedback or windfall taxes.',
      zh: '一旦白领消费群体收缩，消费互联网与企业 SaaS 也将面对终端需求回落与政治征税反制。',
    },
    leverage: {
      en: 'Pacing of agent rollout and enterprise productivity gains sets real GDP vs. layoff politics.',
      zh: '自动化代理铺开节奏决定了“温和增效（W5）”还是“剧烈社会冲击（W1/W2）”。',
    },
    trajectories: [
      {
        worldId: 'W2',
        regimeShift: { en: 'Accepts compute windfall taxation in exchange for permitting certainty', zh: '让渡部分算力超额利润换取基建与监管放行确定性' },
        mechanism: {
          en: 'Taxed via automated capital levies while retaining high-margin platform scale.',
          zh: '通过缴纳自动化资本税平息舆论，换取长期算力扩张合法性。',
        },
        winnerOrLoser: { en: 'Scale leaders survive with lower after-tax margins.', zh: '头部平台保住主导地位，税后利润率小幅下移。' },
        keyMetric: { en: 'Effective corporate tax rate on hyperscale compute profits.', zh: '头部科技企业实际有效税率变化。' },
      },
      {
        worldId: 'W5',
        regimeShift: { en: 'Delivers gradual augmentation without mass electoral revolt', zh: '实现温和工具增效，避免引爆剧烈政治反弹' },
        mechanism: {
          en: 'Productivity climbs steadily while new human-complement roles absorb displaced workers.',
          zh: 'AI 作为增效副驾驶提升产出，新服务岗位吸纳大部分转移劳动力。',
        },
        winnerOrLoser: { en: 'Strong broad equity performance & rising real wages.', zh: '美股盈利与居民实际工资双双温和上行。' },
        keyMetric: { en: 'SaaS net retention & prime-age employment ratio.', zh: '企业软件留存率与壮年人口就业率。' },
      },
    ],
  },
];
