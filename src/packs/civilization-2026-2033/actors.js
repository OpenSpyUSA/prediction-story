export const ACTORS = [
  {
    id: 'ai-labs',
    name: {
      en: 'Frontier AI & AI-for-Science Labs',
      zh: '前沿模型与 AI for Science 实验室',
    },
    shortName: {
      en: 'Frontier AI & R&D Labs',
      zh: '前沿 AI 与科研实验室',
    },
    entities: 'Google DeepMind / OpenAI / Anthropic / ByteDance Seed',
    baseline2026: {
      en: 'By late 2026, AlphaEvolve found faster 4×4 complex matrix multiplication algorithms, Aletheia computed classic-group eigenweights, Anchored GDA co-searched proofs, ByteDance Seed released Prover 1.5 / Protenix / GR-RL, and RL controllers ran on fusion devices—yet general wet-lab automation and full-stack cost drops remain unproven (H02).',
      zh: '截至 2026 年末，AlphaEvolve 给出 4×4 复矩阵乘法新精确算法、Aletheia 算出经典群 eigenweights、Anchored GDA 实现算法与证明联合搜索、ByteDance Seed 发布 Prover 1.5 / Protenix / GR-RL，散射光学原语与聚变实机 RL 控制已进入物理平台；但通用湿实验全自动闭环与全流程降本仍未规模化证成（研究工作台 H02）。',
    },
    bottleneck: {
      en: 'Proposing molecules or proofs does not automatically translate into wet-lab reproducibility, synthesis yield, or power-grid delivery.',
      zh: '模型生成候选与数学证明并不自动等于湿实验可复现、合成成本下降或工程可靠交付；推理规模扩大同时撞上高带宽内存与电力交付周期。',
    },
    leverage: {
      en: 'Once a propose–experiment–verify loop closes in materials, bio-manufacturing, or hardware design, algorithmic gains convert directly into physical monopoly.',
      zh: '一旦在材料、蛋白质/细胞工艺与硬件架构设计上形成“提议—实验—验证”闭环，实验室就能把算法红利跨界兑换为生物、能源或轨道工程的实质领先。',
    },
    trajectories: [
      {
        worldId: 'W1',
        regimeShift: {
          en: 'Migrate frontier training and heavy R&D search to off-grid orbital arrays',
          zh: '把核心训练与高算力科研推演迁往离地轨道节点',
        },
        mechanism: {
          en: 'Terrestrial interconnection queues push commercial labs and infra funds toward Starship-launched solar compute clusters, leaving lightweight inference and compliance endpoints on Earth.',
          zh: '地面电网并网排队迫使头部商业实验室与资本基金绑定星舰高频运载，把不受单一大电网限制的模型训练与新材料搜索留在低轨太阳翼集群上，地面只保留轻量推理端与合规接口。',
        },
        winnerOrLoser: {
          en: 'Winners: private labs holding orbital compute priority; Losers: public universities stuck in terrestrial power queues.',
          zh: '胜出：掌握离地算力优先配额的私人实验室；受损：依赖本土公共电网的高校与中小团队。',
        },
        keyMetric: {
          en: 'Whether AI-designed high-temp radiators and orbital scheduling error bounds pass 12-month flight validation in 2028–2029.',
          zh: 'AI 设计的耐高温散热材料与轨道算力调度误差边界能否在 2028–2029 年实机过检。',
        },
      },
      {
        worldId: 'W2',
        regimeShift: {
          en: 'Integrated as taxed public R&D infrastructure under open verification',
          zh: '作为公共研发基础设施纳入算力宪章与开源审计',
        },
        mechanism: {
          en: 'Post-2028 compacts tax concentrated automation rents to fund public compute quotas, opening AI-for-Science verification loops to public hospitals and materials labs.',
          zh: '2028 年后主要经济体建立对高集中自动化资产的征税与公共算力份额，前沿实验室的科研代理向材料、能源和细胞制造开放统一验证接口，科研周期明显压缩。',
        },
        winnerOrLoser: {
          en: 'Winners: cross-disciplinary science & public clinics; Pressured: labs relying on closed proprietary R&D tolls.',
          zh: '胜出：跨学科基础研究与公共医疗体系；承压：依赖封闭独占科研租金的商业实验室。',
        },
        keyMetric: {
          en: 'Cross-lab replication rate of public-quota discoveries and adoption of independent formal proof checkers.',
          zh: '公共算力池中“材料/生物独立复现成功率”与开源验证工具（Lean/形式化核）覆盖率。',
        },
      },
      {
        worldId: 'W3',
        regimeShift: {
          en: 'Split into closed US/China stacks prioritized for sovereign bottlenecks',
          zh: '分化为中美双栈封闭体系，科研算力服从战略优先级',
        },
        mechanism: {
          en: 'With bilateral treaties near ~10% odds and grids tight, lab compute is rationed toward lithography resists, specialty alloys, power electronics, and fusion control.',
          zh: '在无双边限制协议（Metaculus #39149 ~10% 签约率）与电力硬墙下，实验室的算力配额被各国产业与国防优先队列切分，AI for Science 集中攻关光刻、特种材料、电网优化与核聚变控制。',
        },
        winnerOrLoser: {
          en: 'Winners: national labs embedded in sovereign manufacturing; Losers: open international science consortia.',
          zh: '胜出：绑定主权制造链的国家级实验室；受损：跨国开放科学合作网络。',
        },
        keyMetric: {
          en: 'Cycle time from AI material candidate to stable fab yield inside each sovereign stack.',
          zh: '中美各自体系内 AI 辅助材料研发从论文候选到产线良率稳定的周期差。',
        },
      },
      {
        worldId: 'W5',
        regimeShift: {
          en: 'Re-rated from "autonomous scientist" to high-leverage engineering software',
          zh: '估值与资本开支预期从“通用科研替代”回撤为“高能工程工具”',
        },
        mechanism: {
          en: 'When M1 fails to deliver 10× cross-industry cost drops by 2028, enterprise buyers reject 10-year compute markups, forcing labs to slash pretraining capex.',
          zh: '当 M1（自主科研闭环）未能在 2028 年前兑现跨行业全流程降本，企业客户拒绝按指数级溢价续签十年期算力长约，实验室被迫削减激进预训练规模、转向低功耗专用代理。',
        },
        winnerOrLoser: {
          en: 'Winners: cash-positive vertical agents & open-weights teams; Cleared out: leveraged pure-scale capex narratives.',
          zh: '胜出：现金流稳健、聚焦垂直工作流与开源生态的团队；出清：高杠杆纯算力扩张叙事。',
        },
        keyMetric: {
          en: 'Whether falling unit inference costs convert into net external customer cashflow rather than circular cloud-lab investments.',
          zh: '头部实验室单位推理成本下降是否转化为客户净现金流，而非单纯内部资本开支循环。',
        },
      },
    ],
  },
  {
    id: 'compute-fab',
    name: {
      en: 'Silicon Fabs & Terrestrial Power Grids',
      zh: '先进制造、芯片与地面电网底座',
    },
    shortName: {
      en: 'Fabs, Chips & Grids',
      zh: '制造、晶圆与地面电网',
    },
    entities: 'ASML / TSMC / NVIDIA / HV Transformer & Substation Chains',
    baseline2026: {
      en: 'ASML EUV/High-NA and TSMC advanced logic/packaging form the physical bottleneck for compute silicon, while Workbench H01 shows hyperscale deployments increasingly stalling on grid interconnection, HV transformers, and cooling water.',
      zh: 'ASML EUV/High-NA 与跨国光学网络及 TSMC 先进逻辑/封装构成全球算力的物理入口（工作台 09）；与此同时，研究工作台 H01 追踪显示大型算力项目的核心延期约束正从纯粹的芯片供应向并网排期、高压变压器交期与冷却水/热负荷转移。',
    },
    bottleneck: {
      en: 'Grain-oriented electrical steel, 500kV transformers, and substation buildouts enforce rigid 24–40 month physical lead times.',
      zh: '大型主变压器、取向硅钢、高压套管与电网改造拥有 24–40 个月的刚性物理建设周期；地面数据中心每新增百兆瓦负载都要直面冷却水、局部高温与居民电价反弹。',
    },
    leverage: {
      en: 'Whoever controls energized megawatts, lithography spares, and advanced packaging holds pricing power regardless of which model wins.',
      zh: '谁掌握实际可并网电力、先进制程配额与可维修的备件库存，谁就在算法狂飙或资本退潮时都握有不可绕过的物理定价权。',
    },
    trajectories: [
      {
        worldId: 'W1',
        regimeShift: {
          en: 'Fabs scale rad-hard packaging as extreme thermal loads move off-Earth',
          zh: '地面先进制程继续扩张，但超高耗能集群负载分流至近地轨道',
        },
        mechanism: {
          en: 'TSMC and ASML remain indispensable on Earth, while terrestrial utilities deny cheap baseload to training campuses, pushing multi-hundred-MW training into orbit.',
          zh: 'TSMC 与 ASML 仍是不可替代的上游芯片制造底座；地面电网则拒绝对纯训练园区提供廉价基荷，将高密度推理与工业用电留在地面，把百兆瓦级热耗负载推向轨道辐射散热集群。',
        },
        winnerOrLoser: {
          en: 'Winners: space-rated packaging & high-temp power electronics; Losers: speculative rural mega-campus developers.',
          zh: '胜出：抗辐射/耐高温芯片封装与宇航级电源企业；受损：激进押注偏远荒漠地面超大型园区的开发商。',
        },
        keyMetric: {
          en: 'Yield of radiation-tolerant advanced packages and US/EU grid queue wait times.',
          zh: '宇航级耐辐射先进制程封装良率与地面新增数据中心并网核准时长。',
        },
      },
      {
        worldId: 'W3',
        regimeShift: {
          en: 'Dual power + lithography choke points become the ultimate strategic currency',
          zh: '“电力与制程双瓶颈”成为全球最高战略硬通货',
        },
        mechanism: {
          en: 'Booming AI R&D demand collides with >64% grid-wall odds and >76% decoupling: HV transformers, EUV spares, and wafer slots are rationed zero-sum during peak summer loads.',
          zh: 'AI 科研需求爆发碰上 64%+ 概率级别的电网硬墙与 76%+ 硬脱钩：每一台 EUV 光刻机配件、先进封装产能与 500kV 主变压器都成为排他性配给资源，热浪季出现算力园区与城市供电的硬性切负荷博弈。',
        },
        winnerOrLoser: {
          en: 'Winners: continental economies with domestic UHV grids & full toolchains; Losers: energy-importing software hubs.',
          zh: '胜出：拥有自主特高压、核电/储能基荷与完整本土装备链的经济体；受损：缺电、缺制造节点的纯软件国家。',
        },
        keyMetric: {
          en: 'Share of H01-tracked compute delays caused by power/grid vs. silicon.',
          zh: '中美欧大型数据中心因电网/变压器延期占比（工作台 H01 核心判定口径）。',
        },
      },
      {
        worldId: 'W5',
        regimeShift: {
          en: 'Canceled compute leases release pre-ordered transformers back to public grids',
          zh: '算力基建订单集中违约，已订购变压器与园区电力反哺传统电网升级',
        },
        mechanism: {
          en: 'Idle substations built for 400MW AI parks liquidate equipment at a discount, relieving multi-year hardware backlogs for manufacturing and municipal utilities.',
          zh: '由于通用自主科研闭环推迟，原先为超级集群预留的数百兆瓦在建变电站与土地出现冗余；设备供应链从过度透支转向折价出清，客观上缓解了传统制造业与老旧电网的改造排队。',
        },
        winnerOrLoser: {
          en: 'Winners: municipal utilities & heavy industry; Losers: single-tenant hyperscale contractors.',
          zh: '胜出：公用事业电网与工业制造业；受损：单一押注超大规模算力基建的专用承包商与存储扩产尾端。',
        },
        keyMetric: {
          en: 'Cancellation rate of announced AI data centers and secondary-market HV transformer discounts.',
          zh: '大型算力项目在建转取消率，以及主变压器二级市场转售折价率。',
        },
      },
      {
        worldId: 'W6',
        regimeShift: {
          en: 'Standardize hardware roots of trust and deterministic offline industrial controllers',
          zh: '围绕“可验证、低能耗、长寿命”形成模块化工业制造标准',
        },
        mechanism: {
          en: 'Dutch, Taiwanese, Japanese, and German industrial chains command high margins by certifying air-gapped, human-auditable controllers for grids and hospitals.',
          zh: '在慢节奏但高互疑的格局下，荷兰、台湾、日本与德国制造网络通过强化硬件级可信根、离线可控工业系统与低能耗专用芯片，巩固其在高端仪器与医疗制造上的高毛利不可替代性。',
        },
        winnerOrLoser: {
          en: 'Winners: metrology, medical instrumentation, and verifiable industrial silicon.',
          zh: '胜出：高精密仪器、计量设备与可审计工业控制器供应链；受损：低可信度通用消费级硬件。',
        },
        keyMetric: {
          en: 'Share of critical utility/hospital RFPs mandating offline auditable operation.',
          zh: '关键工业与医疗设备中“离线可独立运行与形式化审计”认证的采购占比。',
        },
      },
    ],
  },
  {
    id: 'space-infra',
    name: {
      en: 'Space Launch & Orbital Infrastructure',
      zh: '太空运载与离地基础设施',
    },
    shortName: {
      en: 'SpaceX & Orbital Power',
      zh: '太空运载与轨道能源',
    },
    entities: 'SpaceX (Starship / Starlink) / Orbital Solar & Radiative Cooling Systems',
    baseline2026: {
      en: 'Workbench 03 physics check: at 1,361 W/m² solar irradiance and 30% efficiency, 1 MW requires ~2,450 m² solar array (pre-degradation/storage); rejecting 1 MW via 400 K radiators (ε=0.9) requires ~766 m² effective area (~2,420 m² at 300 K).',
      zh: 'SpaceX 已完成资本与业务结构整合（工作台 03），正在把运载从单次任务推向可复用基础设施；同时研究工作台给出不可绕过的物理定量：近地太阳常数 1361 W/m²、按 30% 效率算 1 MW 电力需 ~2450 m² 有效电池翼（不含储能与衰减）；400 K 表面排 1 MW 热需 ~766 m² 有效深空辐射面积（300 K 则需 ~2420 m²）。',
    },
    bottleneck: {
      en: 'Rapid full-reuse cadence, atomic-oxygen/micrometeoroid degradation of thin arrays, two-phase thermal loops, and orbital robotic servicing.',
      zh: '全系统快速复用频次、微流星与原子氧/辐射对大面积薄膜翼的长期衰减、高温液态金属/两相流体热控回路寿命，以及轨道装配与维修机器人可靠性。',
    },
    leverage: {
      en: 'If launch cost/kg and orbital thermal loops cross breakeven, LEO shifts from telecom relay to sovereign-exempt compute and power.',
      zh: '一旦全复用单公斤入轨成本与在轨热控闭环跨过盈亏平衡线，近地轨道就不再只是通信转发器，而成为脱离地面电网与单一国别司法管的算力/能源飞地。',
    },
    trajectories: [
      {
        worldId: 'W1',
        regimeShift: {
          en: 'Close the full launch → solar wing → radiator → optical-mesh orbital compute loop',
          zh: '跑通“运载—太阳翼—辐射散热—激光组网”完整轨道算力编队',
        },
        mechanism: {
          en: 'High-cadence reusable Starships deploy 100MW-class dawn–dusk sun-synchronous arrays, bypassing terrestrial grid waits and municipal permitting.',
          zh: '高频全复用星舰在 2028–2030 年间把百兆瓦级模块化电源与散热桁架送入晨昏太阳同步轨道，利用持续日照避开地面储能与电网排队，成为全球高耗能训练与跨境数据托管的离岸枢纽。',
        },
        winnerOrLoser: {
          en: 'Winners: operators controlling rapid reuse & orbital slots; Pressured: high-tax national regulators.',
          zh: '胜出：掌握高频复用运载与轨道频率/轨道位资源的航天寡头；受损：地面高税负属地监管机构。',
        },
        keyMetric: {
          en: 'Days between Starship booster reflights and 12-month orbital radiator degradation rate.',
          zh: '星舰连续无大修复用间隔天数，以及在轨兆瓦级散热器 12 个月衰减率。',
        },
      },
      {
        worldId: 'W3',
        regimeShift: {
          en: 'Remain strategic telecom, ISR, and science logistics rather than GW-scale AI clouds',
          zh: '未能替代地面大算力，退回高价值遥感、军事通信与科学补给网络',
        },
        mechanism: {
          en: 'Thermal-area mass penalties keep bulk AI training on terrestrial grids; space assets focus on hardened defense links, Earth observation, and lunar logistics.',
          zh: '受限于轨道散热面积与地面热控硬件交付周期，轨道计算未能大规模分流地面吉瓦级训练，SpaceX 与各国航天体系重心留在战略通信、高分遥感与地外科学前哨（如月球南极基建）。',
        },
        winnerOrLoser: {
          en: 'Winners: resilient orbital comms & observation; Losers: pure orbital data-center equity stories.',
          zh: '胜出：高可靠性通信与对地观测网络；受损：商业轨道数据中心融资叙事。',
        },
        keyMetric: {
          en: 'Whether commercial orbital compute power exceeds a 50 MW operational threshold.',
          zh: '商业轨道计算集群总有效功耗（MW）是否突破 50 MW 实质阈值。',
        },
      },
      {
        worldId: 'W5',
        regimeShift: {
          en: 'Orbital compute orders dry up in capex winter; fallback to Starlink & sovereign launches',
          zh: '资本寒冬下纯算力发射订单萎缩，回归低成本通信与政府科学载荷',
        },
        mechanism: {
          en: 'Without runaway AI training demand, commercial space-datacenter contracts vanish; launch providers rely on broadband cashflow and state contracts.',
          zh: '若地面 AI 算力投资整体退潮，面向“太空 AI 机房”的商业发射需求大幅回落，运载商依靠宽带卫星现金流与国家深空任务维持复用节奏，扩容斜率显著放缓。',
        },
        winnerOrLoser: {
          en: 'Winners: cashflow-positive launch incumbents; Cleared out: speculative orbital factory startups.',
          zh: '胜出：具备稳定现金流业务（星链/政府合同）的航天体；受损：单一押注轨道制造的初创企业。',
        },
        keyMetric: {
          en: 'Annual commercial non-telecom high-power orbital payload tonnage.',
          zh: '商业非通信类高功耗轨道载荷年度发射吨位变化。',
        },
      },
    ],
  },
  {
    id: 'capital-credit',
    name: {
      en: 'Infrastructure Capital & Project Credit',
      zh: '基础设施资本、产权与金融信用',
    },
    shortName: {
      en: 'Infra Capital & Credit',
      zh: '基础设施资本与信用',
    },
    entities: 'Blackstone & QTS / JPMorganChase / Sovereign & Public Funds',
    baseline2026: {
      en: 'Workbench 02 maps how Blackstone/QTS and JPMorgan-led syndicates securitize unbuilt compute campuses via 10–15 yr take-or-pay leases, splitting model IP, real estate, and power equity across distinct balance sheets.',
      zh: '工作台 02 清晰拆解了当前资本机制：Blackstone 及其数据中心平台 QTS、JPMorganChase 组织的银团/项目融资，正通过 10–15 年期长期租约把未建成的算力集群证券化为可抵押信用；同时模型所有权、数据中心产权与土地电力权益可由完全不同的主体持有。',
    },
    bottleneck: {
      en: 'Capital commitments and refinancing do not conjure transformers or megawatts—and 3-year silicon depreciation clashes with 30-year grid debt.',
      zh: '资本承诺（Commitments）与再融资不能自动变出新增供电与设备产能；若算力租赁客户的长期单位收益无法覆盖资产折旧与融资利率，期限错配会迅速反噬债权层。',
    },
    leverage: {
      en: 'Capital structures decide whether tech breakthroughs accrue as citizen dividends (W2), offshore/longevity enclosures (W1/W4), or credit write-downs (W5).',
      zh: '资本结构决定了技术突破红利是沉淀为全民共享的公共资产分红（W2），集中为离岸/私募特权（W1/W4），还是演变成系统性债务出清（W5）。',
    },
    trajectories: [
      {
        worldId: 'W1',
        regimeShift: {
          en: 'Securitize orbital compute concessions and offshore energy hubs',
          zh: '基础设施资本大举转向轨道资产证券化与离岸算力信托',
        },
        mechanism: {
          en: 'To escape domestic grid bottlenecks and carbon/compute levies, infra funds shift project finance toward reusable LEO nodes and low-tax cross-border hubs.',
          zh: '随着地面电站并网风险与碳/电价税负上升，大型私募基金将部分长期算力投资转向可复用太空节点、离岸海缆与低税负能源枢纽，通过离岸合同规避单一国家事后征税。',
        },
        winnerOrLoser: {
          en: 'Winners: cross-jurisdictional private infra capital; Losers: municipal tax bases.',
          zh: '胜出：能跨司法管辖区配置能源与航天股权的头部私人资本；受损：地方财政与本地公共基金。',
        },
        keyMetric: {
          en: 'Share of global infra fund commitments allocated to off-grid/orbital compute.',
          zh: '跨国基建基金投向离地/跨境独立能源算力资产的比例。',
        },
      },
      {
        worldId: 'W2',
        regimeShift: {
          en: 'Public equity dividends & compute taxes cap private excess returns',
          zh: '公共主权基金与自动化资产税重塑产权边界，私人资本接受收益分享上限',
        },
        mechanism: {
          en: 'Electoral pressure forces states to tax concentrated automation rents into citizen funds; private credit pivots to state-backed grid and clinical capacity.',
          zh: '在选票压力与高失业替代冲击下，主要经济体通过立法对集中式算力与自动化企业征收资本/利润税并注入公民分红池，私人信贷转向有政府保底回报率的公共电力与医疗产线建设。',
        },
        winnerOrLoser: {
          en: 'Winners: dividend-holding citizens & pension pools; Pressured: levered private tech equity.',
          zh: '胜出：持有广泛公民分红权的普通居民与公共养老基金；承压：高杠杆私人股权与免税科技巨头。',
        },
        keyMetric: {
          en: 'Net fiscal share of public sovereign funds in national compute & grid equity.',
          zh: '主要经济体公共主权基金在算力/能源核心资产中的净分红占比与财政兑现率。',
        },
      },
      {
        worldId: 'W4',
        regimeShift: {
          en: 'Longevity trusts lock up GMP cell-factory capacity ahead of public payers',
          zh: '私人长寿基金与高端医疗资产取代纯软件股权成为新核心配置',
        },
        mechanism: {
          en: 'Private wealth pools pre-buy 40–60% of sterile bioreactor capacity via capex-backed priority slots, converting biological scarcity into recurring membership yield.',
          zh: '当再生医学突破且公共医疗资金未能兜底时，长期资本大举包圆无菌细胞制备产能与临床管线优先权，形成“算力+能源+生物制备工厂”的复合高净值现金流。',
        },
        winnerOrLoser: {
          en: 'Winners: early owners of sterile CDMO plants; Losers: wage/dividend-only patients.',
          zh: '胜出：早期锁定无菌生物制造设施股权的私募资本；受损：中低收入无资本家庭。',
        },
        keyMetric: {
          en: 'Fraction of top GMP cell-therapy capacity pre-committed to private longevity memberships.',
          zh: '全球顶级医疗/细胞制备 CDMO 产能被商业长寿会员预购锁定的比例。',
        },
      },
      {
        worldId: 'W5',
        regimeShift: {
          en: 'Take-or-pay AI lease defaults trigger multi-billion-dollar credit repricing',
          zh: '“照付不议”长期租约触发集中违约与数十亿美元级信贷重估',
        },
        mechanism: {
          en: 'Data-center project debt underwritten on 2026 AGI assumptions hits tenant insolvency and lease haircuts, forcing distressed sales of power shells and transformers.',
          zh: '2025–2027 年按“AGI 即将到来”定价的算力项目债与数据中心 REITs 在 2028–2029 年面临续约率断崖与客户破产重整，迫使银行与私募对空置园区、过时加速器进行大规模减记清算。',
        },
        winnerOrLoser: {
          en: 'Winners: cash-rich distressed buyers & utilities; Losers: levered AI data-center lenders.',
          zh: '胜出：持有现金、低杠杆传统电网与困境资产收购基金；受损：高倍杠杆扩建的数据中心债主。',
        },
        keyMetric: {
          en: 'Credit spreads on hyperscale data-center project bonds and lease vacancy rates.',
          zh: '北美与欧洲超大规模数据中心项目债二级市场信用利差与空置/退租率。',
        },
      },
    ],
  },
  {
    id: 'geopolitics',
    name: {
      en: 'Great-Power Rivalry & Sovereignty',
      zh: '大国科技博弈与制度主权',
    },
    shortName: {
      en: 'Geopolitics & Governance',
      zh: '大国科技博弈与治理',
    },
    entities: 'US / China / EU / UK·DE·FR·JP·NL·TW·KR Nodes',
    baseline2026: {
      en: 'Workbench 01 & Metaculus #39149 (~10% treaty odds) show US and China locked in parallel competition; UK leads AI discovery tools, Germany precision engineering, France nuclear, Japan regen medicine, while NL/TW/KR anchor lithography, fabs, and memory.',
      zh: '研究工作台 01 指出：美中作为跨领域主轴几乎不具备达成可核查 AGI 限制协议的现实条件（Metaculus #39149 ~10%）；英国聚焦 AI 发现方法、德国精密工程、法国核能大科学、日本再生医学、荷台韩掌控光刻/先进制程/存储节点。',
    },
    bottleneck: {
      en: 'Domestic voters simultaneously demand cheap energy, generous healthcare dividends, local grid veto power, and sovereign control over critical tech.',
      zh: '国家内部同样分裂：选举周期下的生活补贴/医疗承诺、地方供电与土地审批权限、以及对关键工业和数据的独立主权要求往往互相打架。',
    },
    leverage: {
      en: 'Export controls, nuclear/grid permitting, public procurement rules, and clinical approvals determine which worlds actually scale.',
      zh: '关税、出口管制、公共采购、核电审批与临床监管标准，决定了同一项技术在世界不同角落能否落地以及落入谁的掌控。',
    },
    trajectories: [
      {
        worldId: 'W2',
        regimeShift: {
          en: 'Domestic politics pivots from wage policy to intergenerational dividend battles',
          zh: '国内通过“公共算力与医疗宪章”缓和分配危机，代际政治替代党派旧叙事',
        },
        mechanism: {
          en: 'States stabilize post-automation livelihoods via public dividends and regen coverage, immediately triggering an older-voter majority locking R&D budgets into repeated organ refreshes.',
          zh: '2028 年后美欧及东亚主要经济体把“保住居民基础生活与健康寿命”设为最高政治承诺，却随即面对老龄化叠加寿命延长带来的投票权固化与财政预算挤压。',
        },
        winnerOrLoser: {
          en: 'Winners: asset-backed welfare states; Pressured: export-dependent developing economies.',
          zh: '胜出：已建立高公共资产底座与稳定电网的福利体制；承压：税基薄弱、依赖外包收入的发展中国家。',
        },
        keyMetric: {
          en: 'Share of voters aged 65+ in public R&D and healthcare budget referenda.',
          zh: '65 岁以上选民在公共研发/医疗预算表决中的占比与跨代际税负争议。',
        },
      },
      {
        worldId: 'W3',
        regimeShift: {
          en: 'US and China race zero-sum across power grids, minerals, and closed AI stacks',
          zh: '美中围绕电力、关键矿物与自主科学产线进入全天候零和竞速',
        },
        mechanism: {
          en: 'With no verification treaty, China leverages UHV grids & industrial scale while the US leverages frontier models & allied fabs; swing nodes (NL/TW/KR/Gulf) bargain continuously.',
          zh: '由于没有国际核查条约，两国均将 AI 科研代理视为核心安全能力；中国依托完整制造链、特高压与集中储能抢跑工业闭环，美国依托前沿模型、资本市场与盟友芯片网维持优势，第三国在两套标准间被迫选边或对冲。',
        },
        winnerOrLoser: {
          en: 'Winners: continental economies with energy + manufacturing self-reliance.',
          zh: '胜出：拥有能源自给与完整制造闭环的大陆型经济体；受损：高度依赖单边供应链的中间国家。',
        },
        keyMetric: {
          en: 'Workbench H03: non-single-source procurement switches within 180 days of new export rules.',
          zh: '工作台 H03 触发指标：出口管制实施 180 天内独立采购主体的实质替代认证数量。',
        },
      },
      {
        worldId: 'W6',
        regimeShift: {
          en: 'DE/JP/NL/EU build a high-trust, offline-auditable industrial & clinical moat',
          zh: '德、日、荷、欧等节点联手构建“高可信、离线可审计”主权制度护城河',
        },
        mechanism: {
          en: 'Instead of matching raw hyperscale GW, middle powers legislate mandatory offline verification and human kill-switches, selling trusted reliability to global insurers.',
          zh: '不参与盲目比拼绝对算力总量，转而立法强制关键公共服务、医院与精密工厂使用人类可逐行复核、断网可运行的独立工具链，在充满合成噪声的世界里出售“可验证可靠性”。',
        },
        winnerOrLoser: {
          en: 'Winners: precision engineering & transparent regulatory blocs; Losers: opaque speed-only models.',
          zh: '胜出：精密工程传统深厚、医疗与法治透明度高的中等强国联盟；受损：只靠黑箱速度驱动的平台。',
        },
        keyMetric: {
          en: 'Share of EU/JP critical public contracts mandating offline independent verification.',
          zh: '欧盟/日本公共采购中强制“独立离线复核与可解释性证明”的合同金额占比。',
        },
      },
      {
        worldId: 'W0',
        regimeShift: {
          en: 'No 2026 overnight singularity; traditional institutions retain the 2027–2030 steering wheel',
          zh: '未发生“一夜之间由单一实体夺取全球治理权”的 2026 奇点',
        },
        mechanism: {
          en: 'Zero labs declare AGI before 2027, leaving parliaments, utilities, and regulators to fight out the real physical and fiscal bottlenecks over 2027–2033.',
          zh: '2026 年底前没有任何私企或国家宣布实现通用 AGI，各国传统议会、央行、电力部门与外交体系继续按现实节奏博弈，留出了 2027–2030 年间真实政策调整的时间窗口。',
        },
        winnerOrLoser: {
          en: 'Preserved room for incremental democratic and engineering course-correction.',
          zh: '现实世界本身保住了渐进纠错与多重演化的可能性。',
        },
        keyMetric: {
          en: 'Polymarket M0 resolving NO on 2026-12-31.',
          zh: 'Polymarket M0 合约于 2026-12-31 结算为 NO。',
        },
      },
    ],
  },
  {
    id: 'bio-regen',
    name: {
      en: 'Regenerative Medicine & Clinical Payers',
      zh: '生命再生与临床医疗支付体系',
    },
    shortName: {
      en: 'Regenerative Medicine',
      zh: '生命再生与临床医疗',
    },
    entities: 'Stem-Cell Islets / Engineered Myocardium / Xenografts / Public & Private Payers',
    baseline2026: {
      en: 'Workbench 06 exact denominators: 10/12 full-dose islet patients insulin-independent at 1 yr (on immunosuppression); primate myocardium functional recovery; pig kidney failed at day 271. Scaling requires immune evasion plus GMP batch consistency.',
      zh: '研究工作台 06 记录当前严格分母：国际干细胞来源胰岛 12 名全剂量受试者中 10 名一年脱离外源胰岛素（但仍需免疫抑制）；日本条件限期许可不等于长期疗效确认；德国工程心肌有猕猴功能证据与人体组织学；猪肾移植 271 天后失功。离普及还差“免终身排异”与“无菌批次产能”两道坎。',
    },
    bottleneck: {
      en: 'Cell maturation biology, aged host microenvironments, and multi-year safety follow-ups cannot be compressed at software speed.',
      zh: 'AI 可以加速分子与支架设计，但细胞培养成熟周期、受损老年基质微环境与长期安全性随访无法被算法直接跳过；生物反应器产能扩张远慢于代码复制。',
    },
    leverage: {
      en: 'Durable organ/cell replacement immediately alters retirement timing, wealth inheritance, and public healthcare solvency.',
      zh: '一旦特定器官/细胞功能替换规模化成立，它将直接改变退休年龄、家族财富与权力交接时间表，以及全民医保的收支结构。',
    },
    trajectories: [
      {
        worldId: 'W2',
        regimeShift: {
          en: 'Universal coverage collides with finite GMP lines in an aging electorate',
          zh: '再生治疗纳入公共医保与分红医疗池，引爆“健康寿命分配冲突”',
        },
        mechanism: {
          en: 'Once covered by public budgets, older voting majorities prioritize second/third organ refreshes over pediatric queues and basic science.',
          zh: '低免疫原性细胞制备与组织工程在 2029–2030 年跑通后，公共医疗把功能修复列为普惠权利；但细胞工厂产能有限，高龄群体的二次/三次器官刷新与儿科及基础科研争夺同一套无菌产线。',
        },
        winnerOrLoser: {
          en: 'Winners: older chronic-disease cohorts; Pressured: pediatric cohorts & youth R&D.',
          zh: '胜出：中老年慢性退行性疾病患者；承压：年轻一代的研发配额与儿科罕见病队列。',
        },
        keyMetric: {
          en: 'Share of public cell-factory slots allocated to repeat degenerative refreshes.',
          zh: '公共医疗体系内“多轮退行性再生治疗”占全部细胞制备产能的比例。',
        },
      },
      {
        worldId: 'W4',
        regimeShift: {
          en: 'Private longevity clinics capture scarce GMP supply, freezing wealth handover',
          zh: '“生物跑赢公共契约”——长寿医疗率先商品化并固化财富与代际交接',
        },
        mechanism: {
          en: 'Without public compacts, affluent asset-holders buy out early cell-therapy slots, extending healthy tenure and delaying corporate and political succession.',
          zh: '技术破壁发生在一个公共财政吃紧、私人资本主导产能的世界里：高净值人群与年长掌权者通过私人信托提前买断早期临床级细胞与器官配额，同步推迟资产继承与企业/学术领导层交班。',
        },
        winnerOrLoser: {
          en: 'Winners: incumbent capital holders; Losers: uninsured patients & younger successors.',
          zh: '胜出：拥有私人医疗信托与长寿资产的高龄掌权者；受损：依赖普通医保等待名单的普通患者与青年接班人。',
        },
        keyMetric: {
          en: 'Spread between private longevity clinic ticket price and public reimbursement coverage.',
          zh: '商业长寿诊所自费细胞治疗客单价与公共医保报销目录覆盖率之间的剪刀差。',
        },
      },
      {
        worldId: 'W6',
        regimeShift: {
          en: 'Strict multi-year evidence gates protect safety while slowing acute rollouts',
          zh: '严苛临床证据壁垒守住安全底线，但放行速度慢于突发临床需求',
        },
        mechanism: {
          en: 'Fear of irreversible fibrosis and opaque AI-designed peptides keeps multi-year human follow-up mandatory, trading speed for verified long-term safety.',
          zh: '由于警惕未验证 AI 生物设计的不可逆长期风险（如纤维化或免疫风暴），临床监管坚持长期随访与人类可解释机制证明，新疗法稳健但缓慢推进，面对紧急公共卫生危机时承受巨大伦理压力。',
        },
        winnerOrLoser: {
          en: 'Winners: long-term patient safety & trust; Pressured: terminal acute-care patients.',
          zh: '胜出：长期随访安全记录与高可靠性临床体系；受损：等不及多年三期随访的重症晚期患者。',
        },
        keyMetric: {
          en: 'Median mandatory human follow-up years required for AI-designed biologics.',
          zh: '监管机构对 AI 设计生物制剂要求强制真实动物/人体长期随访年限的中位数。',
        },
      },
    ],
  },
];
