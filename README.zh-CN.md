# Prediction Story · 因果贝叶斯平行未来推演引擎

> **Prediction Markets 给你孤立的数字；Prediction Story 算出它们交织而成的平行世界。**

[![Live Demo](https://img.shields.io/badge/在线体验-GitHub_Pages-1652F0?style=for-the-badge)](https://openspyusa.github.io/prediction-story/?lang=zh)
[![GitHub Stars](https://img.shields.io/github/stars/OpenSpyUSA/prediction-story?style=for-the-badge&color=00A83E)](https://github.com/OpenSpyUSA/prediction-story/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-0F172A?style=for-the-badge)](./LICENSE)

**[English](./README.md) · [简体中文](./README.zh-CN.md) · [贡献新推演包](./CONTRIBUTING.md) · [全球传播素材包](./LAUNCH_KIT.md)**

---

![Prediction Story 平行世界盘口](docs/assets/preview-zh.png)

## 分岔悖论（The Bifurcation Paradox）：为什么单看预测市场会看错未来？

打开今天的预测市场看 **2030 年前 AI 跑通自主科研闭环（`M1`）**：市场给出了 **~55%** 的过半胜算。

但如果你把 `M1` 与地面电网变压器硬墙（`M2`）、中美双栈硬脱钩（`M3`）、星舰离地太阳能算力（`M4`）、免排异再生医学（`M5`）以及自动化征税契约（`M6`）放进一张精确守恒的 **64 态因果贝叶斯网络**，一个反直觉的数学结果立刻浮现：

> **哪怕 AI 突破有 55% 的过半概率，2030 年概率最高的第一大单一世界线依然是 `W5：算力杠杆寒冬`（~30.8%）——力压所有技术突破分支。**

**为什么？** 因为技术停滞（`¬M1`，45%）会把概率质量浓缩进仅仅 **2 条退路**（`W5` 算力基建债重估 vs `W6` 可审计合规飞地）；而技术一旦突破（`M1`，55%），却会被物理电网、近地轨道运载与政治分配契约**撕裂成 4 个激烈争夺的平行战场**（`W1–W4`）。

在网页右侧点击 `M1 → YES`，你会亲眼看到 `W5` 瞬间坍缩为 `0.0%`；或者试着锁定下游的 `M5（再生医学破壁）→ YES`，看**反向贝叶斯推断**如何倒推把上游 `M1` 从 **55% 拉升至 73%（+18%）**。

---

## 核心特性

1. **Polymarket 级极简平行世界盘口（默认清爽亮白 + 一键切换暗色模式）**
   - 首屏去繁就简：只保留顶部分类与情景胶囊、**一句话分岔悖论 / 因果联动判定**、**平行世界分岔图**、以及右侧 **6 张红绿 `Yes / No` 驱动事件盘口卡片**，点开任意世界再展开深度纪实与未来文献切片。
   - **纯正 Judea-Pearl 前向与反向因果传播**：点击任意盘口 `Yes` 或 `No` 即刻触发正反向贝叶斯推断与涨跌幅（`Δ`）联动。

2. **历史坍缩回放 × 按合约到期日结算的时间滑块（`src/engine/timeline.js`）**
   - 向左回溯 `2025-11 → NOW`：看曾达 `24.0%` 的 `W0 2026 AGI 速胜`（及 `38.0%` 的 `W0 2026 硬着陆衰退`）如何随月份一步步坍缩归零；
   - 向右推演 `2028 结算门 → 2029 结算门 → 2031 终局门`：摒弃拍脑袋的指数放大，严格按每个预测市场真实的 **`resolutionDate`（到期结算日）** 沿最高后验（MAP）执行顺序贝叶斯条件锁定，量化每一道时间门消除多少不确定性熵 $H(W)$。

3. **三大真实世界双语推演包 + 21 篇「未来体制文献切片」**
   - 内置 **AI · 电网与太空（2026–2033）**、**2028 美国大选与美债危机（2027–2032）**、**芯片卡口与台海博弈（2027–2031）**；
   - 零虚构人物，每条分支附带《经济学人》、FOMC 议息纪要、FERC 电网调度指令、台积电季报、BIS 出口执法通告等拟真未来档案切片，支持一键复制切片或 Markdown。

![未来体制文献切片](docs/assets/artifact-dossier-en.png)

4. **「你 vs. 好友 vs. 市场」三方盲测挑战（`YouVsMarketModal.jsx`）**
   - 60 秒填完 6 项先验概率，算出你与市场共识的 **KL 散度（bits）**，并一键生成**好友盲测挑战链接（`?ch=昵称|...`）**——对方交卷前看不到你的赔率，交卷即揭晓两人分歧度、谁更贴近市场，并导出 `1200×630` 三方彩条对比战报 PNG。

![You vs. Friend vs. Market 三方盲测战报](docs/assets/vs-market-en.png)

5. **零黑箱交互式因果 DAG + 可分享 CPT 直链（`Sensors & Audit`）**
   - 不认同模型的条件概率？点击 DAG 图任意完整标签节点直接拖改 `CAUSAL_CPT`，修改结果完整编码进 `?cpt=...` 直链；GitHub Actions 每 6 小时同步多源盘口并沉淀 `public/markets-history.json` 每日档案。

![交互式因果拓扑与 CPT 编辑器](docs/assets/dag-audit-en.png)

---

## 本地运行与测试

```bash
git clone https://github.com/OpenSpyUSA/prediction-story.git
cd prediction-story
npm install
npm run dev
```

浏览器打开 `http://127.0.0.1:5179/?lang=zh`。

```bash
npm test          # 20 项单元测试（纯前向传播、到期日结算门守恒、CPT 覆盖、三方 KL 对决与直链校验）
npm run build     # 生产构建
npm run sync-markets
```

欢迎 Fork 并在 `src/packs/` 下提交你自己的主题推演包，详见 [CONTRIBUTING.md](./CONTRIBUTING.md)。
