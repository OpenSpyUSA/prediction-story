# Prediction Story · 因果贝叶斯平行未来推演引擎 v4.0

> **预测市场（Prediction Market）给出孤立的单一赔率；Prediction Story 把它们连成联合的未来。**

[![Live Demo](https://img.shields.io/badge/在线体验-GitHub_Pages-38BDF8?style=for-the-badge)](https://openspyusa.github.io/prediction-story/?lang=zh)
[![GitHub Stars](https://img.shields.io/github/stars/OpenSpyUSA/prediction-story?style=for-the-badge&color=F5B749)](https://github.com/OpenSpyUSA/prediction-story/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-34D399?style=for-the-badge)](./LICENSE)

**[English](./README.md) · [简体中文](./README.zh-CN.md) · [贡献新推演包](./CONTRIBUTING.md) · [全球传播素材包](./LAUNCH_KIT.md)**

---

![Prediction Story v4.0 观测星图与时间坍缩滑块](docs/assets/preview-en.png)

## 为什么做 Prediction Story？

Polymarket、Metaculus、Kalshi 非常擅长给**孤立的二元问题**定价，但现实世界从不孤立结算：
- 当 **AI 自主科研闭环（`M1`）** 跑通，地面训练与实验算力需求飙升，会直接推高 **电网与变压器硬墙（`M2`）** 的碰撞概率；
- 当地面撞墙叠加 **中美硬脱钩（`M3`）**，资本才会被迫大规模押注 **星舰离地太阳能算力（`M4`）**；
- 一旦 **AI 科研闭环（`M1`）** 在蛋白与细胞工艺上打通，**再生医学破壁（`M5`）** 的先验概率会从 `24%` 跃升至 `55%`。

**他们是 Prediction Market，我们是 Prediction Story。**
本项目基于 6 个核心现实变量构造显式因果有向无环图（DAG），精确枚举全部 $2^6 = 64$ 个原子未来态，并全部锚定在真实企业、国家、硬件物理定量、历史概率走势与可证伪先行指标之上——**不写虚构人物，只做高逻辑精度与艺术级呈现的平行未来推演**。

---

## v4.0 Observatory Artpiece 核心特性

1. **天文台级星图 + 历史演变曲线与未来时间坍缩滑块**
   - 星图内置天文坐标背景与沿曲线流动的概率光粒子，鼠标悬停任意体制或世界线可完整高亮整条因果溯源链，其余非关联支线柔暗退场。
   - **时间坍缩滑块（Time-Collapse Scrubber）**：支持一键时间回放——观看曾高达 `24.0%` 的 `W0 2026 AGI 速胜`（以及 `38.0%` 的 `W0 2026 硬着陆`）如何随历史月份逐步坍缩归零，再到 `NOW`，继续向 `2027 模拟 → 2028 模拟 → 2030 模拟` 推进，直观看到未来不确定性熵 $H(W)$ 收敛与低概率支线剪枝。

2. **三大真实世界双语推演包（`src/packs/`）**
   - **AI · 电网与太空（`2026–2033`）**：`M1–M6`
   - **2028 美国大选、AI 就业冲击与美债危机（`2027–2032`）**：`P1–P6`
   - **芯片卡口与台海博弈（`2027–2031`）**：`S1–S6`

3. **21 篇「来自该世界线的未来切片（Artifacts from the Future）」**
   - 零虚构人物，但为每一条平行世界（共 21 个分支）撰写了拟真体制文献切片（《经济学人》、FOMC 议息纪要、台积电运营季报、FERC 电网紧急通告、BIS 出口执法公报），并支持一键**复制文献切片**与**复制 Markdown 纪实**。

![未来体制文献切片](docs/assets/artifact-dossier-en.png)

4. **病毒式三方盲测：「你 vs. 好友 vs. 预测市场」**
   - 在 **You vs. Market** 完成 6 项概率校准后，可生成**好友盲测挑战链接**（`?ch=昵称|...`，隐藏你的答案直至好友提交）：揭晓你们两人的 **KL 散度分歧（bits）**、谁更贴近市场共识，并导出三方并排 `1200×630` 对比战报卡 PNG。

![You vs. Friend vs. Market 三方盲测战报](docs/assets/vs-market-en.png)

5. **交互式因果拓扑与实时 CPT 编辑器（`实证与模型审计`）**
   - 点击交互式 SVG 因果图中的任意完整标签节点，直接拖动根节点先验或条件概率表（`CAUSAL_CPT`），修改结果也完整编码进 `?cpt=...` 可分享直链。

![交互式因果拓扑与 CPT 编辑器](docs/assets/dag-audit-en.png)

6. **每日历史归档（`public/markets-history.json`）与 `LIVE / LIVE REF` 隔离**
   - GitHub Actions 每 6 小时自动抓取三大推演包实盘信号写入 `public/markets-live.json` 并按 UTC 日期沉淀历史档案 `public/markets-history.json`。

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
npm test          # 19 项单元测试（三推演包守恒、时间演变坍缩、CPT 覆盖、三方 KL 对决与直链编解码）
npm run build     # 生产构建
npm run sync-markets
```

欢迎 Fork 本仓库并在 `src/packs/` 下提交你自己的主题推演包。详细规范见 [CONTRIBUTING.md](./CONTRIBUTING.md)。
