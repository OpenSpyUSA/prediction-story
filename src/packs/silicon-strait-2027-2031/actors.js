export const ACTORS = [
  {
    id: 'tsmc',
    name: { en: 'TSMC & Taiwan Semiconductor Cluster', zh: 'TSMC 与台湾地区晶圆集群' },
    shortName: { en: 'TSMC Cluster', zh: 'TSMC 晶圆集群' },
    entities: 'TSMC Hsinchu/Tainan / ASE / Arizona & Kumamoto Fabs',
    baseline2026: {
      en: 'Fabricates the overwhelming majority of global <3nm AI accelerators and CoWoS advanced packaging while ramping US/Japan fabs.',
      zh: '承担全球绝大多数 <3nm AI 算力芯片与 CoWoS 先进封装，同时推进亚利桑那与熊本厂爬坡。',
    },
    bottleneck: {
      en: 'Ultra-pure water, 24/7 grid power, specialized resist imports, and maritime shipping lanes remain geographically concentrated.',
      zh: '高纯水、连续供电、光刻胶进口与海空货运走廊高度集中。',
    },
    leverage: {
      en: 'Physical concentration acts simultaneously as economic "Silicon Shield" deterrence and systemic single-point fragility.',
      zh: '极端制造集中度既是经济层面的“硅盾”威慑，也是全球科技产业最大的单点脆弱性。',
    },
    trajectories: [
      {
        worldId: 'W1',
        regimeShift: { en: 'Strait shipping halt freezes global AI & smartphone silicon flow', zh: '海峡航运中断令全球高端算力与消费电子断粮' },
        mechanism: {
          en: 'Even without physical fab damage, insurance freezes and port closures stop wafer & CoWoS deliveries worldwide.',
          zh: '即便厂房未受损，战争险停保与港口封锁也会令全球高端晶圆与封装瞬间停摆。',
        },
        winnerOrLoser: { en: 'Global hardware supply chain suffers multi-trillion-dollar shock.', zh: '全球电子制造与算力基建遭受数万亿美元级冲击。' },
        keyMetric: { en: 'Kaohsiung/Taoyuan semiconductor air & sea freight volume.', zh: '台湾地区半导体海空运周度吞吐量。' },
      },
      {
        worldId: 'W5',
        regimeShift: { en: 'Transitions from single-island monopoly to federated US/JP/TW footprint', zh: '从单点集中转向跨美日台的分散多极制造网络' },
        mechanism: {
          en: 'Arizona and Kumamoto lines reach yield parity while Hsinchu remains the R&D flagship.',
          zh: '海外厂站稳商业良率，新竹保留最前沿研发，整体供应链韧性显著提高。',
        },
        winnerOrLoser: { en: 'Lower systemic tail risk; higher unit wafer operating costs.', zh: '系统性尾部风险下降，但单片晶圆全球平均制造成本上移。' },
        keyMetric: { en: 'Share of <3nm capacity fabricated outside Taiwan.', zh: '台湾以外地区 <3nm 先进晶圆产能占比。' },
      },
    ],
  },
  {
    id: 'asml-optics',
    name: { en: 'ASML & European/Japanese Tooling Chain', zh: 'ASML 与欧日精密设备链' },
    shortName: { en: 'ASML & Tooling', zh: 'ASML 与设备链' },
    entities: 'ASML / Zeiss / Trumpf / Tokyo Electron / Shin-Etsu',
    baseline2026: {
      en: 'Holds 100% monopoly on EUV/High-NA lithography and key photoresists/etchers across global leading-edge fabs.',
      zh: '掌握全球 EUV/High-NA 光刻机、蔡司光学镜头、刻蚀与核心光刻胶的绝对供应入口。',
    },
    bottleneck: {
      en: 'Caught between US export-control decrees, European industrial autonomy, and lost maintenance revenues.',
      zh: '夹在美国出口管制施压、欧洲产业自主诉求与高毛利维保收入损失之间。',
    },
    leverage: {
      en: 'Installed-base servicing and spare-part telemetry control actual fab uptime.',
      zh: '存量设备远程诊断、激光光源备件与耗材直接决定下游晶圆厂实际开机率。',
    },
    trajectories: [
      {
        worldId: 'W4',
        regimeShift: { en: 'Locked into strict bloc-only servicing under total embargo', zh: '全面封锁下转为彻底按阵营划分的排他性设备供应' },
        mechanism: {
          en: 'Terminates legacy DUV servicing in China, accelerating parallel domestic replacement races.',
          zh: '切断存量 DUV 维保与软件更新，客观上倒逼全链条平行替代竞赛。',
        },
        winnerOrLoser: { en: 'Near-term service margin hit; guaranteed allied fab subsidies.', zh: '短期售后收入承压，但获美欧日扩产订单长期兜底。' },
        keyMetric: { en: 'ASML China service revenue share & Dutch license denials.', zh: 'ASML 中国区维保收入占比与荷兰出口许可吊销数。' },
      },
      {
        worldId: 'W6',
        regimeShift: { en: 'Maintains narrow non-frontier commercial channels under guardrails', zh: '在护栏协定下保留成熟制程商业许可通道' },
        mechanism: {
          en: 'Predictable mature-node rules preserve global cashflow to fund next-gen High-NA R&D.',
          zh: '可预期的成熟制程规则保住了研发现金流，支撑下一代光刻演进。',
        },
        winnerOrLoser: { en: 'High R&D continuity without acute supply shock.', zh: '维持稳健设备研发节奏与供应链可预测性。' },
        keyMetric: { en: 'Share of BIS/Dutch mature-node licenses approved cleanly.', zh: '成熟制程商业许可稳定通过率。' },
      },
    ],
  },
  {
    id: 'cn-chain',
    name: { en: 'China Domestic Fabs & Critical Minerals', zh: '中国本土芯片链与关键矿产' },
    shortName: { en: 'CN Fabs & Minerals', zh: '本土制造与矿产链' },
    entities: 'Domestic Fabs & Toolmakers / Gallium, Germanium & Rare-Earth Processors',
    baseline2026: {
      en: 'Combines intense investment in domestic lithography/packaging with dominant global refining shares in gallium, germanium, and rare earths (IEA 2026).',
      zh: '一方面全力攻坚本土光刻与先进封装良率，另一方面掌握全球高比例的镓、锗、稀土等关键加工链（IEA 2026）。',
    },
    bottleneck: {
      en: 'Sub-7nm wafer throughput and HBM stacking yield without new EUV tools; risking overseas customer decoupling if mineral bans bite.',
      zh: '无新增 EUV 下推进 <7nm 高良率扩产难度极高；而若过度动用矿产反制，会加速西方客户永久性切换替代源。',
    },
    leverage: {
      en: 'Asymmetric counter-leverage over refined mineral precursors and mature-node industrial electronics.',
      zh: '握有关键化工原料精炼与全球工业级成熟芯片产能的非对称反制筹码。',
    },
    trajectories: [
      {
        worldId: 'W3',
        regimeShift: { en: 'Deploys critical-mineral retaliation against total EUV/HBM embargo', zh: '以关键矿物与特气出口反制对冲全面芯片断供' },
        mechanism: {
          en: 'Targeted export halts spike Western defense & chip-material costs while pushing domestic fabs to full autonomy.',
          zh: '限制精炼镓锗与稀土出口推高海外制造成本，同时本土进入全产业链自给攻坚。',
        },
        winnerOrLoser: { en: 'Painful global inflation; accelerates non-Chinese mineral refining buildouts.', zh: '引发全球制造业涨价，同时迫使美澳日加速建设替代精炼厂。' },
        keyMetric: { en: 'Spot price of refined gallium/rare earths & non-single-source qualification lead times.', zh: '精炼镓/稀土现货价格与海外替代认证周期。' },
      },
      {
        worldId: 'W4',
        regimeShift: { en: 'Builds self-contained parallel sub-7nm & AI compute stack', zh: '在全面封锁下建成完全自洽的平行芯片与算力栈' },
        mechanism: {
          en: 'Achieves viable domestic yields while avoiding prolonged global raw-material shutdowns.',
          zh: '本土产线站稳商业良率，形成与西方体系平行运转的独立算力生态。',
        },
        winnerOrLoser: { en: 'Permanent bifurcation of global AI hardware standards.', zh: '全球 AI 硬件与软件生态永久分叉为两套标准。' },
        keyMetric: { en: 'Monthly domestic <7nm wafer starts independent of Western tools.', zh: '不依赖西方维保的本土 <7nm 月投片规模。' },
      },
    ],
  },
  {
    id: 'us-buyers',
    name: { en: 'US Hyperscalers & Fabless Designers', zh: '美国芯片设计与云厂买方' },
    shortName: { en: 'US Fabless & Clouds', zh: '美国设计与云买家' },
    entities: 'NVIDIA / Apple / AMD / Microsoft / Alphabet / Amazon',
    baseline2026: {
      en: 'Depend on Taiwan fabs for near-100% of flagship GPUs and smartphone SoCs while funding Arizona/Japan diversification.',
      zh: '旗舰 AI 加速器与手机芯片几乎全数依赖台湾地区代工，同时以长约扶持海外厂。',
    },
    bottleneck: {
      en: 'Cannot relocate trillions in market cap overnight; vulnerable to any CoWoS/HBM disruption.',
      zh: '无法在两年内迁走全部生态；对先进封装与 HBM 库存高度敏感。',
    },
    leverage: {
      en: 'Multi-billion-dollar anchor wafer commitments fund overseas fab ramps.',
      zh: '靠百亿美元级锚定采购订单推动非台系先进产线落地。',
    },
    trajectories: [
      {
        worldId: 'W1',
        regimeShift: { en: 'Catastrophic hardware freeze forces compute rationing', zh: '遭遇断链休克，被迫对现存算力集群实行配给与折旧延长' },
        mechanism: {
          en: 'New GPU deliveries drop >70% overnight; cloud operators stretch existing fleet lifetimes to 6+ years.',
          zh: '新卡供应瞬间骤降，云厂被迫把现有服务器服役期拉长并限制新训模型。',
        },
        winnerOrLoser: { en: 'Massive valuation reset for fabless hardware giants.', zh: '高度依赖单点代工的设计巨头面临剧烈估值重估。' },
        keyMetric: { en: 'Inventory buffer weeks of flagship AI GPUs & mobile SoCs.', zh: '旗舰 GPU 与消费电子芯片库存周转天数。' },
      },
      {
        worldId: 'W2',
        regimeShift: { en: 'Executes painful wartime cutover to US/JP emergency lines', zh: '艰难切换至美日紧急拉通的 2nm 与封装产线' },
        mechanism: {
          en: 'Overseas fabs absorb critical defense & priority cloud silicon at 30–40% higher wafer prices.',
          zh: '由预先跑通良率的海外厂承接军用与核心云算力，但单卡成本显著上升。',
        },
        winnerOrLoser: { en: 'Core US tech survives shock; consumer hardware prices jump.', zh: '保住关键算力底座，但消费级硬件大幅涨价。' },
        keyMetric: { en: 'Wartime output ramp speed of Arizona & Kumamoto fabs.', zh: '亚利桑那与熊本厂应急满产切换速度。' },
      },
    ],
  },
];
