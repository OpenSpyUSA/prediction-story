export const SCENARIOS = {
  W1: {
    worldId: 'W1',
    title: { en: 'Kinetic Silicon Shock', zh: '硅基休克与全球衰退' },
    subtitle: {
      en: '2027–2030 Tail Forecast · Strait Blockade × Insufficient Overseas 2nm Buffer',
      zh: '2027–2030 尾部推演 · 台海封锁升级 × 海外 2nm 产能尚未顶上',
    },
    horizon: '2027–2030',
    coreThesis: {
      en: 'If a maritime quarantine or kinetic clash halts Taiwan Strait shipping before overseas 2nm and CoWoS fabs reach parity, global AI hardware, smartphones, and autos hit an immediate multi-trillion-dollar supply freeze.',
      zh: '如果台海在海外 2nm 与先进封装尚未形成替代能力前爆发急性封锁或军事摩擦，全球高端 AI 芯片、手机与汽车电子将在数周内遭遇数万亿美元级的硬断粮。',
    },
    causalSummary: {
      en: 'Tail branch inside R1: S1=1 collides with S3=0. Even without physical destruction of Hsinchu fabs, Lloyd’s insurance halts and port closures freeze global semiconductor flow.',
      zh: 'R1 内最极端的尾部冲击：S1 爆发而 S3 尚不具备接盘能力。哪怕晶圆厂本身完好，战争险停保与航道阻断也会瞬间冻住全球芯片交付。',
    },
    actors: ['tsmc', 'us-buyers', 'asml-optics', 'cn-chain'],
    timeline: [
      {
        period: { en: 'Month 1–3 · Insurance Freeze & Fab Halt', zh: '第 1–3 个月 · 航运停保与晶圆断流' },
        headline: {
          en: 'War-risk withdrawal & blockade halt wafer exports; global GPU/SoC inventory drains',
          zh: '战争险撤单与海上检疫切断晶圆出口，全球算力与整机厂库存告急',
        },
        detail: {
          en: 'Hyperscalers immediately halt non-essential pretraining runs and ration existing GPU clusters while consumer electronics factories idle.',
          zh: '北美云厂紧急暂停非核心大模型训练并对现存集群配给；全球消费电子与汽车产线因缺芯停摆。',
        },
      },
      {
        period: { en: 'Year 1–2 · Global Stagflation & Rationing', zh: '第 1–2 年 · 全球滞胀与算力配给' },
        headline: {
          en: 'Full tool & mineral embargoes lock in deep global recession',
          zh: '全面设备断供与矿物反制叠加，全球经济陷入深幅衰退与电子产品涨价',
        },
        detail: {
          en: 'Because Arizona and Kumamoto fabs cannot fill >70% of lost leading-edge volume rapidly, older 7–28nm nodes carry emergency retrofits.',
          zh: '海外新厂短期内无法填补 70% 以上的先进制程缺口，各行各业被迫降级改用成熟制程芯片。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Single-Island Concentration', zh: '先进制程地理集中度' },
        value: '>85% <3nm + CoWoS',
        implication: {
          en: 'No combination of US, EU, or Japanese fabs can replace TSMC’s full volume within 24 months.',
          zh: '24 个月内美欧日任何组合都无法在量级上完全替代台湾本岛的先进逻辑与封装产能。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: 'Strait war-risk surcharges spike >300% alongside commercial quarantine advisories',
          zh: '台海战争险费率暴涨超 300% 并伴随商业船只实质绕行/拦截',
        },
        window: '2027–2029',
        direction: 'confirm',
        threshold: {
          en: 'Air/sea semiconductor shipments drop >30% month-over-month',
          zh: '半导体海空货运量单月跌幅超 30%',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if overseas 2nm & CoWoS fabs already hit scale?', zh: '如果海外 2nm 与封装厂已经提前跑通量产良率？' },
        description: {
          en: 'Lock S3=YES alongside S1=YES—shifting into Wartime Fab Realignment (W2).',
          zh: '同时锁定 S1=YES 与 S3=YES，进入战时紧急替代重构（W2）。',
        },
        targetWorldId: 'W2',
        patchProbs: {},
        locks: { S1_STRAIT_CRISIS: 1, S3_NON_TW_FABS: 1 },
      },
      {
        label: { en: 'What if deterrence holds and crisis never erupts?', zh: '如果威慑稳住、海峡未爆发急性封锁？' },
        description: {
          en: 'Lock S1=NO & S6=YES to return to Pragmatic Guardrail Détente (W6).',
          zh: '锁定 S1=NO 与 S6=YES，回归务实护栏与可控竞合（W6）。',
        },
        targetWorldId: 'W6',
        patchProbs: {},
        locks: { S1_STRAIT_CRISIS: 0, S6_DETERRENCE_PACT: 1 },
      },
    ],
  },
  W2: {
    worldId: 'W2',
    title: { en: 'Wartime Fab Realignment', zh: '战时紧急替代与阵营重构' },
    subtitle: {
      en: '2027–2031 Tail Forecast · Strait Crisis × Overseas 2nm Buffer Online',
      zh: '2027–2031 尾部推演 · 台海冲突 × 海外替代产能紧急顶上',
    },
    horizon: '2027–2031',
    coreThesis: {
      en: 'A Strait crisis erupts after US and Japanese 2nm/packaging fabs have already reached commercial yield—allowing allied defense and priority AI compute to survive via costly wartime reallocation.',
      zh: '台海摩擦爆发时美日海外先进制程与封装已跨过良率门槛，使美欧日得以付出高昂溢价紧急切换产能，避免全球算力彻底停摆，但永久重划了两大技术阵营。',
    },
    causalSummary: {
      en: 'S1=1 buffered by S3=1: crisis accelerates total bifurcation while allied fabs absorb essential high-end silicon.',
      zh: 'S1 冲突遭遇已达标的 S3 替代产能：系统不致彻底瘫痪，但世界在战时法令下彻底断链重组。',
    },
    actors: ['us-buyers', 'asml-optics', 'tsmc', 'cn-chain'],
    timeline: [
      {
        period: { en: '2027–2028 · Defense Priority Allocation', zh: '2027–2028 · 国防优先配额与晶圆征用' },
        headline: {
          en: 'US & Japan invoke Defense Production priorities on Arizona/Kumamoto 2nm lines',
          zh: '美日启动战时生产优先级，将海外 2nm 产线定向分配给核心云厂与防务',
        },
        detail: {
          en: 'Wafer prices surge 40%+ as consumer shipments wait behind defense and frontier AI.',
          zh: '先进晶圆交付价飙升四成以上，消费电子被迫让路给算力与军工芯片。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Packaging & Substrate Bottleneck', zh: '封装与载板残留瓶颈' },
        value: 'ABF Substrates + CoWoS',
        implication: {
          en: 'Front-end wafers mean nothing without localized ABF substrates and advanced packaging lines.',
          zh: '海外前道晶圆厂必须配合本地化的 ABF 载板与封装线才能实际交货。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: 'Overseas <3nm fabs hit parity yield prior to Strait maritime escalation',
          zh: '海外 <3nm 产线先于海峡冲突达成商业良率',
        },
        window: '2027–2028',
        direction: 'confirm',
        threshold: { en: 'Enables emergency allied silicon cutover', zh: '支撑战时紧急替代切换' },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if overseas fabs fail yield parity before crisis?', zh: '如果海外厂在危机爆发时根本还没达标？' },
        description: {
          en: 'Lock S3=NO alongside S1=YES—falling into Kinetic Silicon Shock (W1).',
          zh: '锁定 S3=NO，直接坠入全球硅基休克（W1）。',
        },
        targetWorldId: 'W1',
        patchProbs: {},
        locks: { S1_STRAIT_CRISIS: 1, S3_NON_TW_FABS: 0 },
      },
    ],
  },
  W3: {
    worldId: 'W3',
    title: { en: 'Resource & Tooling Attrition', zh: '非对称矿物与设备消耗战' },
    subtitle: {
      en: '2027–2031 Forecast · No Hot War × Full EUV/HBM Embargo × Mineral Retaliation',
      zh: '2027–2031 真实推演 · 无热战 × 全面设备断供 × 关键矿物反制',
    },
    horizon: '2027–2031',
    coreThesis: {
      en: 'Without a kinetic war in the Strait, US/allied maintenance embargoes on EUV/DUV and HBM trigger Chinese export halts on refined gallium, germanium, and rare earths—trapping both blocs in a costly industrial attrition race.',
      zh: '台海并未开战，但美荷日对存量光刻维保与 HBM 的全面封锁引爆了中国对精炼镓、锗与稀土的出口反制——双方陷入高成本的非对称工业消耗战。',
    },
    causalSummary: {
      en: 'Inside R2 (¬S1), S4 embargoes provoke S5 mineral retaliation (45% conditional odds), spreading supply friction from AI chips to EVs, optics, and defense.',
      zh: '在不开战的前提下（¬S1），极限设备封锁（S4）激活关键矿产反制（S5），把冲突从芯片扩散至光学、新能源与工业制造。',
    },
    actors: ['cn-chain', 'asml-optics', 'us-buyers'],
    timeline: [
      {
        period: { en: '2027 · Servicing Cutoff & Mineral Counter-Ban', zh: '2027 · 原厂维保切断与矿物出口反制' },
        headline: {
          en: 'Allied tool maintenance freezes meet refined gallium/rare-earth export halts',
          zh: '荷日切断存量设备维保，中方随即暂停部分关键精炼矿物与磁材对欧美日出货',
        },
        detail: {
          en: 'Both sides race to cannibalize spares and build alternative supply chains at steep capital cost.',
          zh: '双方一面拼命拆机备件与消耗库存，一面砸重金建设绕开对方的替代产线。',
        },
      },
      {
        period: { en: '2028–2031 · Expensive Redundant Supply Chains', zh: '2028–2031 · 高冗余双轨供应链成型' },
        headline: {
          en: 'Non-Chinese mineral refining scales slowly as domestic Chinese toolmakers substitute DUV',
          zh: '美澳欧矿物精炼线缓慢投产，中国本土设备链同步替换存量海外零件',
        },
        detail: {
          en: 'Global industrial efficiency drops as duplicate factories operate below optimal cost curves.',
          zh: '两套重复建设的供应链推高全球科技与能源设备造价。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Refining Lag Window', zh: '矿物精炼重建窗口' },
        value: '24–42 Months (IEA 2026)',
        implication: {
          en: 'Opening a new mine is faster than building qualified high-purity gallium/rare-earth refining.',
          zh: '新建高纯精炼与分离产线需要两到三年半认证周期，使矿物反制在短期窗口具有高杀伤力。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: 'Allied DUV servicing ban followed within 180 days by refined mineral factory downtime (H03)',
          zh: '荷日维保禁令落地后 180 天内出现关键矿物断供导致海外减产（H03）',
        },
        window: '2027–2028',
        direction: 'confirm',
        threshold: {
          en: 'Spot prices jump >50% and OEMs announce forced procurement switches',
          zh: '现货价格暴涨超 50% 且跨国买方启动强制替代认证',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if China focuses on indigenous litho without mineral halts?', zh: '如果中方克制全面矿产断供，专注本土光刻闭环？' },
        description: {
          en: 'Lock S5=NO & S4=YES—moving into Parallel Silicon Cold War (W4).',
          zh: '锁定 S5=NO 与 S4=YES，进入各筑高墙的平行双栈冷战（W4）。',
        },
        targetWorldId: 'W4',
        patchProbs: {},
        locks: { S1_STRAIT_CRISIS: 0, S4_TOTAL_EMBARGO: 1, S5_MINERAL_SHOCK: 0 },
      },
    ],
  },
  W4: {
    worldId: 'W4',
    title: { en: 'Parallel Silicon Cold War', zh: '平行双栈芯片冷战' },
    subtitle: {
      en: '2027–2031 Forecast · Full Tech Embargo × Two Self-Contained Ecosystems',
      zh: '2027–2031 真实推演 · 全面技术封锁 × 两套平行半导体生态',
    },
    horizon: '2027–2031',
    coreThesis: {
      en: 'With Strait peace preserved yet total semiconductor embargoes enforced, the world splits permanently into two self-contained silicon stacks—US/allied EUV ecosystems vs. China’s indigenous lithography and packaging stack.',
      zh: '台海保持和平但全面芯片封锁持续生效，世界永久分裂为两套互不兼容、各自闭环的硅基技术栈：美日荷台 EUV 生态与中国本土光刻与先进封装生态。',
    },
    causalSummary: {
      en: '¬S1 ∧ S4 ∧ ¬S5: tech bifurcation deepens cleanly without kinetic conflict or acute global raw-material shutdowns.',
      zh: '既未爆发热战，也未引发全行业矿产停摆，冲突被精准隔离在半导体与 AI 算力双栈竞争内部。',
    },
    actors: ['cn-chain', 'asml-optics', 'tsmc', 'us-buyers'],
    timeline: [
      {
        period: { en: '2027–2028 · Clean Hardware Bifurcation', zh: '2027–2028 · 算力硬件标准彻底分叉' },
        headline: {
          en: 'Allied tool controls accelerate full domestic fab & interconnect substitution',
          zh: '全面设备断供倒逼本土软件栈、互联总线与光刻封装加速闭环',
        },
        detail: {
          en: 'Global cloud and AI developers adapt to two incompatible hardware architectures.',
          zh: '全球 AI 软件与模型编译逐步分裂为两套独立的硬件适配路径。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Dual R&D Tax', zh: '双重研发冗余代价' },
        value: '2× Capex Intensity',
        implication: {
          en: 'Maintaining two parallel leading-edge ecosystems duplicates tens of billions in annual fab R&D.',
          zh: '两套先进制程各自从零攻关意味着全球每年多支出数百亿美元重复研发。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: 'Strict DUV/HBM controls hold alongside verified domestic sub-7nm shipments',
          zh: '严厉设备封锁持续且第三方拆解确认本土 <7nm 芯片持续放量',
        },
        window: '2027–2028',
        direction: 'confirm',
        threshold: {
          en: 'Both sides run separate AI stacks with minimal cross-border tooling trade',
          zh: '双方算力栈设备贸易趋零，各自独立迭代',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if mature-node licensing accords ease the embargo?', zh: '如果中美欧日就成熟制程与商业芯片达成护栏协议？' },
        description: {
          en: 'Lock S4=NO & S6=YES—shifting toward Pragmatic Guardrail Détente (W6).',
          zh: '锁定 S4=NO 与 S6=YES，转入可控护栏竞合（W6）。',
        },
        targetWorldId: 'W6',
        patchProbs: {},
        locks: { S1_STRAIT_CRISIS: 0, S4_TOTAL_EMBARGO: 0, S6_DETERRENCE_PACT: 1 },
      },
    ],
  },
  W5: {
    worldId: 'W5',
    title: { en: 'Multi-Polar Fab Equilibrium', zh: '多极分散制造均衡' },
    subtitle: {
      en: '2028–2031 Forecast · No Hot War × Overseas Fab Scale × Friction Without Guardrails',
      zh: '2028–2031 真实推演 · 威慑脆弱 × 海外多极扩产 × 局部摩擦',
    },
    horizon: '2028–2031',
    coreThesis: {
      en: 'Extreme embargoes and Strait war are avoided, yet weak diplomatic guardrails push every major bloc to subsidize redundant domestic fabs—creating global wafer overcapacity in mature nodes and costly fragmentation at the frontier.',
      zh: '虽然避开了全面封锁与海峡热战，但缺乏稳定的危机护栏促使美欧日中各自狂补本土晶圆厂，最终形成多极分散、成本高企、成熟制程过剩的脆弱均衡。',
    },
    causalSummary: {
      en: 'Inside R3 (¬S1 ∧ ¬S4 ∧ ¬S5), lack of diplomatic guardrails (¬S6) pushes nations to over-insure via geographic fab duplication.',
      zh: '在无全面制裁的和平期（R3），因互信护栏缺位（¬S6），各国仍靠财政补贴强行把先进制造分散落地。',
    },
    actors: ['tsmc', 'us-buyers', 'asml-optics'],
    timeline: [
      {
        period: { en: '2028–2031 · Subsidy Race & Regional Hubs', zh: '2028–2031 · 全球晶圆补贴竞赛与区域化中心' },
        headline: {
          en: 'US, Japan, EU & China all run overlapping state-backed fabs with thinner margins',
          zh: '美日欧中均建成补贴支撑的区域晶圆厂，全球晶圆毛利率与利用率结构分化',
        },
        detail: {
          en: 'Single-point Strait shock risk drops substantially as supply disperses.',
          zh: '单点地理风险显著降低，代价是重复投资与折旧负担。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Cost of Resilience', zh: '去集中化的经济账' },
        value: '+20%–35% Wafer Cost',
        implication: {
          en: 'Duplicating cleanrooms outside Taiwan permanently raises leading-edge compute hardware capex.',
          zh: '把最先进制程复制分散到多国将长期抬升算力芯片基准造价。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: 'Arizona/Kumamoto hit parity yield without total embargoes or formal crisis pacts',
          zh: '海外厂良率达标，但同时未出现全面断供或正式双边护栏协议',
        },
        window: '2027–2029',
        direction: 'confirm',
        threshold: { en: 'Multi-region fabs ramp in uneasy parallel', zh: '多区域产线在脆弱互信中并行放量' },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if diplomatic guardrails stabilize crisis hotlines?', zh: '如果外交护栏与商用许可协议落地？' },
        description: {
          en: 'Lock S6=YES to transition cleanly into Pragmatic Guardrail Détente (W6).',
          zh: '锁定 S6=YES，进入更稳健的务实护栏竞合（W6）。',
        },
        targetWorldId: 'W6',
        patchProbs: {},
        locks: { S1_STRAIT_CRISIS: 0, S4_TOTAL_EMBARGO: 0, S6_DETERRENCE_PACT: 1 },
      },
    ],
  },
  W6: {
    worldId: 'W6',
    title: { en: 'Pragmatic Guardrail Détente', zh: '务实护栏与可控竞合' },
    subtitle: {
      en: '2027–2031 Forecast · Current Highest-Probability Baseline · Deterrence Holds',
      zh: '2027–2031 真实推演 · 当前基准最高概率路径 · 威慑护栏稳住大局',
    },
    horizon: '2027–2031',
    coreThesis: {
      en: 'Economic mutual deterrence and functional crisis hotlines keep the Taiwan Strait open, bound export controls to targeted frontier tiers, and allow orderly overseas fab diversification without a supply crash.',
      zh: '在经济相互制衡与常态化危机热线的约束下，台海保持通航、出口管制被限定在特定前沿区间、海外晶圆替代有序推进，全球芯片供应链在不崩盘的前提下实现渐进再平衡。',
    },
    causalSummary: {
      en: 'Baseline highest-weight path (~32%): low kinetic crisis probability (14%) plus ~70% deterrence guardrails (S6) keep extreme blockades contained.',
      zh: '当前市场基准权重最高路径：低急性冲突概率（14%）叠加稳固的威慑护栏（S6 ~70%），把竞争限制在可控非战争框架内。',
    },
    actors: ['tsmc', 'asml-optics', 'cn-chain', 'us-buyers'],
    timeline: [
      {
        period: { en: '2027–2028 · Bounded Licensing & Hotlines', zh: '2027–2028 · 边界清晰的许可制与危机热线' },
        headline: {
          en: 'Mature nodes & consumer silicon trade steadily while frontier AI remains contested',
          zh: '成熟制程与消费芯片维持贸易流通，竞争集中在前沿算力与设备替代',
        },
        detail: {
          en: 'Both Washington and Beijing avoid triggering acute mineral or shipping shockwaves.',
          zh: '中美均克制不触发全面航运封锁或全品类关键矿物断流。',
        },
      },
      {
        period: { en: '2029–2031 · Orderly De-Risking', zh: '2029–2031 · 有序去风险与供应链稳定' },
        headline: {
          en: 'TSMC overseas fabs ramp calmly while Chinese domestic nodes serve domestic demand',
          zh: '海外新厂平稳爬坡，中国本土链满足内部大量需求，全球免于硬着陆',
        },
        detail: {
          en: 'Intense technological rivalry persists without destroying global hardware supply.',
          zh: '科技竞争激烈但未演变为摧毁全球硬件供给的断崖危机。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Fragile Baseline Warning', zh: '稳态下的脆弱性提醒' },
        value: 'S1 Tail Risk = 14%',
        implication: {
          en: 'This remains the most likely path—yet a single miscalculation in S1 or S4 quickly cascades.',
          zh: '虽是最可能主线，但任何 S1 擦枪走火或 S4 极限加码都会迅速打破护栏。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: 'US–China maritime & commerce dialogues hold 4+ quarters without total DUV/mineral bans',
          zh: '中美海空与商务沟通机制连续一年稳定运行且未爆发全面禁运',
        },
        window: '2027–2028',
        direction: 'confirm',
        threshold: {
          en: 'Strait shipping insurance rates stay flat',
          zh: '台海航运保费维持常规水平',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if total EUV/HBM & mineral bans erupt anyway?', zh: '如果即便不开战，设备断供与矿物反制仍全面引爆？' },
        description: {
          en: 'Lock S4=YES & S5=YES—watch détente collapse into Resource Attrition (W3).',
          zh: '锁定 S4=YES 与 S5=YES，观察务实护栏如何滑向资源消耗战（W3）。',
        },
        targetWorldId: 'W3',
        patchProbs: {},
        locks: { S1_STRAIT_CRISIS: 0, S4_TOTAL_EMBARGO: 1, S5_MINERAL_SHOCK: 1 },
      },
      {
        label: { en: 'What if Strait blockade risk materializes?', zh: '如果台海封锁尾部风险真实落地？' },
        description: {
          en: 'Lock S1=YES to stress-test global silicon shock (W1).',
          zh: '锁定 S1=YES，对全球硅基供应链做极限压力测试（W1）。',
        },
        targetWorldId: 'W1',
        patchProbs: {},
        locks: { S1_STRAIT_CRISIS: 1 },
      },
    ],
  },
  W0: {
    worldId: 'W0',
    title: { en: '2026 Strait Shock', zh: '2026 台海入侵' },
    subtitle: {
      en: '2026-12 Falsified Archive · Polymarket 2026 Invasion Branch (~1–2%)',
      zh: '2026-12 已证伪归档 · Polymarket 2026 台海入侵分支',
    },
    horizon: '2025–2026 (Resolved NO)',
    coreThesis: {
      en: 'Polymarket 2026 China–Taiwan invasion contracts closed out the year at 98–99% NO, confirming that immediate military conflict was avoided and shifting strategic focus to 2027–2031 deterrence and fab diversification.',
      zh: 'Polymarket 2026 台海入侵合约年底以 98–99% NO 收尾，确认 2026 年未发生急性军事入侵，战略博弈全面转入 2027–2031 威慑与供应链重构期。',
    },
    causalSummary: {
      en: 'Archived falsified 2026 shock branch serving as temporal reference for the 2027–2031 Strait multiverse.',
      zh: '作为 2026 年历史参照系归档，清晰对照已排除的短期热战假设与中长期结构性风险。',
    },
    actors: ['tsmc', 'cn-chain'],
    timeline: [
      {
        period: { en: '2025–2026 · Deterrence Held Through Year-End', zh: '2025–2026 · 威慑护栏守住全年' },
        headline: {
          en: 'Commercial wafer shipments continue through 2026 without kinetic disruption',
          zh: '台海全年维持通航与晶圆正常交付',
        },
        detail: {
          en: '2026 invasion odds collapse toward 0%.',
          zh: '2026 入侵路径归零。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Historical Peak', zh: '历史峰值赔率' },
        value: '~12% → 0%',
        implication: {
          en: 'Geopolitical tail headlines repeatedly spiked short-term pricing without crossing the threshold.',
          zh: '短期军演消息多次推高市场情绪，但未跨过实质行动门槛。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: { en: 'Polymarket 2026 invasion contract resolves NO on Dec 31, 2026', zh: 'Polymarket 2026 合约于年底结算为 NO' },
        window: '2026-12-31',
        direction: 'confirm',
        threshold: { en: 'Completes archival of S0', zh: '完成 S0 分支归档' },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'Return to Dec 2026 Strait Baseline', zh: '回到 2026-12 地缘基准' },
        description: {
          en: 'Reset locks to inspect the 2027–2031 Silicon & Strait baseline.',
          zh: '重置全部锁定，查看 2027–2031 台海与芯片基准分布。',
        },
        targetWorldId: 'W6',
        patchProbs: null,
      },
    ],
  },
};
