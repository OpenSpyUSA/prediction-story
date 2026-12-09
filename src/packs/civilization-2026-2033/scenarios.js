export const SCENARIOS = {
  W1: {
    worldId: 'W1',
    title: { en: 'Orbital Concession', zh: '轨道租界' },
    subtitle: {
      en: '2027–2033 Forecast · Rapid Reuse Launch × Offshore Sovereign Compute',
      zh: '2027–2033 真实推演 · 高频复用运载 × 离岸主权算力体系',
    },
    horizon: '2029–2033',
    coreThesis: {
      en: 'If Starship achieves rapid full reuse while terrestrial grids and local taxes stall expansion, 100MW-class AI training migrates into low Earth orbit—forming sovereign-exempt compute concessions beyond single-state utility control.',
      zh: '如果星舰全复用跑通而地面电网与属地税负持续锁死，百兆瓦级高耗能训练将把近地轨道变成“既绕开地面电力排队、又绕开单一国家征税与司法管辖”的离岸算力租界。',
    },
    causalSummary: {
      en: 'Once AI closes the autonomous R&D loop (M1) while ground grids bottleneck (M2), Starship full reuse (M4) becomes the only 10× physical bypass. Absent global tax/audit compacts (low M6), infra funds move frontier weights into orbit.',
      zh: '当 AI 科研能力跨过闭环门槛（M1 上升），同时地面并网排队与散热成本居高不下，唯一能把计算规模继续往上推十倍的路径就是星舰高频全复用（M4）。由于公共契约未能提前约束跨国资本（M6 偏低），基础设施基金顺势将最核心的模型训练与高利润算力产权迁入近地轨道。',
    },
    actors: ['space-infra', 'capital-credit', 'ai-labs', 'compute-fab'],
    timeline: [
      {
        period: { en: '2027 · Launch & Thermal Proof', zh: '2027 · 运载与散热验证窗口' },
        headline: {
          en: 'Starship crosses rapid-reuse cadence; first 10MW orbital thermal arrays fly',
          zh: '星舰跨过快速全复用门槛，兆瓦级在轨热控单元完成首批实测',
        },
        detail: {
          en: 'SpaceX cuts $/kg to LEO by an order of magnitude and launches initial multi-MW solar-radiator compute nodes. Engineering focus shifts from lift mass to 12-month carbon–carbon radiator survival against atomic oxygen and micrometeoroids.',
          zh: 'SpaceX 依托全复用火箭将入轨边际成本压低一个数量级，发射首批十兆瓦级试验性太阳翼计算节点。工程焦点从“能不能发上去”转向“碳碳辐射散热板能否扛住一年以上的原子氧与微流星衰减”。',
        },
      },
      {
        period: { en: '2028–2029 · Ground Crowding-Out', zh: '2028–2029 · 地面挤出效应与资本迁徙' },
        headline: {
          en: 'Utility grid surcharges push project-finance capital toward orbital arrays',
          zh: '地面电价与并网审批趋严，基建基金将新项目债转向轨道编队',
        },
        detail: {
          en: 'As US/EU regulators impose strict peak-curtailment guarantees on land campuses, Blackstone/QTS-style infra funds pivot project bonds toward dawn–dusk sun-synchronous orbital constellations with continuous solar irradiance.',
          zh: '欧美地方电网对大型数据中心开征高额扩网担保与高峰中断条款，而 Blackstone/QTS 类基础设施资本在低轨看到“晨昏轨道全天候日照 + 脱离单一地方公用事业委员会”的组合优势，轨道算力租赁信托开始取代部分沙漠超算园区。',
        },
      },
      {
        period: { en: '2030–2031 · Offshore Jurisdiction Friction', zh: '2030–2031 · 离岸主权与地空管辖摩擦' },
        headline: {
          en: 'Orbital clusters operate as de facto non-seizable compute enclaves',
          zh: '轨道算力形成事实上不受单一司法冻结的“数字飞地”',
        },
        detail: {
          en: 'With silicon and weights physically outside national airspace, domestic courts lose direct physical seizure leverage—leaving launchpad host nations and wafer-fab states (TSMC/ASML) as the primary choke points.',
          zh: '由于芯片、模型参数与太阳翼物理上位于地球大气层之外，地面法院与税务机关对模型运行权和跨国数据流的直接执行力大幅下降。只有掌握地面发射场港口与宇航级芯片供应链的国家仍握有间接入场筹码。',
        },
      },
      {
        period: { en: '2032–2033 · Two-Tier Equilibrium', zh: '2032–2033 · 稳定均衡与新矛盾' },
        headline: {
          en: 'Orbit runs frontier training; Earth handles regulated inference & tax disputes',
          zh: '地空双层算力分工成型：轨道做训练与高价值推演，地面承接本土合规应用',
        },
        detail: {
          en: 'LEO hosts the frontier training runs but remains bounded by ~766 m²/MW radiator area and servicing costs, locking Earth and orbit into permanent negotiations over downlink spectra, orbital slots, and compute taxation.',
          zh: '近地轨道承载了全球最前沿的基础模型迭代与离岸金融/科研推演，但也受限于每兆瓦 ~766 m² 散热面积与高频在轨维修成本，未能无限扩张；地球与轨道之间形成长期的税基争夺、太空交通管制与下行带宽配额博弈。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Orbital Solar Area', zh: '在轨受光面积硬账' },
        value: '~2,450 m² / MW',
        implication: {
          en: 'At 1,361 W/m² and 30% efficiency (pre-degradation), 100 MW requires ~245,000 m² of solar array.',
          zh: '按近地 1361 W/m²、30% 光电转换效率计算，不含储能与衰减冗余，百兆瓦集群即需约 24.5 万平米太阳翼。',
        },
      },
      {
        label: { en: 'Vacuum Radiative Wall', zh: '真空辐射散热硬墙' },
        value: '766 – 2,420 m² / MW',
        implication: {
          en: 'No convection in vacuum: rejecting 1 MW needs ~766 m² at 400 K or ~2,420 m² at 300 K, forcing high-temp chip packaging.',
          zh: '真空无对流，散热面在 400 K 需 ~766 m²/MW，300 K 则暴增至 ~2,420 m²/MW，迫使轨道芯片必须在更高结温下稳定工作。',
        },
      },
      {
        label: { en: 'Terrestrial Tether', zh: '地空依赖残留' },
        value: { en: 'Fabs + Launchpads', zh: '地面晶圆厂 + 发射场' },
        implication: {
          en: 'Even off-Earth compute still depends on terrestrial ASML/TSMC silicon and ground launch complexes.',
          zh: '即使算力上天，先进封装仍高度依赖 TSMC 与 ASML，物理补给仍须经地面港口发射，无法彻底脱离地球主权反制。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: 'Starship executes consecutive <30-day full reuses and orbital cryo propellant transfer',
          zh: '星舰连续两次以上完整复用回收与推进剂在轨加注演示成功',
        },
        window: '2027 Q1–Q4',
        direction: 'confirm',
        threshold: {
          en: 'Turnaround drops under 30 days with high-power test payloads deployed',
          zh: '单次复用周转期缩短至 30 天以内且高功耗试验载荷入轨',
        },
      },
      {
        signal: {
          en: 'Major infra funds or labs disclose 100MW-class orbital compute project finance / PPAs',
          zh: '大型跨国基建基金或科技巨头公开披露“百兆瓦级轨道算力”项目融资',
        },
        window: '2027–2028',
        direction: 'confirm',
        threshold: {
          en: 'Binding commercial Compute Offtake contracts tied to LEO arrays',
          zh: '出现明确带有长期算力购买承诺（PPA/Compute Offtake）的商业合同',
        },
      },
      {
        signal: {
          en: 'Starship reuse cadence stalls or orbital two-phase radiators suffer repeated failure',
          zh: '星舰高频复用反复延误，或高功率在轨两相流体热控多次故障失稳',
        },
        window: '2027–2028',
        direction: 'falsify',
        threshold: {
          en: 'Active commercial orbital compute stays below 20 MW by end of 2028',
          zh: '2028 年底前商业轨道计算总运行功耗仍低于 20 MW',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if the 2028 public compact passes?', zh: '如果 2028 年后公共分配与国际监管契约落地？' },
        description: {
          en: 'Push M6 to 80%—taxation and public compute dividends absorb the breakthrough into W2.',
          zh: '把 M6（公共契约）拉高到 80%，轨道与地面算力都被纳入征税与公共医疗分配（W2）。',
        },
        targetWorldId: 'W2',
        patchProbs: { M6_PUBLIC_COMPACT: 0.8, M5_BIO_REGEN: 0.65 },
      },
      {
        label: { en: 'What if Starship orbital thermal scaling stalls?', zh: '如果星舰全复用卡在工程与热控验证上？' },
        description: {
          en: 'Drop M4 to 14% and raise M2 to 85%—all compute crashes back into terrestrial grid wars (W3).',
          zh: '把 M4 降至 14%、M2 升至 85%，所有算力被迫回流地面并在电网与脱钩里迎头相撞（W3）。',
        },
        targetWorldId: 'W3',
        patchProbs: { M4_ORBITAL_REUSE: 0.14, M2_POWER_WALL: 0.85 },
      },
    ],
  },
  W2: {
    worldId: 'W2',
    title: { en: 'The Compute Compact', zh: '算力宪章' },
    subtitle: {
      en: '2027–2033 Forecast · AI Breakthrough × Citizen Dividends × Intergenerational Squeeze',
      zh: '2027–2033 真实推演 · 科研突破 × 公共股权分红 × 代际分配新矛盾',
    },
    horizon: '2029–2033',
    coreThesis: {
      en: 'When AI breakthroughs and redistributive compacts both succeed, society avoids oligarchic collapse—only to hit a democratic deadlock where aging majorities vote public cell factories and compute quotas into repeat organ refreshes instead of youth R&D.',
      zh: '当 AI 科研突破与公共分配契约同时兑现，人类成功避免了财富极端集中与算力失控——却立即迎面撞上“民主多数选票将公共产能锁死在存量延寿，而非下一代创新与基础公平”的全新结构困境。',
    },
    causalSummary: {
      en: 'AI closes R&D loops (M1) and escapes physical stalls via grid buildout or orbital bypass (R1), while post-2028 elections enact compute asset taxes and citizen equity pools (M6) alongside clinical regeneration (M5). Competition moves from banks into public budget ballots.',
      zh: 'AI 跨越科研闭环（M1）且物理墙被地面增容或轨道分流化解（R1），同时 2028 年选举与监管谈判促成了可执行的自动化资本税与公共股权分红（M6），叠加再生医学取得突破（M5）。制度看似胜利，实则把市场竞争搬进了公共预算表决箱。',
    },
    actors: ['geopolitics', 'capital-credit', 'bio-regen', 'ai-labs'],
    timeline: [
      {
        period: { en: '2027–2028 · Electoral Realignment', zh: '2027–2028 · 政治重构与公共持股立法' },
        headline: {
          en: 'White-collar displacement shifts election agendas to automated asset dividends',
          zh: '白领替代潮倒逼大选议程从“减工资税”转向“自动化资产分红”',
        },
        detail: {
          en: 'As routine software, analytics, and mid-management shrink, major democracies pass compute windfall taxes and sovereign citizen equity funds in exchange for data-center permitting.',
          zh: '由于常规编程、分析与中层管理岗位明显收缩，美欧与东亚主要政体陆续建立对算力集群、电网超额利润的专项征税与主权/公民股权基金，换取实验室扩建和并网许可的政治放行。',
        },
      },
      {
        period: { en: '2029 · Public GMP Cell Plants Online', zh: '2029 · 公共科研池与普惠细胞工厂上线' },
        headline: {
          en: 'Open verification tools & immune-evasive islet/myocardium enter public coverage',
          zh: '开源验证工具与低免疫原性细胞/胰岛治疗进入公共报销目录',
        },
        detail: {
          en: 'State-financed automated GMP bioreactors scale up standardized islet and local cardiac repairs, pulling regenerative care out of billionaire-only clinics.',
          zh: 'AI for Science 缩短了部分组织工程支架与工艺优化周期，国家出资的自动化细胞制备中心逐步投产，糖尿病胰岛替代、局部心肌修复等不再仅限于极少数富豪受试者。',
        },
      },
      {
        period: { en: '2030–2031 · Ballot Box vs. Finite Bioreactors', zh: '2030–2031 · 多数选票与稀缺物理产能碰撞' },
        headline: {
          en: 'Longer-lived senior majorities legally vote down youth R&D and pediatric slots',
          zh: '健康寿命延长巩固了高龄选民多数，公共算力与医疗产线出现代际挤出',
        },
        detail: {
          en: 'Money cannot print sterile GMP capacity overnight. Older cohorts—the largest and highest-turnout voting bloc—legally pass priority bills for 2nd/3rd degenerative organ refreshes, crowding out pediatric trials and basic science compute.',
          zh: '即使政府拨款充足，无菌生物反应器、医院随访团队与连续基荷电力在短期内仍是有上限的物理资源。人口占比与投票率最高的中老年选民联盟合法地投票要求扩建“多轮退行性器官刷新”，客观上压缩了青年科研配额与儿科前沿队列。',
        },
      },
      {
        period: { en: '2032–2033 · Constitutional Future Quotas', zh: '2032–2033 · 宪法级“未来配额条款”谈判' },
        headline: {
          en: 'Politics shifts from antitrust to decoupling voting/budgets from indefinite lifespan',
          zh: '社会焦点从“反垄断”转为“限制无限延寿特权与保留跨代研发底线”',
        },
        detail: {
          en: 'Governments introduce ring-fenced basic-research compute floors and statutory term/succession rules decoupled from biological mortality to keep the compact viable.',
          zh: '各国开始立法将法定退休、公共资产表决权重与生物寿命解耦，并强制规定公共算力池中必须有刚性比例锁定于基础科学与青年项目，才维持住宪章的长期稳定。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Money ≠ GMP Capacity', zh: '货币不能直接变出产能' },
        value: { en: 'Budgets ≠ Bioreactors', zh: '预算 ≠ 生物反应器' },
        implication: {
          en: 'Dividend budgets pass overnight; cell maturation, cleanrooms, and clinical follow-up still take months to years.',
          zh: '公共分红与医保拨款可以快速增加，但细胞培养周期、医院床位与无菌制备产线仍受物理时间硬约束。',
        },
      },
      {
        label: { en: 'Demographic Time Discount', zh: '选民结构与时间贴现' },
        value: { en: 'Senior Majority Ballots', zh: '高龄多数投票权' },
        implication: {
          en: 'Each 5–10 yr gain in healthy life expectancy shifts the median voter older, favoring maintenance over high-risk long-horizon R&D.',
          zh: '预期寿命每提高 5–10 年，选民中位年龄同步上移，制度自然倾向保住当期分红与延寿维护而非高风险远期探索。',
        },
      },
      {
        label: { en: 'Public Verification Overhead', zh: '公共研发的算力审计' },
        value: { en: 'Formal Audit Cost', zh: '形式化复核成本' },
        implication: {
          en: 'Publicly funded AI discoveries require independent lab replication, moving slower than private black-box rollouts.',
          zh: '进入公共采购的 AI 科研成果必须经独立机构复现核验，全流程时间慢于私企内部激进上线节奏。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: '2028 G7 platforms feature enforceable AI capital-tax or citizen compute-dividend bills',
          zh: '2028 美国总统与国会竞选纲领中出现“AI 算力/资本收益公民分红”或主权科技基金实质法案',
        },
        window: '2027–2028',
        direction: 'confirm',
        threshold: {
          en: 'Advances to floor vote or state-level pilot implementation',
          zh: '至少一个 G7 经济体进入立法委员会实质审议或州级试点落地',
        },
      },
      {
        signal: {
          en: 'EU/China/Japan add AI-assisted cell therapies to standard public health coverage',
          zh: '欧盟/中国/日本将 AI 辅助验证的细胞治疗产品纳入常规公共医保或专项保障目录',
        },
        window: '2028–2029',
        direction: 'confirm',
        threshold: {
          en: 'Scales from dozen-patient trials to 1,000+ standardized public batches',
          zh: '从孤例临床试验转向超千人规模的标准化公共批次交付',
        },
      },
      {
        signal: {
          en: 'Fiscal deficits force defense & legacy pensions to crowd out public science budgets',
          zh: '主要国家财政赤字恶化导致公共科技投入被防务与刚性养老金直接挤占',
        },
        window: '2027–2028',
        direction: 'falsify',
        threshold: {
          en: 'AI policy pivots decisively to deregulation rather than dividend taxation',
          zh: '数据中心与 AI 监管全面转向放松管制（Deregulation）而非公共征税分享',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if the public compact fails entirely?', zh: '如果公共契约完全流产，私人资本接管全部医疗产能？' },
        description: {
          en: 'Drop M6 to 15% and raise M2 to 75%—regenerative capacity concentrates in private longevity trusts (W4).',
          zh: '把 M6 压低到 15%、M2 拉高到 75%，医疗突破红利集中滑向高净值长寿信托（W4）。',
        },
        targetWorldId: 'W4',
        patchProbs: { M6_PUBLIC_COMPACT: 0.15, M2_POWER_WALL: 0.75, M5_BIO_REGEN: 0.72 },
      },
      {
        label: { en: 'What if AI never closes the autonomous R&D loop?', zh: '如果 AI 自主科研其实没有跨过闭环门槛？' },
        description: {
          en: 'Lower M1 to 22%—growth stays incremental and nations build auditable offline enclaves (W6).',
          zh: '把 M1 降到 22%，经济回到慢速渐进，主要大国转而修筑高可信离线工业堡垒（W6）。',
        },
        targetWorldId: 'W6',
        patchProbs: { M1_AGI_DISCOVERY: 0.22, M6_PUBLIC_COMPACT: 0.68 },
      },
    ],
  },
  W3: {
    worldId: 'W3',
    title: { en: 'Switchboard War', zh: '配电盘战争' },
    subtitle: {
      en: '2027–2033 Forecast · Grid Bottlenecks × Lithography × US–China Hard Decoupling',
      zh: '2027–2033 真实推演 · 电网、光刻与双栈硬脱钩正面对撞',
    },
    horizon: '2028–2032',
    coreThesis: {
      en: 'AI R&D turns powerful, yet collides head-on with terrestrial grid queues, 40-month transformer backlogs, EUV choke points, and US–China decoupling (~76% odds)—turning every firm megawatt into a zero-sum geopolitical asset.',
      zh: 'AI 科研能力确实足够强大，但它没有变成“空中楼阁”，而是与地面电网、高压变压器、EUV 光刻链及中美硬脱钩迎面相撞——每一千瓦时稳定基荷都变成零和地缘资产。',
    },
    causalSummary: {
      en: 'Metaculus #39149 prices a US–China AGI treaty near ~10% (~76–90% decoupling), while LBNL and PJM/ERCOT queue filings show compute delays shifting from silicon to power grids (M2 ~64%). AI breakthroughs (M1) without orbital bypass (M4=0) trap acceleration inside physical walls (R2).',
      zh: 'Metaculus 给出美中 2030 前签署双边 AGI 限制条约的概率仅约 10%（意味着硬脱钩 M3 持续处于 ~76% 高位），叠加 LBNL 与 PJM/ERCOT 队列揭示的地面电力与变压器交付瓶颈（M2 ~64%），即使 AI 跨过科研闭环（M1 ~58%），也很难绕开物理与供应链双堵点（R2）。',
    },
    actors: ['compute-fab', 'geopolitics', 'ai-labs', 'capital-credit'],
    timeline: [
      {
        period: { en: '2027 · Grid Queues & Transformer Delays Bite', zh: '2027 · 并网排队与主变交期显性化' },
        headline: {
          en: 'Compute bottleneck pivots from GPUs to interconnection queues & HV transformers',
          zh: '算力交付核心矛盾从“缺 GPU”彻底转向“缺并网电力与高压变压器”',
        },
        detail: {
          en: 'PJM/ERCOT and EU interconnection queues stretch 4–6 years as 500kV transformers and electrical steel lag. China leverages UHV transmission and storage buildouts while facing external EUV/HBM tool bottlenecks.',
          zh: '北美 PJM / ERCOT 及欧洲核心枢纽的电网接入排队延伸至 4–6 年；取向硅钢、500kV 主变与液冷散热塔成为比逻辑晶圆更难速成的卡口。中国凭借特高压与集中储能体系在地面电力扩张上形成差异化节奏，但在最先进光刻与 HBM 端受制于外部设备网络。',
        },
      },
      {
        period: { en: '2028–2029 · Dual-Stack Science Race', zh: '2028–2029 · 双栈科学竞赛与工业材料突围' },
        headline: {
          en: 'US and China channel AI R&D agents directly into sovereign industrial bottlenecks',
          zh: '中美各自围绕自主制造闭环全力推进 AI for Science',
        },
        detail: {
          en: 'With no bilateral restraint treaty, AI discovery targets national bottlenecks: US bets on nuclear/SMRs, grid software & batteries; China targets non-US photoresists, power-device packaging & automated fabs while NL/TW/KR/Gulf nodes bargain.',
          zh: '由于无限制条约与互信机制，双方均把 AI 实验代理优先砸向国家安全与制造瓶颈——美国押注高温超导/小型核电/新电池与软件生态，中国主攻非美系光刻辅助材料、功率半导体绝缘材料与自动化工业产线。第三国（荷/台/日/韩/海湾）在资本、能源和设备准入之间反复议价。',
        },
      },
      {
        period: { en: '2030 · Peak-Load Curtailment Politics', zh: '2030 · 夏季峰荷冲突与能源主权化' },
        headline: {
          en: 'Training clusters compete with residential cooling & hospitals on regional buses',
          zh: '高耗能训练集群与城市居民、传统制造争夺同一条区域供电母线',
        },
        detail: {
          en: 'Summer heatwaves force explicit curtailment fights. Local regulators require hyperscale campuses to bring dedicated behind-the-meter generation (gas/nuclear/storage) instead of arbitraging public grids.',
          zh: '极端气候峰荷期间，“谁优先获得供电、谁承担停电或高电价成本”成为实质政治议题。地方政府开始强硬要求数据中心自带独立电源（燃气/核电/长时储能），纯粹依靠公共电网套利的算力项目被大批否决或推迟。',
        },
      },
      {
        period: { en: '2031–2033 · Bloc Energy-Compute Equilibrium', zh: '2031–2033 · 硬壁垒下的多极冷均衡' },
        headline: {
          en: 'World fractures into self-contained energy–manufacturing–model blocs',
          zh: '算力即能源转化率：形成若干区域自洽的“能源—制造—模型”集团',
        },
        detail: {
          en: 'Rather than one frictionless global cloud, compute capacity tracks cheap firm baseload power and sovereign toolchains (ASML/TSMC vs. indigenous chains).',
          zh: '全球不再是一个无缝流转的单一算力市场，而是按能源成本、制造主权（ASML/TSMC/中国制造网）与资本信用切割的几大区域体系。拥有低成本连续基荷电力与自主装备链的国家掌握长期主导权。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Treaty Odds Near Floor', zh: '美中条约极低概率' },
        value: 'Metaculus #39149 ≈ 10% YES',
        implication: {
          en: 'Forecasters price near-zero chance of a verifiable US–China AGI accord by 2030; parallel decoupling is the structural base case.',
          zh: '市场对 2030 年前达成可核查双边限制条约的预期极低，双栈平行竞争与供应链封锁是压倒性基准情景。',
        },
      },
      {
        label: { en: 'Transformer Lead Times', zh: '变压器与电网交付周期' },
        value: { en: '24–48 Months Rigid', zh: '24–48 个月刚性窗口' },
        implication: {
          en: 'Software doubles in months; HV transformers, substations, and cooling towers are constrained by copper, steel, and skilled labor.',
          zh: '即使算法半年翻倍，高压变电站建设、并网核查与冷却塔施工仍受制于钢铁、铜材、熟练电工与土地审批。',
        },
      },
      {
        label: { en: 'Swing-Node Leverage', zh: '海湾与欧亚节点的议价权' },
        value: { en: 'Firm Power + Tool Access', zh: '廉价能源 + 准入许可' },
        implication: {
          en: 'Energy exporters (Gulf) and litho/fab chokepoints (NL/TW/KR) become pivotal kingmakers in both camps.',
          zh: '电力盈余的能源出口国（如中东）与掌控光刻/封装的节点（荷/台/韩）成为中美双方都必须争取或制约的支点。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: '≥60% of 500MW+ compute campuses disclose delays from power/grid rather than chips',
          zh: '北美与欧洲百兆瓦级大型算力基建项目中，≥60% 明确披露因电力/接网/变压器而非芯片原因延期',
        },
        window: '2027 Q1–Q4',
        direction: 'confirm',
        threshold: {
          en: 'Record behind-the-meter gas/nuclear procurement alongside slower public grid approvals',
          zh: '大型园区核电/燃气自备电源采购量创纪录，但公网批复继续放缓',
        },
      },
      {
        signal: {
          en: 'Escalating US–China export controls on power gear, specialty materials & AI labs',
          zh: '美中互征或升级针对电力设备、特种工业材料与 AI 实验平台的出口限制',
        },
        window: '2027–2028',
        direction: 'confirm',
        threshold: {
          en: '≥2 major buyers switch away from single-source supply within 180 days',
          zh: '180 天内出现至少两家跨国采购主体实质性切换非单一来源供应',
        },
      },
      {
        signal: {
          en: 'Orbital compute scales past 100 MW early or SMR/grid reform clears US backlogs fast',
          zh: '星舰高频复用提前打通百兆瓦轨道算力，或小型模块化核电/电网改革大幅提前兑现',
        },
        window: '2027–2028',
        direction: 'falsify',
        threshold: {
          en: 'Average US hyperscale grid interconnection wait drops below 18 months',
          zh: '北美大型数据中心平均并网等待时间回落至 18 个月以内',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if Starship bypasses the terrestrial switchboard?', zh: '如果星舰把算力搬上轨道，绕开了地面配电盘？' },
        description: {
          en: 'Push M4 to 78% and lower M2 to 35%—compute breaks through the wall into W1 (Orbital Concession).',
          zh: '把 M4（星舰复用）推高到 78%、M2 降至 35%，直接穿墙进入 W1（轨道租界）。',
        },
        targetWorldId: 'W1',
        patchProbs: { M4_ORBITAL_REUSE: 0.78, M2_POWER_WALL: 0.35, M6_PUBLIC_COMPACT: 0.25 },
      },
      {
        label: { en: 'What if AI R&D stalls and grid capex becomes stranded debt?', zh: '如果 AI 科研其实没跑通，这些在建电网投资全变成债务黑洞？' },
        description: {
          en: 'Drop M1 to 18%—power hoarding flips overnight into credit defaults (W5).',
          zh: '把 M1 降到 18%，高资本开支瞬间反转成违约清算潮（W5）。',
        },
        targetWorldId: 'W5',
        patchProbs: { M1_AGI_DISCOVERY: 0.18, M2_POWER_WALL: 0.72 },
      },
    ],
  },
  W4: {
    worldId: 'W4',
    title: { en: 'Stratified Regeneration', zh: '分层再生时代' },
    subtitle: {
      en: '2027–2033 Forecast · Clinical Bio Breakthrough × Private GMP Capture × Succession Freeze',
      zh: '2027–2033 真实推演 · 生物临床破壁 × 公共分配缺位 × 代际交接冻结',
    },
    horizon: '2029–2033',
    coreThesis: {
      en: 'When cell replacement and organ repair clear immune-rejection hurdles without matching public GMP expansion or compute taxes, healthy lifespan becomes the sharpest class boundary—freezing upper-tier wealth and leadership succession.',
      zh: '当细胞替代与器官修复率先跨越免排异门槛，而公共算力契约与医疗产能扩建却未能同步跟上，健康寿命将成为最显性的资本分层工具——并直接冻结社会上层的财富与权力代际交接。',
    },
    causalSummary: {
      en: 'Even inside grid-constrained R2, biotech optimization requires far less megawatt-scale brute force than foundation pretraining. Bio breakthroughs (M5) absent public compacts (low M6) hand scarce sterile bioreactor slots to private longevity trusts.',
      zh: '在地面算力受限（R2）的现实下，并非所有方向都同样耗电：针对特定器官与细胞制备的 AI 辅助工艺优化（M5）可以率先产出高商业价值突破；而缺乏公共赋权契约（M6 偏低）时，有限的洁净反应器与临床随访资源必然被高净值私有支付方优先买断。',
    },
    actors: ['bio-regen', 'capital-credit', 'ai-labs', 'geopolitics'],
    timeline: [
      {
        period: { en: '2027–2028 · Immune-Evasive Clinical Tipping Point', zh: '2027–2028 · 局部功能替代跨过免疫抑制门槛' },
        headline: {
          en: 'Hypoimmune stem-cell islets & engineered myocardium clear multi-center trials',
          zh: '低免疫原性干细胞胰岛与组织工程心肌进入多中心关键试验',
        },
        detail: {
          en: 'Building on 2026 islet follow-ups, AI-designed gene edits and scaffolds cut rejection and graft failure, moving immunosuppression-free organ function recovery into repeatable GMP production.',
          zh: '在 2026 年 12 例胰岛随访的基础上，AI 辅助基因编辑与支撑基质材料显著降低了移植物排异与早期坏死率，使“脱离终身免疫抑制剂”从孤例演示走向可重复工艺。',
        },
      },
      {
        period: { en: '2029 · GMP Scarcity & Private Buyouts', zh: '2029 · 无菌制备产能瓶颈与资本包圆' },
        headline: {
          en: 'Longevity trusts lock up sterile CDMO slots via capex prepayments',
          zh: '“能做出来”不等于“所有人买得起”，私人长寿信托锁定头部 CDMO 产线',
        },
        detail: {
          en: 'Compliant cleanrooms, cold chains, and specialist clinicians remain acutely scarce. Private trusts and family offices finance plant expansions in return for priority batch rights; public payers lag years behind.',
          zh: '自动化制备降低了单批波动，但合规洁净车间、自体样本冷链与资深随访医生仍然高度稀缺。私人股权与家族办公室通过预付工厂扩建资本换取会员级优先排片权，普通医保仅覆盖极少数危重适应症。',
        },
      },
      {
        period: { en: '2030–2031 · Succession Freeze', zh: '2030–2031 · 代际冻结与治理结构撕裂' },
        headline: {
          en: 'Healthier incumbents defer retirement, stalling inheritance & leadership turnover',
          zh: '资产掌权者预期寿命拉长，股权、捐赠网络与机构领导权交接推迟',
        },
        detail: {
          en: 'Founders, board chairs, and senior endowment heads retain vigor and voting control far longer, squeezing younger cohorts already facing automation-compressed career ladders.',
          zh: '掌握大型企业表决权、科研基金会与政治席位的高龄群体因身体机能显著改善而普遍推迟退休或交班；本就因自动化丧失传统上升通道的年轻一代面临双重挤压，“按死亡触发继任”的旧制度开始失效。',
        },
      },
      {
        period: { en: '2032–2033 · Two-Tier Biology & Term Reforms', zh: '2032–2033 · 制度补丁与双轨医疗体系固着' },
        headline: {
          en: 'Laws decouple term limits from mortality as biological stratification hardens',
          zh: '社会被迫将法定任期、税收与自然死亡分离，但生物不平等已成事实',
        },
        detail: {
          en: 'States debate mandatory board term caps, longevity wealth taxes, and compulsory public GMP quotas, yet early capacity owners already hold a durable healthspan moat.',
          zh: '各国开始讨论强制任期上限、器官与细胞产能公共征用份额以及长寿资本利得税，但拥有先发资产与无菌设施控制权的群体已经形成了跨越健康寿命的实质护城河。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Organ Repair ≠ Immortality', zh: '局部替换 ≠ 全身永生' },
        value: { en: 'Brain & Microvessels Age', zh: '脑与微血管仍衰老' },
        implication: {
          en: 'Biological ceiling: replacing islets or myocardium restores organ function, while systemic neural and microvascular aging persists.',
          zh: '生理边界约束：胰岛、心肌或单器官替换能显著恢复功能，但中枢神经与微血管基质衰老仍限制无限延寿。',
        },
      },
      {
        label: { en: 'Biological Clockwork', zh: '生物制造的物理节奏' },
        value: { en: 'Weeks/Months per Batch', zh: '周/月级培养与随访' },
        implication: {
          en: 'Unlike inference tokens, cell differentiation and human safety follow-ups cannot be parallelized with extra GPUs.',
          zh: '细胞分化成熟与人体长期排异/致瘤随访无法像算力推理那样靠加卡加速，天然造成数年级的稀缺窗口。',
        },
      },
      {
        label: { en: 'Payer Scissors', zh: '支付剪刀差' },
        value: { en: 'Public Deficit vs. Trusts', zh: '公共赤字 vs 私人长寿基金' },
        implication: {
          en: 'Absent compute/wealth taxes, public insurers cannot underwrite bespoke cellular therapies at scale.',
          zh: '在未通过自动化资产公共征税前，公共医保难以为高成本个体化细胞制品大规模兜底。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: 'Immunosuppression-free islets or engineered myocardium hit 2-yr multi-center durability',
          zh: '低免疫原性干细胞来源胰岛或神经前体细胞在免终身免疫抑制队列中取得 2 年以上稳定功能随访',
        },
        window: '2027–2028',
        direction: 'confirm',
        threshold: {
          en: 'Peer-reviewed multi-center success triggers surge in commercial CDMO pre-buys',
          zh: '同行评议发表多中心阳性结果，且商业 CDMO 扩产融资激增',
        },
      },
      {
        signal: {
          en: 'Private funds sign capex-for-priority-slot capacity deals with cell CDMOs',
          zh: '大型私募与高端长寿诊所出现“以提前包销细胞工厂产能换取股权”的公开商业协议',
        },
        window: '2028–2029',
        direction: 'confirm',
        threshold: {
          en: 'Private membership queues expand while public coverage stays narrow',
          zh: '高端自费再生医疗会员排队与商业保险剥离条款扩大',
        },
      },
      {
        signal: {
          en: 'Clinical holds hit leading in-vivo or allogeneic pipelines for fibrosis/oncogenic risk',
          zh: '多例体内编辑或通用型异体细胞疗法因远期免疫毒性或成瘤信号被 FDA/EMA 叫停',
        },
        window: '2027–2028',
        direction: 'falsify',
        threshold: {
          en: 'Commercialization slips 5+ years back to strict autologous immunosuppression protocols',
          zh: '临床试验重回强免疫抑制或严苛个体化审批，延缓商品化 5 年以上',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if the 2028 public healthcare compact passes?', zh: '如果 2028 年通过了公共医疗与算力宪章？' },
        description: {
          en: 'Raise M6 to 82%—public funds socialize core cell plants, shifting into W2 (The Compute Compact).',
          zh: '把 M6 调高至 82%，让公共基金接管核心细胞产能并纳入普惠分配（W2）。',
        },
        targetWorldId: 'W2',
        patchProbs: { M6_PUBLIC_COMPACT: 0.82, M2_POWER_WALL: 0.3, M4_ORBITAL_REUSE: 0.5 },
      },
      {
        label: { en: 'What if decoupling & grid wars dwarf biotech?', zh: '如果地缘脱钩与电力危机彻底压过医疗突破？' },
        description: {
          en: 'Set M3=92%, M5=18%, M2=85%—power politics dominates in W3 (Switchboard War).',
          zh: '把 M3 拉高至 92%、M5 降至 18%，重心回到基础设施与供应链对抗（W3）。',
        },
        targetWorldId: 'W3',
        patchProbs: { M3_US_CN_SPLIT: 0.92, M5_BIO_REGEN: 0.18, M2_POWER_WALL: 0.85 },
      },
    ],
  },
  W5: {
    worldId: 'W5',
    title: { en: 'The Capex Winter', zh: '杠杆寒冬' },
    subtitle: {
      en: '2027–2033 Forecast · Sub-AGI Reality × Take-or-Pay Debt Repricing × Hardware Liquidation',
      zh: '2027–2033 真实推演 · 通用闭环延后 × 百亿长约信用重估 × 硬件出清',
    },
    horizon: '2028–2031',
    coreThesis: {
      en: 'If AI fails to close low-cost autonomous R&D loops before 2029 (¬M1) and no public backstop intervenes (¬M6), hundreds of billions in project-financed data-center leases built on "imminent AGI" hit a brutal cashflow reckoning.',
      zh: '如果 AI 在 2029 年前未能跨越独立、低成本的通用科研闭环（¬M1），且公共财政不愿全额兜底（¬M6），那么 2025–2027 年间基于“准神降临”预期通过项目债与长租约建成的天量算力基建，将在现金流检验下触发结构性信用清算。',
    },
    causalSummary: {
      en: 'Under the 64-state causal DAG, ¬M1 carries the largest single probability mass (~42% baseline), and lacking M6 flips the overhang into W5—currently the #1 single branch at ~28.8%. Overbuilt grid hardware liquidates into conventional utilities.',
      zh: '在 64 态因果网络中，若自主闭环未能兑现（¬M1，基准约 42%）且公共分配契约缺位（¬M6），重资产基建折旧将直接转化为信用重估，使 W5 在当前市场基准下成为权重最高（~28.8%）的单一分支。',
    },
    actors: ['capital-credit', 'compute-fab', 'ai-labs', 'space-infra'],
    timeline: [
      {
        period: { en: '2027 · Monetization Lags Depreciation', zh: '2027 · 应用变现斜率低于资本开支折旧曲线' },
        headline: {
          en: 'Markets separate "capital commitments" from realized enterprise net cashflow',
          zh: '企业软件支出增速放缓，市场开始拆解“资本动员 ≠ 真实终端回报”',
        },
        detail: {
          en: 'AI dramatically boosts coding and search, yet enterprises refuse 10× software markups for tools that still require human sign-off. Falling inference prices compress gross margins while 3-year GPU depreciation accelerates.',
          zh: '资本动员、债务再融资与新增终端需求三本账开始分化：AI 确实大幅改善了编码、检索与局部设计效率，但企业不愿为仍需人类兜底复核的系统支付十倍订阅费，推理单价暴跌吞噬边际利润。',
        },
      },
      {
        period: { en: '2028 · Take-or-Pay Lease Renegotiations', zh: '2028 · 长期算力租约重谈与项目债信用利差飙升' },
        headline: {
          en: 'Data-center project debt widens >250 bps as anchor tenants cut training capex',
          zh: '“照付不议”算力长约出现违约或展期潮，数据中心 REITs 遭遇估值重构',
        },
        detail: {
          en: 'Remote campuses financed via Blackstone/QTS-style 10-year leases face tenant restructuring and secondary-market debt haircuts, exposing single-theme concentration risk.',
          zh: '参照 Blackstone/QTS 与银团项目融资模式建成的超大规模偏远园区，在租户缩减训练预算后暴露出对单一技术周期的过度集中度。二级市场开始对未锁定传统工业负荷的算力项目债大幅折价。',
        },
      },
      {
        period: { en: '2029–2030 · Physical Asset Recycling', zh: '2029–2030 · 物理资产重新定价与“逆向反哺”' },
        headline: {
          en: 'Surplus HV transformers and energized shells flow back to municipal grids & factories',
          zh: '空置机房拆解、高压变压器与供电指标流回实体制造业与城市电网',
        },
        detail: {
          en: 'Although software valuations clear painfully, poured substations, copper busbars, and transformers do not vanish—they sell at discounts to factories, EV fleets, and aging regional utilities.',
          zh: '虽然软件估值和算力基金经历剧烈出清，但已经铺设好的变电站、高压输电线与冷却设施并未消失——它们被折价剥离给急需扩容的传统工业园区、电气化交通与老旧城镇电网，反而压低了实体能源改造成本。',
        },
      },
      {
        period: { en: '2031–2033 · Post-Bubble Pragmatic Engineering', zh: '2031–2033 · 去泡沫后的务实工程纪元' },
        headline: {
          en: 'AI embeds quietly like post-2000 fiber—narrow, profitable, and cash-audited',
          zh: 'AI 像 2000 年后的光纤与互联网一样融入底层工具，研发回到稳步爬坡',
        },
        detail: {
          en: 'Stripped of imminent-singularity hype, capital concentrates in cash-positive vertical R&D agents, bio-manufacturing automation, and low-power specialized inference silicon.',
          zh: '脱离“两年内实现超级智能”的金融幻觉后，资金流向更务实的专用实验代理、生物工艺自动化与低功耗推理硬件，行业集中在现金流健康、真正解决可测成本问题的少数平台手里。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Three Separate Ledgers', zh: '三本账不能混算' },
        value: { en: 'Capex ≠ End Demand', zh: 'Capex ≠ 有效需求' },
        implication: {
          en: 'Circular cloud–lab equity commitments inflate top-line bookings until audited against external end-user willingness to pay.',
          zh: '模型实验室与云厂之间的互投循环能撑起短期收入，但最终仍须面对终端企业与消费者真实支付意愿的审计。',
        },
      },
      {
        label: { en: 'Depreciation Mismatch', zh: '芯片折旧与电网寿命错配' },
        value: { en: '3-Yr Silicon vs. 30-Yr Grid', zh: '3 年算力 vs 30 年电网' },
        implication: {
          en: 'Accelerators obsolesce in 36 months while attached power shells amortize over 15–30 years, amplifying default write-downs.',
          zh: '加速器三年就会技术贬值，但绑定的变电站和混凝土壳体按十五到三十年折旧，一旦需求断档极易触发资产减记。',
        },
      },
      {
        label: { en: 'Salvage Hierarchy', zh: '能源设备的残值保护' },
        value: { en: 'Transformers > Racks', zh: '变压器 > 裸机架' },
        implication: {
          en: 'Universal HV transformers, land, and grid interconnects retain cross-industry salvage value; bespoke liquid-cooled racks plummet.',
          zh: '清算时，通用高压变压器、土地和并网配额具有跨行业残值；高度专用的液冷服务器机架则迅速贬值。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: 'Independent AI wet-lab discovery replication stays <30% while hyperscalers cut 2028 capex guidance',
          zh: '跨机构 AI 材料与科学发现项目的独立湿实验复现与真实商业降本比例长期低于 30%',
        },
        window: '2027–2028',
        direction: 'confirm',
        threshold: {
          en: 'Multiple frontier cloud/AI firms publicly defer $10B+ next-gen training clusters',
          zh: '多家头部云/AI 企业公开推迟或缩减下一代百亿美元级训练集群建设指引',
        },
      },
      {
        signal: {
          en: 'Data-center private credit spreads widen >250 bps with lease restructurings',
          zh: 'AI 基础设施专项私募信贷或高收益数据中心债券出现公开违约/重整谈判',
        },
        window: '2028–2029',
        direction: 'confirm',
        threshold: {
          en: 'Unfinished power campuses flip into secondary distressed asset sales',
          zh: '北美数据中心融资利差走阔超 250 bps，在建园区出现转卖潮',
        },
      },
      {
        signal: {
          en: 'Broad economy-wide TFP jump outside coding/math lifts enterprise net margins',
          zh: 'AI 在数学、新药或自动化编码之外出现跨行业全要素生产率（TFP）跳升',
        },
        window: '2027–2028',
        direction: 'falsify',
        threshold: {
          en: 'Enterprise AI net dollar retention (NDR) and real profit margins climb in tandem',
          zh: '企业级 AI 软件净留存率（NDR）与实体利润率同步持续走高',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if AI actually closes the autonomous R&D loop?', zh: '如果 AI 真的在 2028 年前跨过了自主科研闭环？' },
        description: {
          en: 'Raise M1 to 78%—stranded parks instantly fill up and flip into grid scarcity wars (W3).',
          zh: '把 M1 拉回 78%，天量算力基建瞬间满载，债务危机反转成供电硬墙争夺战（W3）。',
        },
        targetWorldId: 'W3',
        patchProbs: { M1_AGI_DISCOVERY: 0.78, M2_POWER_WALL: 0.8 },
      },
      {
        label: { en: 'What if post-bubble states enforce auditable public moats?', zh: '如果泡沫退潮后，各国强化离线可审计公共防线？' },
        description: {
          en: 'Raise M6 to 75% & M3 to 85%—shifting from debt liquidation toward verifiable enclaves (W6).',
          zh: '把 M6（公共契约）和 M3（硬脱钩）拉高，转向注重独立验证与可控工具链的 W6。',
        },
        targetWorldId: 'W6',
        patchProbs: { M1_AGI_DISCOVERY: 0.25, M6_PUBLIC_COMPACT: 0.75, M3_US_CN_SPLIT: 0.85 },
      },
    ],
  },
  W6: {
    worldId: 'W6',
    title: { en: 'Verifiable Enclaves', zh: '可审计飞地' },
    subtitle: {
      en: '2027–2033 Forecast · Sub-AGI Grind × Offline Human Verification × Institutional Trust Premium',
      zh: '2027–2033 真实推演 · 慢速渐进 × 高可信离线控制 × 制度信用溢价',
    },
    horizon: '2029–2033',
    coreThesis: {
      en: 'In a world without an overnight AGI miracle—yet plagued by synthetic data poisoning and geopolitical distrust—Germany, Japan, the Netherlands, and public institutions monetize "offline, human-verifiable, zero-black-box" engineering as their highest-margin moat.',
      zh: '在通用智能迟迟未至、而合成数据污染与地缘互疑不断恶化的世界里，德国、日本、欧盟及各国关键公共机构把“人类可逐行复核、断网可独立运行、零黑箱依赖”做成最稀缺的高溢价护城河。',
    },
    causalSummary: {
      en: 'AI stays an assistive tool (¬M1) while public rules & exit rights prevail (M6=1). Under high geopolitical friction (M3), trusted middle powers legislate air-gapped human control across hospitals, utilities, and precision fabs.',
      zh: 'AI 停留在高能工具层（R3），但公共分配与治理规则占上风（M6 上升）且全球仍处硬脱钩（M3 高位）。相比继续追逐无休止的算力军备竞赛，部分中等强国与公共卫生/电网体系选择通过立法锁定可审计性与人类退出权。',
    },
    actors: ['geopolitics', 'bio-regen', 'compute-fab', 'ai-labs'],
    timeline: [
      {
        period: { en: '2027–2028 · Synthetic Contamination & Replication Crisis', zh: '2027–2028 · 合成数据污染与“不可复现危机”爆发' },
        headline: {
          en: 'Undisclosed model hallucinations trigger industrial/clinical recalls & audit mandates',
          zh: '多起未披露模型幻觉引发工业与临床事故，倒逼审计标准升级',
        },
        detail: {
          en: 'As preprints and codebases absorb unlabeled synthetic errors, independent checkers (Lean proofs, physical metrology labs) uncover high-profile non-reproducible claims, shifting regulation to provenance and control.',
          zh: '由于大量科研预印本、代码仓库与商业数据混入未标注的 AI 合成误差，独立复核机构（通过 Lean 4 形式化语义审计与第三方湿实验独立复测）发现部分高调发表的发现无法在独立设备上重现，监管重心全面转向“溯源与可控”。',
        },
      },
      {
        period: { en: '2029–2030 · Offline Controllability Laws', zh: '2029–2030 · “离线可控基础设施”立法扩散' },
        headline: {
          en: 'Grids, hospitals & fabs mandate air-gapped deterministic fallback modules',
          zh: '电网、医院、核能与精密制造业强制保留离线可控与人类接管链路',
        },
        detail: {
          en: 'EU, Japan, and key ministries permit AI search for candidate generation but legally require clinical releases, grid relays, and fab controllers to execute independently without live cloud models.',
          zh: '欧洲、日本及中国部分核心部门通过强制标准：允许使用智能体做候选搜索，但任何进入关键设施、临床放行与财政结算的程序，必须附带可脱离外部云独立运行的确定性控制模块。',
        },
      },
      {
        period: { en: '2031 · Speed vs. Verifiability Trade-off', zh: '2031 · 效率代价与高可信溢价并行' },
        headline: {
          en: 'Auditable enclaves run slower yet capture 100% underwriting from global insurers',
          zh: '审计飞地节奏更慢、人工成本更高，但成为国际保险与长期医疗唯一全额承保区',
        },
        detail: {
          en: 'Refusing unverified black-box outputs creates painful dilemmas during acute outbreaks or competitive shocks, yet preserves genuine human termination authority over core infrastructure.',
          zh: '由于拒绝未经形式化证明或完整随访的黑箱方案，这类飞地在面对突发新型耐药菌或极端外部竞争时常面临“反应偏慢、要不要破例”的痛苦权衡；但长期看，它们守住了人类对核心系统的真实终止权。',
        },
      },
      {
        period: { en: '2032–2033 · High-Trust Island Network', zh: '2032–2033 · 高信任岛屿网络成形' },
        headline: {
          en: '"Verified reliability" outperforms raw parameter scale in critical industries',
          zh: '“可验证可靠性”成为比纯模型参数量更稳固的产业护城河',
        },
        detail: {
          en: 'Precision metrology, compliant biomanufacturing, and formal verification ecosystems form a high-margin network coexisting alongside faster, riskier black-box commercial clouds.',
          zh: '精密仪器、计量校验、高可靠医疗制备与形式化验证工具构成一个高毛利专业网络，与外部仍在高速试错的黑箱商业生态长期并存。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Auditing the Verifiers', zh: '复核工具本身也需审计' },
        value: { en: 'Formal Tooling Cost', zh: '形式化验证基建成本' },
        implication: {
          en: 'Formal methods caveat: even Lean proof checkers require kernel audits; independent verification demands sustained human expertise.',
          zh: '形式化边界警示：即便 Lean 等证明检查器本身也曾暴露内核边缘缺陷；独立核验仍依赖人类专家与跨工具冗余，无法零成本自动化。',
        },
      },
      {
        label: { en: 'Acute Crisis Tension', zh: '慢验证与急性危机的张力' },
        value: { en: 'Days of Proof vs. Hours', zh: '几天审校 vs 小时级急症' },
        implication: {
          en: 'Mandatory multi-year follow-up and formal audits lengthen response times during acute clinical or cyber shocks.',
          zh: '坚持全流程可解释与三期长期随访必然拉长上市与处置周期，在突发危机中会迫使决策者承受严峻的伦理与效率压力。',
        },
      },
      {
        label: { en: 'Capability Drift Risk', zh: '算力落后风险' },
        value: { en: 'Air-Gapped ≠ Immune', zh: '离线可控 ≠ 绝对免疫' },
        implication: {
          en: 'Offline systems disconnected from frontier online iteration risk falling behind in complex adversarial domains.',
          zh: '脱离前沿在线大模型迭代的孤立系统，在复杂对抗环境中的推演深度可能逐渐落后于联网体系。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: 'EU/FDA/PMDA mandate offline deterministic fallback for clinical & grid software',
          zh: 'EU AI Act 细则、FDA 或日本 PMDA 强制要求高风险临床/基础设施软件提交可独立离线回退方案',
        },
        window: '2027–2028',
        direction: 'confirm',
        threshold: {
          en: 'Offline survivability becomes a binding pass/fail requirement in public tenders',
          zh: '公共医院与电网采购招标中“断网独立运行能力”成为一票否决硬指标',
        },
      },
      {
        signal: {
          en: 'Major journal retractions caused by synthetic AI contamination trigger formal proof rules',
          zh: '头部学术期刊或行业基准大规模曝出因 AI 合成数据污染导致的批量撤稿',
        },
        window: '2027–2028',
        direction: 'confirm',
        threshold: {
          en: 'Independent physical replication & formal verification become mandatory gates',
          zh: '推动形式化证明与独立物理实验复核成为强制前置条件',
        },
      },
      {
        signal: {
          en: 'Black-box models achieve ultra-low error rates and win broad regulatory waivers',
          zh: '黑箱大模型在现实工业与医疗领域展现出极低错误率且无需繁琐人工审计即获广泛豁免',
        },
        window: '2027–2028',
        direction: 'falsify',
        threshold: {
          en: 'Regulators relax verification rules in favor of raw deployment speed',
          zh: '各国大幅放宽 AI 自动化审批限制，转向纯速度竞争',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'What if AI breaks through AND compacts hold?', zh: '如果 AI 真的快速突破且兼顾了公共分配？' },
        description: {
          en: 'Push M1 to 75%—no need to retreat offline; enter high-dividend, aging-ballot W2.',
          zh: '把 M1 拉高到 75%，不再需要靠降速断网自保，转向高效但充满代际博弈的 W2。',
        },
        targetWorldId: 'W2',
        patchProbs: { M1_AGI_DISCOVERY: 0.75, M6_PUBLIC_COMPACT: 0.8, M3_US_CN_SPLIT: 0.45 },
      },
      {
        label: { en: 'What if fiscal austerity kills the audit compact?', zh: '如果连可审计规范也被资本清算与财政紧缩冲垮？' },
        description: {
          en: 'Drop M6 to 15%—the trust moat erodes into pure distressed asset liquidation (W5).',
          zh: '把 M6 压低至 15%，失去制度护城河，进入纯粹的算力债务出清期（W5）。',
        },
        targetWorldId: 'W5',
        patchProbs: { M6_PUBLIC_COMPACT: 0.15, M1_AGI_DISCOVERY: 0.25 },
      },
    ],
  },
  W0: {
    worldId: 'W0',
    title: { en: '2026 AGI Miracle', zh: '2026 AGI 速胜' },
    subtitle: {
      en: '2026-12 Falsified Archive · Polymarket Branch Peaked Near ~24%',
      zh: '2026-12 已证伪归档 · Polymarket 曾触及 ~24% 赔率的历史分支',
    },
    horizon: '2025–2026 (Resolved NO)',
    coreThesis: {
      en: 'Post-mortem of a timeline reality just walked past: Polymarket priced "OpenAI announces AGI before 2027" up to ~24% before collapsing toward 0% in Dec 2026, proving benchmark jumps do not auto-solve physical, energy, and multi-month R&D friction.',
      zh: '复盘一条刚刚在现实中坍缩归零的路径：2025–2026 年间预测市场曾给“2027 前宣布实现 AGI”开出最高约 24% 的隐含概率，但推理基准的跃升并未在 2026 年底前自动打通物理实验、能源与长周期科研可靠性。',
    },
    causalSummary: {
      en: 'Polymarket M0 collapsed to near zero by December 2026. Archiving falsified branches gives the multiverse temporal depth—showing what markets overpriced vs. which physical bottlenecks actually governed 2027–2033.',
      zh: 'Polymarket“OpenAI 是否在 2027 年 1 月 1 日前正式宣布实现 AGI”在 2026 年 12 月跌至低个位数并趋近 0%。保留这条已证伪分支，是为了让整个预测树具备时间纵深——看清市场曾经高估了什么、低估了哪些物理摩擦。',
    },
    actors: ['ai-labs', 'geopolitics'],
    timeline: [
      {
        period: { en: '2025 H2 – 2026 Q1 · Peak Singularity Hype', zh: '2025 H2 – 2026 Q1 · 市场狂热预期抬头' },
        headline: {
          en: 'Reasoning models and coding sandboxes push near-term AGI odds to ~24%',
          zh: '推理模型与数学竞赛金牌级表现推高 AGI 近期赔率至 ~24%',
        },
        detail: {
          en: 'Test-time compute scaling and coding benchmark jumps led markets to price a near-term recursive software takeoff before year-end 2026.',
          zh: '随着测试时计算扩展与代码代理在封闭沙盒中接连突破，市场一度认为软件工程的自我改进闭环将在几个季度内触发普遍意义上的 AGI 官方宣告。',
        },
      },
      {
        period: { en: '2026 Q2–Q3 · Physical World Friction', zh: '2026 Q2–Q3 · 物理世界摩擦与定义门槛分歧' },
        headline: {
          en: 'Discrete benchmark wins fail to translate into multi-month physical delivery',
          zh: '实验室“离散基准赢”未能转化为跨月自主工程交付',
        },
        detail: {
          en: 'Real-world deployments exposed error accumulation on long-horizon tasks, slow wet-lab validation cycles, and high inference/power costs.',
          zh: '实际部署暴露出长时程任务误差累积、湿实验物理复现耗时、以及高昂推理/电力成本对规模化替代的制约；各方对“达到 AGI 合同标准”也依然保持高度审慎。',
        },
      },
      {
        period: { en: '2026-12 · Branch Collapse & 7-Year Horizon Opens', zh: '2026-12 · 赔率坍缩与现实时间窗口打开' },
        headline: {
          en: 'M0 contract approaches zero; focus shifts to 2027–2033 real-economy races',
          zh: '2027 年前宣布 AGI 合约逼近归零，竞争焦点转入 2027–2033 实业长跑',
        },
        detail: {
          en: 'No single entity rewrote civilization overnight in 2026—opening the six live 2027–2033 forks driven by grids, lithography, Starship, cell therapy, and public ballots.',
          zh: '2026 年没有发生“单一晚上由单一系统重写一切”的奇点事件。世界得以进入目前星图所展示的 6 条中长期分岔演化：电网、光刻、星舰复用、临床细胞与选举分配将成为未来七年的真正决定性战场。',
        },
      },
    ],
    constraints: [
      {
        label: { en: 'Peak Market Odds', zh: '历史峰值赔率' },
        value: '~24% → 0%',
        implication: {
          en: 'Prediction markets priced a ~1-in-4 chance of an immediate 2026 announcement; physical friction erased it.',
          zh: '市场曾为“2026 年内突然完成奇点跳跃”给出近四分之一的权重，现实证明这是显著的短期时间线高估。',
        },
      },
      {
        label: { en: 'Unbridged Gap', zh: '真正未打通的缺口' },
        value: { en: 'Benchmarks ≠ Closed-Loop Ops', zh: '基准分 ≠ 闭环可靠性' },
        implication: {
          en: 'Winning closed coding/math tests does not equal unattended reliability in factories, grids, or clinics.',
          zh: '在无物理反馈的封闭数学/代码测试集上拿高分，远远不等于能在现实工厂与医院里无人值守闭环运行。',
        },
      },
    ],
    earlyIndicators: [
      {
        signal: {
          en: 'Polymarket M0 contract formally resolves NO on 2026-12-31',
          zh: 'Polymarket M0 合约于 2026-12-31 正式结算为 NO',
        },
        window: '2026-12-31',
        direction: 'confirm',
        threshold: {
          en: 'Completes historical archival of the 2026 miracle branch',
          zh: '标志着“2026 速胜路径”彻底完成历史归档',
        },
      },
    ],
    counterfactuals: [
      {
        label: { en: 'Return to Dec 2026 Bayesian baseline', zh: '回到 2026-12 现实基准，查看当前概率最高的主世界线' },
        description: {
          en: 'Reset all locks and sliders to inspect the current highest-weight branch (W5).',
          zh: '重置为最新市场赔率，查看目前权重最高的现实分岔（W5 杠杆寒冬）。',
        },
        targetWorldId: 'W5',
        patchProbs: null,
      },
      {
        label: { en: 'What if the breakthrough arrives 3 years later via LEO?', zh: '如果奇点没有在 2026 来，但在 2029 年经由轨道节点强行兑现？' },
        description: {
          en: 'Set M1=82%, M4=76%, M6=25% to inspect a delayed off-Earth breakout (W1).',
          zh: '将 M1 调至 82%、M4 调至 76%，观察推迟三年后的穿墙演化（W1）。',
        },
        targetWorldId: 'W1',
        patchProbs: { M1_AGI_DISCOVERY: 0.82, M4_ORBITAL_REUSE: 0.76, M6_PUBLIC_COMPACT: 0.25 },
      },
    ],
  },
};
