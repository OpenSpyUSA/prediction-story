export const EVIDENCE_SENSORS = [
  {
    id: 'E01',
    code: 'E01',
    window: '2027 Q1–Q4',
    category: { en: 'Grid & Compute Infra', zh: '电力与算力基建' },
    title: {
      en: 'Hyperscale data centers delayed primarily by grid interconnection & transformers',
      zh: '北美/欧洲超大型算力项目因并网与变压器交期大规模延期',
    },
    criterion: {
      en: 'Across major tracked US/EU 500MW+ compute campuses, ≥60% disclose delays attributed primarily to grid interconnection, substations, or HV transformers rather than chips.',
      zh: '北美与欧洲公开追踪的百兆瓦级大型算力园区中，≥60% 披露延期主要归因于并网排期、变电站或高压变压器交期，而非芯片供货。',
    },
    workbenchRef: {
      en: 'LBNL Queued Up & PJM/ERCOT Filings',
      zh: 'LBNL 并网报告与 PJM/ERCOT 队列数据',
    },
    impacts: [
      { marketId: 'M2_POWER_WALL', lrConfirm: 2.8, lrFalsify: 0.42 },
      { marketId: 'M4_ORBITAL_REUSE', lrConfirm: 1.35, lrFalsify: 0.85 },
    ],
  },
  {
    id: 'E02',
    code: 'E02',
    window: '2027–2028',
    category: { en: 'AI for Science Loop', zh: 'AI for Science 闭环' },
    title: {
      en: 'AI-discovered materials/molecules pass independent replication & cost drop',
      zh: 'AI 材料或分子发现项目完成跨实验室独立复现并降本',
    },
    criterion: {
      en: 'At least 3 major AI-discovered material or molecule candidates achieve independent cross-lab physical replication AND real end-to-end synthesis cost reduction vs. baseline.',
      zh: '至少 3 个头部 AI 材料或分子发现项目由非原团队独立湿实验复现成功，且证明全流程合成/制造总成本较传统基线实质下降。',
    },
    workbenchRef: {
      en: 'Epoch AI & Wet-Lab Replication Audits',
      zh: 'Epoch AI 与跨实验室独立复现基准',
    },
    impacts: [
      { marketId: 'M1_AGI_DISCOVERY', lrConfirm: 3.1, lrFalsify: 0.45 },
      { marketId: 'M5_BIO_REGEN', lrConfirm: 1.45, lrFalsify: 0.78 },
    ],
  },
  {
    id: 'E03',
    code: 'E03',
    window: '2027 Q2–2028',
    category: { en: 'Autonomous R&D Verification', zh: '自主科研软件验证' },
    title: {
      en: 'Formal proof & automated wet-lab agents sustain multi-week autonomous R&D',
      zh: '形式化证明与自动化湿实验代理实现零人工干预跨周科研产出',
    },
    criterion: {
      en: 'An AI agent independently proposes, iterates, and validates a major mathematical theorem or device process confirmed by Lean/third-party wet-lab tools.',
      zh: '出现经独立核验（如 Lean 形式化或第三方湿实验平台）认可的、由 AI 代理自主提出并完成迭代的重大数学定理或新器件工艺。',
    },
    workbenchRef: {
      en: 'Lean 4 Formal Verification & Lab Telemetry',
      zh: 'Lean 4 形式化证明与实机控制核验',
    },
    impacts: [{ marketId: 'M1_AGI_DISCOVERY', lrConfirm: 3.4, lrFalsify: 0.48 }],
  },
  {
    id: 'E04',
    code: 'E04',
    window: '2027–2028',
    category: { en: 'US–China Decoupling', zh: '中美供应链脱钩' },
    title: {
      en: 'Major buyers shift procurement within 180 days of new export controls',
      zh: '新一轮算力/特种材料出口管制后 180 天内多国采购切换',
    },
    criterion: {
      en: 'Within 180 days of new export controls, ≥2 major cross-border buyers disclose binding alternative qualification or non-single-source chains.',
      zh: '新一轮出口管制落地 180 天内，≥2 个跨国大型采购方披露转向独立替代加工链或非单一来源认证，且无美中双边缓和条约迹象。',
    },
    workbenchRef: {
      en: 'US BIS Rulings & IEA Critical Minerals',
      zh: 'BIS 出口管制与 IEA 关键矿物追踪',
    },
    impacts: [
      { marketId: 'M3_US_CN_SPLIT', lrConfirm: 2.9, lrFalsify: 0.36 },
      { marketId: 'M2_POWER_WALL', lrConfirm: 1.35, lrFalsify: 0.8 },
    ],
  },
  {
    id: 'E05',
    code: 'E05',
    window: '2027 Q1–2028',
    category: { en: 'Space Launch & Orbital Nodes', zh: '太空运载与离地节点' },
    title: {
      en: 'Starship proves rapid full reuse (<30d turnaround) & in-orbit propellant transfer',
      zh: '星舰连续快速全复用并完成在轨低温推进剂加注验证',
    },
    criterion: {
      en: 'Same booster and ship fly again within 30 days without major overhaul alongside a verified 100-ton-scale orbital cryogenic propellant transfer (#41142).',
      zh: '同一助推器与飞船在 30 天内实现无大修快速复飞，同时完成百吨级在轨推进剂转移测试（对应 Metaculus #41142 实证延伸）。',
    },
    workbenchRef: {
      en: 'FAA / SpaceX Flight Cadence & Metaculus #41142',
      zh: 'FAA 发射记录与 Metaculus #41142',
    },
    impacts: [{ marketId: 'M4_ORBITAL_REUSE', lrConfirm: 3.6, lrFalsify: 0.35 }],
  },
  {
    id: 'E06',
    code: 'E06',
    window: '2027–2028',
    category: { en: 'Orbital Thermal & Compute PPA', zh: '轨道热控与商业融资' },
    title: {
      en: '12-month 400K orbital radiator telemetry & 100MW-class orbital compute PPA',
      zh: '出现百兆瓦级在轨太阳翼散热实测数据与商业算力购电长约',
    },
    criterion: {
      en: 'Public telemetry verifies 400K-class orbital heat rejection over 12 months plus binding commercial financing for 100MW-scale orbital compute arrays.',
      zh: '公开轨道示范载荷验证 400K 级高可靠辐射排热板在轨稳定运行 ≥12 个月，且出现带有明确交付条款的商业轨道计算融资合同。',
    },
    workbenchRef: {
      en: 'Stefan–Boltzmann 400K Radiator & Solar Telemetry',
      zh: '斯特藩-玻尔兹曼 400K 辐射散热与在轨遥测',
    },
    impacts: [{ marketId: 'M4_ORBITAL_REUSE', lrConfirm: 3.2, lrFalsify: 0.42 }],
  },
  {
    id: 'E07',
    code: 'E07',
    window: '2027–2028',
    category: { en: 'Regenerative Medicine', zh: '再生医学临床突破' },
    title: {
      en: 'Immunosuppression-free stem-cell islets or engineered myocardium hit 2-yr follow-up',
      zh: '免终身免疫抑制的干细胞胰岛或工程心肌获多中心 2 年阳性随访',
    },
    criterion: {
      en: 'Hypoimmune-edited cells or engineered myocardium achieve multi-center 24-month functional durability without chronic systemic immunosuppression.',
      zh: '在 2026 年 12 例胰岛试验基础上，低免疫原性修饰细胞或组织工程移植物在免强免疫抑制条件下取得多中心两年以上稳定功能结局。',
    },
    workbenchRef: {
      en: 'FDA CBER / Vertex VX-880 Clinical Registries',
      zh: 'FDA CBER 与干细胞临床随访登记库',
    },
    impacts: [{ marketId: 'M5_BIO_REGEN', lrConfirm: 3.5, lrFalsify: 0.38 }],
  },
  {
    id: 'E08',
    code: 'E08',
    window: '2027–2028',
    category: { en: 'Clinical Safety Boundary', zh: '生命安全边界' },
    title: {
      en: 'FDA/EMA issues clinical hold on flagship allogeneic/in-vivo pipelines for late toxicity',
      zh: '主流异体细胞或体内编辑疗法出现群体性远期纤维化或停试警报',
    },
    criterion: {
      en: 'Major regulators place clinical holds on leading commercial longevity/regen pipelines due to late stromal fibrosis, immune storms, or oncogenic signals.',
      zh: 'FDA/EMA/NMPA 因远期不可逆基质纤维化、免疫异常或致瘤信号，对头部商业再生医学管线发出临床暂停（Clinical Hold）。',
    },
    workbenchRef: {
      en: 'FDA / EMA Clinical Hold Bulletins',
      zh: 'FDA / EMA 临床安全与暂停通告',
    },
    impacts: [{ marketId: 'M5_BIO_REGEN', lrConfirm: 0.32, lrFalsify: 1.85 }],
  },
  {
    id: 'E09',
    code: 'E09',
    window: '2028 Election Cycle',
    category: { en: 'Public Dividend & Compact', zh: '公共分配与政治契约' },
    title: {
      en: 'G7 economy advances enforceable AI compute tax or citizen equity dividend bill',
      zh: 'G7 主要经济体提出可执行“自动化资本税 / 公民算力分红”法案',
    },
    criterion: {
      en: 'During the 2028 cycle, legislation taxing excess automated compute rents or establishing citizen equity/healthcare dividend pools reaches floor vote or state rollout.',
      zh: '在 2028 大选或议会周期中，针对数据中心超额收益、算力资产征税或建立全民股权/医疗分红池的法案进入实质立法投票或州级实施。',
    },
    workbenchRef: {
      en: '2028 Cycle & Public Asset Equity Tracking',
      zh: '2028 选举周期与公共资产股权制度追踪',
    },
    impacts: [{ marketId: 'M6_PUBLIC_COMPACT', lrConfirm: 3.3, lrFalsify: 0.38 }],
  },
  {
    id: 'E10',
    code: 'E10',
    window: '2027–2028',
    category: { en: 'Credit & Cashflow Audit', zh: '资本信用与现金流检验' },
    title: {
      en: 'Hyperscale data-center project bonds widen >250 bps or take-or-pay leases renegotiate',
      zh: '大型数据中心项目债信用利差大幅走阔或出现“照付不议”长约重谈',
    },
    criterion: {
      en: 'North American/EU AI infra project debt spreads widen >250 bps while ≥2 anchor tenants defer expansion or renegotiate 10-year take-or-pay compute leases.',
      zh: '北美或欧洲超大规模算力基建专项债利差走阔超 250 bps，至少两家头部租户推迟扩张并重谈十年期算力租约。',
    },
    workbenchRef: {
      en: 'S&P / Moody\'s Data-Center CMBS Spreads',
      zh: '标普/穆迪数据中心项目债利差追踪',
    },
    impacts: [
      { marketId: 'M1_AGI_DISCOVERY', lrConfirm: 0.36, lrFalsify: 1.9 },
      { marketId: 'M6_PUBLIC_COMPACT', lrConfirm: 0.72, lrFalsify: 1.15 },
    ],
  },
  {
    id: 'E11',
    code: 'E11',
    window: '2027–2028',
    category: { en: 'Verifiable Institutional Moat', zh: '可审计制度防线' },
    title: {
      en: 'EU/Japan mandate offline human-verifiable fallback for critical grids & hospitals',
      zh: '欧盟/日本强制高风险医疗与电网系统保留“离线可独立复核”权限',
    },
    criterion: {
      en: 'Binding procurement rules bar hospitals, grids, and precision fabs from relying solely on un-auditable cloud models without deterministic offline human override.',
      zh: '官方采购与监管细则正式规定医院、电网与精密制造不得仅依赖不可审计黑箱云模型，必须保留离线可控且可人工接管的独立链路。',
    },
    workbenchRef: {
      en: 'EU AI Office & METI Critical Infra Rules',
      zh: '欧盟 AI 办公室与日本经产省关键设施采购规范',
    },
    impacts: [
      { marketId: 'M6_PUBLIC_COMPACT', lrConfirm: 2.3, lrFalsify: 0.58 },
      { marketId: 'M3_US_CN_SPLIT', lrConfirm: 1.35, lrFalsify: 0.85 },
    ],
  },
  {
    id: 'E12',
    code: 'E12',
    window: '2027–2028',
    category: { en: 'US–China AI Diplomacy', zh: '中美外交与安全谈判' },
    title: {
      en: 'US & China establish verifiable compute/bio-safety inspection protocol',
      zh: '美中重启高层级 AI 算力核查工作组并达成限定安全议定书',
    },
    criterion: {
      en: 'Both governments launch mutual incident reporting and verifiable compute/bio-risk redlines (directly lifting Metaculus #39149 treaty prospects).',
      zh: '两国政府正式建立可交叉核查的高风险生物/算力事故通报与联合安全边界协议（直接抬升 Metaculus #39149 条约前景）。',
    },
    workbenchRef: {
      en: 'Metaculus #39149 · Strategic Stability Accord',
      zh: 'Metaculus #39149 · 战略稳定与生物安全协议',
    },
    impacts: [
      { marketId: 'M3_US_CN_SPLIT', lrConfirm: 0.28, lrFalsify: 1.75 },
      { marketId: 'M6_PUBLIC_COMPACT', lrConfirm: 1.7, lrFalsify: 0.82 },
    ],
  },
];
