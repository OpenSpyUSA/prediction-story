export const SCENARIOS = {
  W1: {
    worldId: 'W1',
    title: { en: 'Fiscal Dominance Melt-Up', zh: '财政主导与通胀融涨' },
    subtitle: {
      en: '2027–2032 Forecast · AI Layoffs × Fed Pivot × Deficits Monetized',
      zh: '2027–2032 真实推演 · AI 就业冲击 × 美联储被迫转向 × 财政主导通胀',
    },
    horizon: '2028–2032',
    coreThesis: {
      en: 'When white-collar AI displacement triggers emergency deficits and Fed rate cuts—while Congress fails to enact offsetting capital taxes—the US resolves its debt and job shock through sustained 4% inflation and nominal asset melt-up.',
      zh: '当 AI 白领失业潮迫使政府扩大救济赤字、美联储重启降息与购债兜底，而国会又未能通过自动化资本税时，美国将通过 4% 左右的高通胀中枢与名义资产融涨来消化债务与社会冲击。',
    },
    causalSummary: {
      en: 'P1=1 activates job-shock politics without enacting P6 redistribution; Fed pivots (P5) to backstop Treasury auctions and labor demand, eroding real bond values.',
      zh: 'P1 引发就业与财政救助诉求，但缺乏 P6 税收闭环；美联储转向兜底（P5）导致实质货币化赤字，长债实际购买力承压而风险资产名义上涨。',
    },
    actors: ['fed', 'treasury-bond', 'electorate-2028', 'hyperscalers-labor'],
    timeline: [
      {
        period: { en: '2027 · White-Collar Contraction Begins', zh: '2027 · 初级白领岗位收缩显现' },
        headline: {
          en: 'Tech, finance & legal hiring freezes push graduate unemployment up >1.5pp',
          zh: '科技、金融与法务端大规模缩招，青年高学历群体失业率跳升',
        },
        detail: {
          en: 'Headline GDP looks resilient thanks to AI capex, yet displaced voters drive sharp political demand for emergency subsidies.',
          zh: 'AI 基建投资让名义 GDP 看似坚挺，但中产白领群体体感恶化，迅速转化为对财政补贴的政治施压。',
        },
      },
      {
        period: { en: '2028 · Election Surge & Fed Pivot', zh: '2028 · 选情反转与货币政策妥协' },
        headline: {
          en: 'FOMC cuts rates and supports Treasury liquidity despite Core PCE near 3.5%',
          zh: '尽管核心 PCE 仍在 3.5% 附近，FOMC 仍以稳就业与稳债市为由转向降息兜底',
        },
        detail: {
          en: 'Fiscal deficits widen toward 8–9% of GDP as stimulus replaces lost wage income without a matching capital-tax consensus.',
          zh: '赤字率冲向 8–9%，但国会未能就自动化资本税达成一致，只能靠短债与央行购债维系。',
        },
      },
      {
        period: { en: '2029–2032 · 4% Inflation Regime', zh: '2029–2032 · 高通胀中枢与资产分层' },
        headline: {
          en: 'Real debt/GDP stabilizes via inflation while equity vs. cash inequality widens',
          zh: '通胀压低实际债务率，但“持有资产者与纯现金/救济人群”贫富急剧拉大',
        },
        detail: {
          en: 'Stocks, gold, and hard energy/grid equities surge in nominal terms as households without assets struggle with sticky living costs.',
          zh: '股票、黄金与电网能源等实物资产名义价格走高，未持有资产的家庭则持续承受生活购买力折损。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Interest Expense Floor', zh: '利息支出刚性底线' },
        value: '>$1.2T / yr',
        implication: {
          en: 'Once net interest tops defense and Medicare growth, political pressure on the Fed becomes overwhelming.',
          zh: '联邦净利息支出超越国防后，白宫要求压低融资成本的政治压力将压倒央行独立性。',
        },
      },
      {
        label: { en: 'Wage vs. Capital Share', zh: '劳动报酬占比下移' },
        value: 'K-Shaped Nominal Boom',
        implication: {
          en: 'Inflation-fueled asset rallies widen wealth concentration unless paired with equity dividends.',
          zh: '缺少股权分红机制的通胀融涨会加剧资产所有权分层。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: 'Fed cuts rates or expands Treasury facilities while Core PCE prints >2.8%',
          zh: '美联储在核心 PCE >2.8% 时降息或扩表维稳国债市场',
        },
        window: '2027–2028',
        direction: 'confirm',
        threshold: {
          en: 'Explicit tolerance of 3%+ inflation band to prevent labor/bond stress',
          zh: '官方表态实质放宽对 3% 以上通胀的容忍窗口',
        },
      },
      {
        signal: {
          en: 'Congress passes strict statutory deficit caps + Fed maintains 4.5%+ real rates',
          zh: '国会通过硬性减赤上限且美联储坚守高利率抗通胀',
        },
        window: '2027–2028',
        direction: 'falsify',
        threshold: {
          en: 'Pushes probability from W1 toward Austerity (W4) or Soft Landing (W5)',
          zh: '将概率从融涨推向紧缩出清（W4）或软着陆（W5）',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if Congress enacts a compute-capital tax & citizen dividend?', zh: '如果 2028 大选后通过了自动化资本税与公民分红？' },
        description: {
          en: 'Lock P4=YES & P6=YES—shifting from inflation melt-up into the Automation New Deal (W2).',
          zh: '锁定 P4=YES 与 P6=YES，从通胀稀释转向制度化的自动化分红新政（W2）。',
        },
        targetWorldId: 'W2',
        patchProbs: { P6_CAPITAL_TAX: 0.9 },
        locks: { P1_AI_LABOR: 1, P4_POPULIST_SWEEP: 1, P6_CAPITAL_TAX: 1 },
      },
      {
        label: { en: 'What if AI job shock never materializes?', zh: '如果 AI 并没有引发大规模白领失业？' },
        description: {
          en: 'Lock P1=NO and raise P2=78%—entering Stagflation & Bond Vigilantes (W3).',
          zh: '锁定 P1=NO 并拉高通胀，进入债市义警与滞胀博弈（W3）。',
        },
        targetWorldId: 'W3',
        patchProbs: { P2_TARIFF_INFLATION: 0.78 },
        locks: { P1_AI_LABOR: 0 },
      },
    ],
  },
  W2: {
    worldId: 'W2',
    title: { en: 'Automation New Deal', zh: '自动化分红新政' },
    subtitle: {
      en: '2027–2032 Forecast · AI Labor Shock × 2028 Mandate × Capital Dividend',
      zh: '2027–2032 真实推演 · 就业冲击 × 2028 统一授权 × 自动化资本税与分红',
    },
    horizon: '2028–2032',
    coreThesis: {
      en: 'Acute white-collar displacement aligns voters behind a unified 2028 mandate that taxes hyperscale compute rents and automated corporate margins into a permanent citizen dividend and retraining trust.',
      zh: '剧烈的白领岗位替代催生出 2028 年统一执政授权，促使美国立法对超大规模算力与自动化资本超额收益征税，转化为长期家庭分红与转型基金。',
    },
    causalSummary: {
      en: 'P1=1 combined with a unified 2028 sweep (P4=1) overcomes corporate lobbying to pass P6 (62% conditional odds), stabilizing household demand without pure debt monetization.',
      zh: 'P1 与 2028 大胜（P4）叠加把资本税法案通过率（P6）推升至 62%，把单纯通胀危机转化为产权与税收重构。',
    },
    actors: ['electorate-2028', 'hyperscalers-labor', 'treasury-bond', 'fed'],
    timeline: [
      {
        period: { en: '2027–2028 · Election Referendum on Automation', zh: '2027–2028 · 围绕自动化分配展开大选辩论' },
        headline: {
          en: 'Compute-rent dividends & AI transition credits dominate swing-state debates',
          zh: '算力租金分红与白领转型账户成为摇摆州核心议题',
        },
        detail: {
          en: 'Voters reject pure corporate tax cuts as job replacement spreads beyond tech into finance, admin, and healthcare billing.',
          zh: '随着自动化替代外溢至金融、行政与医疗账单领域，选民不再满足于传统减税承诺。',
        },
      },
      {
        period: { en: '2029 · Compute & Automation Levy Enacted', zh: '2029 · 联邦自动化与算力附加税立法落地' },
        headline: {
          en: 'Unified Congress funds quarterly household dividends from capital-rent levies',
          zh: '国会通过针对高集中自动化利润的专项税，注入全民家庭分红账户',
        },
        detail: {
          en: 'Hyperscalers accept a structured tax framework in exchange for federal grid-permitting preemption and long-term regulatory certainty.',
          zh: '科技巨头接受结构化征税框架，换取联邦层面的电网并网优先审批与合规豁免确定性。',
        },
      },
      {
        period: { en: '2030–2032 · Post-Wage Fiscal Equilibrium', zh: '2030–2032 · 后工资时代的财政新均衡' },
        headline: {
          en: 'Treasury spreads stabilize as dividend receipts offset part of transfer outlays',
          zh: '新增税源部分对冲转移支付压力，美债长端利差逐步趋稳',
        },
        detail: {
          en: 'After-tax corporate margins compress slightly, yet broad household solvency keeps consumer demand and civil stability intact.',
          zh: '企业税后利润率小幅收敛，但居民端持续购买力保住了内需与社会稳定。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Capital Flight & Tax Arbitrage', zh: '离岸算力逃税套利' },
        value: 'Cross-Border Compute Flight',
        implication: {
          en: 'If US levies exceed global peers too sharply, model training migrates offshore or into orbital hubs unless tied to domestic revenue.',
          zh: '若单边税率过高且未与本土销售挂钩，部分高耗能训练会向海外低税区迁徙。',
        },
      },
      {
        label: { en: 'Legislative Hurdle', zh: '国会统一多数门槛' },
        value: 'White House + Senate 51+',
        implication: {
          en: 'Requires unified budget reconciliation discipline to survive filibuster & court challenges.',
          zh: '必须依托统一执政的预算协调程序才可跨过参议院阻力。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: '2028 major nominees endorse compute/automation taxes + unified coalition sweeps',
          zh: '2028 领跑候选人明确提出自动化征税方案并赢得两院',
        },
        window: '2028 Q1–Q4',
        direction: 'confirm',
        threshold: {
          en: 'Enters formal Ways & Means reconciliation drafting in early 2029',
          zh: '2029 年初正式进入众议院筹款委员会立法草案',
        },
      },
      {
        signal: {
          en: 'Divided 2028 government or Supreme Court blocks federal asset levies',
          zh: '2028 出现分裂国会或司法机构否决联邦资产/算力专项税',
        },
        window: '2028–2029',
        direction: 'falsify',
        threshold: {
          en: 'Forces deficit financing back into W1 (Fiscal Dominance)',
          zh: '迫使财政回到单纯发债与通胀稀释路径（W1）',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if the tax bill gets killed in a divided Congress?', zh: '如果分红税法案在分裂国会流产？' },
        description: {
          en: 'Lock P6=NO while keeping P1=YES—watch deficits spill into W1 (Fiscal Dominance).',
          zh: '锁定 P6=NO 并保持 P1=YES，观察赤字全面滑向财政主导融涨（W1）。',
        },
        targetWorldId: 'W1',
        patchProbs: {},
        locks: { P1_AI_LABOR: 1, P6_CAPITAL_TAX: 0 },
      },
      {
        label: { en: 'What if productivity rises smoothly without layoffs?', zh: '如果生产率温和上升而未爆发失业潮？' },
        description: {
          en: 'Lower P1=18% and P2=22% to inspect a Productivity Soft Landing (W5).',
          zh: '降低 P1 与 P2，切往温和生产力软着陆（W5）。',
        },
        targetWorldId: 'W5',
        patchProbs: { P1_AI_LABOR: 0.18, P2_TARIFF_INFLATION: 0.22 },
      },
    ],
  },
  W3: {
    worldId: 'W3',
    title: { en: 'Stagflation & Bond Vigilantes', zh: '债市义警与滞胀僵局' },
    subtitle: {
      en: '2027–2031 Forecast · Sticky Inflation × >5.5% 10Y Treasury Squeeze',
      zh: '2027–2031 真实推演 · 关税粘性通胀 × 长债利率重估挤压',
    },
    horizon: '2027–2031',
    coreThesis: {
      en: 'AI automates slowly enough to avoid mass job shocks, yet tariff friction, reshoring capex, and 6.5% deficits keep Core PCE sticky above 3.2%—forcing bond vigilantes to reprice long Treasuries and trap growth.',
      zh: 'AI 渐进渗透尚未造成全面失业，但关税壁垒、工业回流与高赤字让核心通胀粘在 3.2% 上方——逼出债市义警抛售长债，把美国经济拖入高利率滞胀僵局。',
    },
    causalSummary: {
      en: 'Without P1 labor panic, sticky P2 inflation triggers Treasury term-premium pressure (P3) while locking the Fed into a protracted higher-for-longer stance.',
      zh: '缺乏 P1 失业危机时，P2 粘性通胀直接把矛盾推向长债收益率（P3），使货币与财政在数年内互相掣肘。',
    },
    actors: ['treasury-bond', 'fed', 'electorate-2028'],
    timeline: [
      {
        period: { en: '2027 · Disinflation Stalls Above 3.2%', zh: '2027 · 通胀回落彻底卡在 3.2% 上方' },
        headline: {
          en: 'Tariff pass-through & utility inflation block Fed rate-cut hopes',
          zh: '关税传导与电力基建涨价封死美联储降息空间',
        },
        detail: {
          en: 'Long-end yields climb steadily as term premia rebuild for the first time in two decades.',
          zh: '长端国债收益率随期限溢价重估而持续抬升。',
        },
      },
      {
        period: { en: '2028–2029 · Treasury Refunding Friction', zh: '2028–2029 · 国债拍卖承压与信贷分化' },
        headline: {
          en: 'Corporate refinancing & housing lock-in slow real growth to ~1%',
          zh: '企业再融资成本与高按揭利率把实际增速压至 ~1% 附近',
        },
        detail: {
          en: 'Nominal debt costs eat a rising share of federal revenue, fueling political blame ahead of and after the 2028 vote.',
          zh: '高企的联邦利息挤占一般预算，围绕物价与债务的政治拉锯愈演愈烈。',
        },
      },
      {
        period: { en: '2030–2031 · Grinding Deleveraging', zh: '2030–2031 · 漫长去杠杆与局部调整' },
        headline: {
          en: 'Slow private balance-sheet repair gradually cools aggregate demand',
          zh: '私人部门被迫漫长去杠杆，直至总需求降温缓解通胀',
        },
        detail: {
          en: 'No sudden crash, but multi-year multiple compression for long-duration tech and real estate.',
          zh: '未必爆发单日崩盘，但长久期科技估值与商业地产经历多年磨底。',
        },
      },
    ],
    constraints: [
      {
        label: { en: '10Y Yield Pain Threshold', zh: '长债痛点阈值' },
        value: '5.25% – 5.75% 10Y UST',
        implication: {
          en: 'Above 5.5%, mortgage activity freezes and regional bank unrealized bond losses resurface.',
          zh: '10 年期突破 5.5% 将再度冻结地产交易并冲击银行浮亏资产。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: 'Core PCE ≥3.2% alongside 10Y UST breaching 5.25–5.50%',
          zh: '核心 PCE 维持 ≥3.2% 且 10Y 美债逼近 5.25–5.50%',
        },
        window: '2027–2028',
        direction: 'confirm',
        threshold: {
          en: 'MOVE volatility spikes without a corresponding jump in unemployment',
          zh: '美债波动率走高但失业率未同步爆发',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if Treasury auctions break and Fed refuses to blink?', zh: '如果美债危机爆发但美联储坚决拒绝救市？' },
        description: {
          en: 'Lock P3=YES & P5=NO—forcing Fiscal Austerity Crunch (W4).',
          zh: '锁定 P3=YES 且 P5=NO，进入硬性紧缩出清（W4）。',
        },
        targetWorldId: 'W4',
        patchProbs: {},
        locks: { P1_AI_LABOR: 0, P3_BOND_SHOCK: 1, P5_FED_PIVOT: 0 },
      },
      {
        label: { en: 'What if AI productivity brings Core PCE back to 2.1%?', zh: '如果 AI 生产率压低通胀、实现软着陆？' },
        description: {
          en: 'Lower P2=18% & P3=12% to test Productivity Soft Landing (W5).',
          zh: '把 P2 与 P3 下调至低位，切往软着陆分支（W5）。',
        },
        targetWorldId: 'W5',
        patchProbs: { P2_TARIFF_INFLATION: 0.18, P3_BOND_SHOCK: 0.12 },
      },
    ],
  },
  W4: {
    worldId: 'W4',
    title: { en: 'Fiscal Austerity Crunch', zh: '紧缩与信用出清' },
    subtitle: {
      en: '2028–2031 Forecast · >5.5% 10Y Shock × No Fed Bailout × Spending Caps',
      zh: '2028–2031 真实推演 · 美债危机 × 央行拒不妥协 × 强制财政紧缩',
    },
    horizon: '2028–2031',
    coreThesis: {
      en: 'When bond vigilantes push 10Y Treasury yields past 5.5% and a hawkish Fed refuses to monetize deficits, Washington is forced into a painful Volcker-style austerity compromise—slashing deficits while triggering a sharp credit shakeout.',
      zh: '当 10 年期美债收益率冲破 5.5% 而鹰派美联储拒绝印钞兜底时，华盛顿被迫接受痛苦的跨党派紧缩妥协——大幅压缩开支并触发一轮剧烈的信用与杠杆出清。',
    },
    causalSummary: {
      en: 'Tail-risk equilibrium inside R2: P3=1 combined with P5=0 forces fiscal contraction instead of inflation.',
      zh: 'R2 内的尾部硬着陆均衡：P3 美债冲击与 P5 央行坚守不转向同时发生，迫使财政端主动收水。',
    },
    actors: ['treasury-bond', 'fed', 'electorate-2028'],
    timeline: [
      {
        period: { en: '2028 · Auction Tail & Hawkish Hold', zh: '2028 · 美债流拍尾部与央行强硬观望' },
        headline: {
          en: '10Y UST spikes toward 5.8% as Fed refuses emergency bond purchases',
          zh: '10Y 美债冲高逼近 5.8%，美联储声明财政问题须由国会解决',
        },
        detail: {
          en: 'Acute market stress forces emergency congressional leadership talks.',
          zh: '债市剧烈重估迫使国会高层启动紧急减赤谈判。',
        },
      },
      {
        period: { en: '2029–2031 · Statutory Caps & Credit Shakeout', zh: '2029–2031 · 强制开支封顶与杠杆出清' },
        headline: {
          en: 'Discretionary cuts & private credit defaults reset inflation down to ~2%',
          zh: '联邦补贴削减叠加私人信贷违约，把通胀强行压回 2% 区间',
        },
        detail: {
          en: 'Painful 18-month recession clears zombie debt and restores long-term Treasury credibility.',
          zh: '经历约一年半的痛苦调整后清除高杠杆泡沫，重建美元长债信用。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Political Survival Limit', zh: '紧缩政治耐受极限' },
        value: 'Bipartisan Crisis Pact',
        implication: {
          en: 'Only severe market shock creates enough bipartisan cover to cap Medicare/discretionary growth.',
          zh: '唯有真实发生的债市危机能提供足够的跨党派政治掩护来削减开支。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: '10Y UST >5.5% combined with bipartisan statutory deficit cap enactment',
          zh: '10Y 美债破 5.5% 且国会达成具法律效力的强制减赤协议',
        },
        window: '2027–2029',
        direction: 'confirm',
        threshold: {
          en: 'Fed keeps policy tight rather than launching QE',
          zh: '美联储保持紧缩而非启动紧急购债',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if the Fed caves and launches YCC?', zh: '如果美联储最终扛不住压力重启兜底？' },
        description: {
          en: 'Lock P5=YES—shifting out of austerity into Stagflation/Fiscal Dominance (W3/W1).',
          zh: '锁定 P5=YES，退出紧缩出清，转向高通胀博弈（W3/W1）。',
        },
        targetWorldId: 'W3',
        patchProbs: {},
        locks: { P3_BOND_SHOCK: 1, P5_FED_PIVOT: 1 },
      },
    ],
  },
  W5: {
    worldId: 'W5',
    title: { en: 'Productivity Soft Landing', zh: '生产力软着陆' },
    subtitle: {
      en: '2027–2031 Forecast · Disinflation × Benign AI Augmentation × Rate Cuts',
      zh: '2027–2031 真实推演 · 通胀平稳回落 × 温和增效 × 秩序降息',
    },
    horizon: '2027–2031',
    coreThesis: {
      en: 'AI lifts measured productivity cleanly without destroying white-collar employment, cooling Core PCE back toward 2.2% and allowing the Fed to cut rates smoothly while deficits stabilize via real growth.',
      zh: 'AI 稳步抬升劳动生产率而未引发剧烈白领失业潮，核心通胀顺利回落至 2.2% 附近，美联储有序降息，真实经济增长自然消化部分赤字压力。',
    },
    causalSummary: {
      en: 'Goldilocks branch inside R3: absence of P1/P2/P3 shocks paired with orderly Fed normalization (P5=1).',
      zh: 'R3 内的金发姑娘路径：既无就业与债市危机，又迎来货币秩序正常化。',
    },
    actors: ['fed', 'hyperscalers-labor', 'treasury-bond'],
    timeline: [
      {
        period: { en: '2027 · Productivity Beats Wage-Price Spiral', zh: '2027 · 生产率增速跑赢关税与工资压力' },
        headline: {
          en: 'Nonfarm productivity holds >2.8% as AI tools diffuse across healthcare & logistics',
          zh: '非农生产率稳定在 2.8% 上方，AI 工具在医疗与物流中降本增效',
        },
        detail: {
          en: 'Inflation cools back toward target without requiring higher unemployment.',
          zh: '通胀在没有牺牲就业的情况下自然降温。',
        },
      },
      {
        period: { en: '2028–2031 · Neutral Rates & Broad Expansion', zh: '2028–2031 · 回归中性利率与温和扩张' },
        headline: {
          en: '10Y UST settles near 3.8–4.2%; incumbent policy steadiness wins 2028',
          zh: '10Y 美债稳定在 3.8–4.2%，温和增长压低激进民粹诉求',
        },
        detail: {
          en: 'Broadest multi-year bull cycle across equities, credit, and capex.',
          zh: '股债双稳，支持中长期实业与科技稳步扩张。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Triple Requirement', zh: '三重平稳条件' },
        value: '¬P1 ∧ ¬P2 ∧ ¬P3',
        implication: {
          en: 'Requires simultaneously avoiding mass layoffs, tariff inflation spikes, and bond-auction stress.',
          zh: '必须同时避开白领失业、关税通胀与美债利率冲击三重风险，因此联合概率天然有限。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: 'Productivity ≥3.0% YoY while Core PCE cools ≤2.3% and 10Y stays <4.5%',
          zh: '非农生产率 ≥3.0% 且核心 PCE ≤2.3%、10Y 美债低于 4.5%',
        },
        window: '2027–2028',
        direction: 'confirm',
        threshold: {
          en: 'Sustained for 2+ quarters alongside stable youth unemployment',
          zh: '连续两季达标且青年白领就业平稳',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if tariffs reignite inflation >3.2%?', zh: '如果关税重燃 3.2% 以上粘性通胀？' },
        description: {
          en: 'Lock P2=YES to watch soft landing fracture into Stagflation (W3).',
          zh: '锁定 P2=YES，观察软着陆如何破裂为债市义警滞胀（W3）。',
        },
        targetWorldId: 'W3',
        patchProbs: {},
        locks: { P1_AI_LABOR: 0, P2_TARIFF_INFLATION: 1 },
      },
    ],
  },
  W6: {
    worldId: 'W6',
    title: { en: 'Muddle-Through Gridlock', zh: '两党僵局与存量博弈' },
    subtitle: {
      en: '2028–2032 Forecast · Divided Government × Slow AI × Range-Bound Rates',
      zh: '2028–2032 真实推演 · 分裂国会 × 渐进工具化 × 窄幅震荡',
    },
    horizon: '2028–2032',
    coreThesis: {
      en: 'Neither the AI job apocalypse nor a bond crisis erupts; a divided 2028 government leaves taxes, deficits, and AI regulation in incremental gridlock while markets range-trade.',
      zh: '既未爆发 AI 失业危机，也未触发美债崩盘；2028 分裂国会把税收、赤字与监管锁在渐进僵局中，美国在惯性里窄幅爬行。',
    },
    causalSummary: {
      en: 'Low-drama baseline inside R3 where P5 stays cautious and neither party wins a sweeping mandate.',
      zh: 'R3 内的无戏剧化惯性分支：美联储保持谨慎，国会继续以临时拨款维持现状。',
    },
    actors: ['electorate-2028', 'fed', 'treasury-bond'],
    timeline: [
      {
        period: { en: '2028 · Split Ticket Election', zh: '2028 · 总统与两院再次分属不同阵营' },
        headline: {
          en: 'Narrow majorities block sweeping tax or spending overhauls',
          zh: '微弱席位差封锁任何激进税改或大规模支出法案',
        },
        detail: {
          en: 'Continuing resolutions and targeted industry incentives replace grand bargains.',
          zh: '临时拨款法案与零碎产业补贴取代宏观改革。',
        },
      },
      {
        period: { en: '2029–2032 · Range-Bound Drift', zh: '2029–2032 · 低斜率惯性增长' },
        headline: {
          en: 'Real GDP drifts ~1.8% while debt slowly compounds toward future reckoning',
          zh: '实际增速维持 ~1.8% 慢爬，债务率缓慢抬升并把终局推向 2030 年代中期',
        },
        detail: {
          en: 'Gradual AI adoption improves corporate margins without breaking social compacts.',
          zh: '企业渐进采用 AI 提效，未触发社会撕裂。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Can-Kicking Horizon', zh: '问题后移窗口' },
        value: '2032+ Entitlement Cliff',
        implication: {
          en: 'Gridlock delays tough Medicare/Social Security trust-fund adjustments closer to insolvency dates.',
          zh: '僵局只是把医保与社保信托基金缺口推迟到更接近 2033 年的硬到期日。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: '2028 delivers split White House / Congress alongside range-bound 4–4.8% 10Y yields',
          zh: '2028 出现分裂政府且 10Y 美债在 4–4.8% 窄幅震荡',
        },
        window: '2028–2029',
        direction: 'confirm',
        threshold: {
          en: 'Absence of major statutory deficit or AI-tax legislation',
          zh: '未出现重大减赤或算力资本税立法',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if AI job shock suddenly accelerates in 2028?', zh: '如果 AI 失业冲击在 2028 年突然加速？' },
        description: {
          en: 'Lock P1=YES to break the gridlock into W1 or W2.',
          zh: '锁定 P1=YES，打破政治僵局进入 W1 或 W2。',
        },
        targetWorldId: 'W2',
        patchProbs: {},
        locks: { P1_AI_LABOR: 1, P4_POPULIST_SWEEP: 1 },
      },
    ],
  },
  W0: {
    worldId: 'W0',
    title: { en: '2026 Hard Landing', zh: '2026 硬着陆衰退' },
    subtitle: {
      en: '2026-12 Falsified Archive · Recession Branch Peaked ~38%',
      zh: '2026-12 已证伪归档 · 曾达 ~38% 赔率的 2026 衰退分支',
    },
    horizon: '2025–2026 (Resolved NO)',
    coreThesis: {
      en: 'Post-mortem of the 2026 US recession call that never arrived: hyperscale capex and 6%+ fiscal deficits kept nominal demand resilient, shifting real structural stress into 2027–2032.',
      zh: '复盘未能发生的 2026 美国硬着陆预期：算力基建资本开支与 6% 以上财政赤字托住了名义增长，将真正的债务、通胀与就业摩擦推入 2027–2032 窗口。',
    },
    causalSummary: {
      en: 'Archiving the falsified 2026 recession path anchors why high deficits and capex can mask underlying fragility before later reckoning.',
      zh: '归档已证伪的 2026 衰退路径，说明高赤字与重资产投资如何在短期内掩盖结构矛盾。',
    },
    actors: ['fed', 'treasury-bond'],
    timeline: [
      {
        period: { en: '2025–2026 · Capex & Deficit Cushion', zh: '2025–2026 · 算力基建与赤字托底' },
        headline: {
          en: 'US avoids NBER contraction despite restrictive short-term policy rates',
          zh: '尽管政策利率偏紧，美国仍绕开了 2026 年全面衰退',
        },
        detail: {
          en: 'Recession odds collapse toward zero by late 2026.',
          zh: '2026 年底衰退赔率归零。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Historical Peak', zh: '历史峰值赔率' },
        value: '~38% → 0%',
        implication: {
          en: 'Classic rate-hike-lags thesis underestimated fiscal & AI capex offset.',
          zh: '传统加息衰退模型低估了财政与 AI 资本开支的对冲效应。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: { en: '2026 concludes with positive real GDP growth', zh: '2026 年底确认全年实际 GDP 正增长' },
        window: '2026-12-31',
        direction: 'confirm',
        threshold: { en: 'Archives 2026 hard-landing branch', zh: '完成 2026 硬着陆分支归档' },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'Return to Dec 2026 Macro Baseline', zh: '回到 2026-12 宏观基准' },
        description: {
          en: 'Reset all locks and view the highest-probability macro regime.',
          zh: '重置全部锁定，查看当前最高权重宏观分支。',
        },
        targetWorldId: 'W3',
        patchProbs: null,
      },
    ],
  },
};
