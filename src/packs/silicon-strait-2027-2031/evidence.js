export const EVIDENCE_SENSORS = [
  {
    id: 'E01',
    code: 'E01',
    window: '2027–2029',
    category: { en: 'Maritime Risk & Shipping', zh: '海峡航运与战争险费率' },
    title: {
      en: 'Lloyd’s Taiwan Strait war-risk surcharge spikes >300% or live customs quarantine',
      zh: '劳合社台海航运战争险保费暴涨超 300% 或出现实质海上检疫拦截',
    },
    criterion: {
      en: 'Marine war-risk underwriters reclassify Strait transit into Joint War Committee listed waters alongside commercial vessel rerouting.',
      zh: '国际海事承保协会将台海列入高危战争险区域，伴随主流集装箱与晶圆空运大面积绕行。',
    },
    workbenchRef: { en: 'Lloyd’s JWC · AIS Shipping Telemetry', zh: '劳合社战争险 · AIS 航运追踪' },
    impacts: [
      { marketId: 'S1_STRAIT_CRISIS', lrConfirm: 4.2, lrFalsify: 0.45 },
      { marketId: 'S4_TOTAL_EMBARGO', lrConfirm: 2.2, lrFalsify: 0.85 },
    ],
  },
  {
    id: 'E02',
    code: 'E02',
    window: '2027–2028',
    category: { en: 'Chinese Fab Autonomy', zh: '中国本土制程与光刻' },
    title: {
      en: 'Verified commercial >50k WPM domestic sub-7nm logic/HBM output without new EUV',
      zh: '公开第三方拆解证实本土产线在无新增 EUV 下实现稳定规模 <7nm 逻辑/HBM 出货',
    },
    criterion: {
      en: 'Independent semiconductor teardowns confirm mass-market deployment of domestically lithographed <7nm SoCs or HBM3-class stacks.',
      zh: '多家第三方半导体拆解报告确认消费/算力产品大规模搭载本土光刻与先进封装芯片。',
    },
    workbenchRef: { en: 'Metaculus #20466 · Teardown Audits', zh: 'Metaculus #20466 · 独立芯片拆解' },
    impacts: [
      { marketId: 'S2_CN_LITHO', lrConfirm: 3.5, lrFalsify: 0.36 },
      { marketId: 'S4_TOTAL_EMBARGO', lrConfirm: 1.45, lrFalsify: 0.82 },
    ],
  },
  {
    id: 'E03',
    code: 'E03',
    window: '2027 Q1–Q4',
    category: { en: 'Tooling & Maintenance Controls', zh: '光刻维保与 EDA 管制' },
    title: {
      en: 'ASML/Tokyo Electron barred from servicing installed DUV tools across major CN fabs',
      zh: '荷兰与日本正式禁止原厂工程师对中国存量先进 DUV 光刻机提供维保与备件',
    },
    criterion: {
      en: 'Binding Dutch/Japanese export decrees terminate remote diagnostics, spare parts, and on-site servicing for existing DUV fleets.',
      zh: '荷日政府颁布具法律效力指令，彻底切断存量高端光刻机的原厂维保与光学备件供应。',
    },
    workbenchRef: { en: 'Dutch/JP Export Decrees · ASML Filings', zh: '荷日出口禁令 · ASML 公告' },
    impacts: [
      { marketId: 'S4_TOTAL_EMBARGO', lrConfirm: 3.6, lrFalsify: 0.38 },
      { marketId: 'S5_MINERAL_SHOCK', lrConfirm: 1.7, lrFalsify: 0.72 },
    ],
  },
  {
    id: 'E04',
    code: 'E04',
    window: '2027–2028',
    category: { en: 'Crisis Hotlines & Diplomacy', zh: '危机护栏与外交沟通' },
    title: {
      en: 'Regular US–China defense/commerce maritime & supply-chain crisis drills hold',
      zh: '中美恢复常态化海空遇险通报机制并建立供应链危机沟通热线',
    },
    criterion: {
      en: 'Verified bilateral military-to-military maritime rules-of-behavior sessions and commercial carve-out dialogues occur over 4+ quarters.',
      zh: '连续四季维持高层防务海空安全沟通与商业供应链例外清单对话。',
    },
    workbenchRef: { en: 'Bilateral Defense & Commerce Dialogues', zh: '双边防务与经贸磋商纪要' },
    impacts: [
      { marketId: 'S6_DETERRENCE_PACT', lrConfirm: 2.8, lrFalsify: 0.42 },
      { marketId: 'S1_STRAIT_CRISIS', lrConfirm: 0.45, lrFalsify: 1.45 },
    ],
  },
  {
    id: 'E05',
    code: 'E05',
    window: '2027–2028',
    category: { en: 'Critical Minerals (H03)', zh: '关键矿物加工链（H03）' },
    title: {
      en: 'Refined gallium, germanium, or rare-earth export halts cause OEM factory downtime',
      zh: '精炼镓、锗或稀土磁材全面断供导致海外芯片/军工/汽车厂出现实质停线',
    },
    criterion: {
      en: 'Workbench H03 triggers: ≥2 global industrial/chip buyers report production cuts or >50% spot price spikes on refined mineral inputs.',
      zh: '研究工作台 H03 触发：至少两家跨国半导体或制造业龙头公告因关键矿物/特气断供减产。',
    },
    workbenchRef: { en: 'Workbench H03 · IEA Critical Minerals', zh: '工作台 H03 · IEA 关键矿物追踪' },
    impacts: [{ marketId: 'S5_MINERAL_SHOCK', lrConfirm: 3.8, lrFalsify: 0.36 }],
  },
  {
    id: 'E06',
    code: 'E06',
    window: '2027–2028',
    category: { en: 'Alternative Mineral Supply', zh: '非单一来源矿物替代' },
    title: {
      en: 'Non-Chinese refining & recycling projects pass qualification for >35% Western demand',
      zh: '美澳欧日关键矿物精炼与回收产能通过认证，覆盖超 35% 本土高纯原料需求',
    },
    criterion: {
      en: 'Verified commercial deliveries from Australian/Canadian/European/Japanese gallium & rare-earth refining plants replace single-source bottlenecks.',
      zh: '澳洲、北美、欧洲与日本新建高纯加工与回收线向晶圆厂实现稳定商业交货。',
    },
    workbenchRef: { en: 'IEA Refining Capacity · H03', zh: 'IEA 精炼产能数据 · H03' },
    impacts: [{ marketId: 'S5_MINERAL_SHOCK', lrConfirm: 0.35, lrFalsify: 1.45 }],
  },
  {
    id: 'E07',
    code: 'E07',
    window: '2027–2028',
    category: { en: 'Overseas Leading-Edge Fabs', zh: '海外先进制程良率' },
    title: {
      en: 'TSMC Arizona / Kumamoto & allied CoWoS plants hit parity yield on <3nm lines',
      zh: 'TSMC 亚利桑那/熊本厂与海外先进封装厂 <3nm 产线良率追平本土主厂',
    },
    criterion: {
      en: 'Public customer tape-outs & earnings confirm overseas sub-3nm wafer + advanced packaging lines delivering at commercial parity.',
      zh: '核心大客户财报与流片记录确认海外 <3nm 与先进封装具备大规模商业交付良率。',
    },
    workbenchRef: { en: 'TSMC / Apple / NVIDIA Supply Audits', zh: 'TSMC 与大客户产能审计' },
    impacts: [
      { marketId: 'S3_NON_TW_FABS', lrConfirm: 3.6, lrFalsify: 0.38 },
      { marketId: 'S6_DETERRENCE_PACT', lrConfirm: 1.4, lrFalsify: 0.85 },
    ],
  },
  {
    id: 'E08',
    code: 'E08',
    window: '2027–2028',
    category: { en: 'De-escalation Signals', zh: '可控贸易护栏迹象' },
    title: {
      en: 'US–China establish narrow semiconductor legacy-node & consumer-chip licensing pact',
      zh: '中美达成成熟制程与非军用消费芯片稳定许可协议，暂停升级制裁',
    },
    criterion: {
      en: 'Commerce & MOFCOM publish multi-year predictable licensing rules for mature nodes and non-frontier electronics.',
      zh: '双方商务部门发布可预期多年期商业许可清单，暂缓全行业脱钩。',
    },
    workbenchRef: { en: 'BIS / MOFCOM Licensing Releases', zh: '美商务部 BIS · 商务部许可公告' },
    impacts: [
      { marketId: 'S4_TOTAL_EMBARGO', lrConfirm: 0.35, lrFalsify: 1.5 },
      { marketId: 'S6_DETERRENCE_PACT', lrConfirm: 2.3, lrFalsify: 0.65 },
    ],
  },
];
