# Prediction Story · 因果贝叶斯平行未来推演引擎 v3.0

> **预测市场（Prediction Market）给出孤立的单一赔率；Prediction Story 把它们连成联合的未来。**

[![Live Demo](https://img.shields.io/badge/在线体验-GitHub_Pages-38BDF8?style=for-the-badge)](https://openspyusa.github.io/prediction-story/?lang=zh)
[![GitHub Stars](https://img.shields.io/github/stars/OpenSpyUSA/prediction-story?style=for-the-badge&color=F5B749)](https://github.com/OpenSpyUSA/prediction-story/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-34D399?style=for-the-badge)](./LICENSE)

**[English](./README.md) · [简体中文](./README.zh-CN.md) · [贡献新推演包](./CONTRIBUTING.md) · [全球传播素材包](./LAUNCH_KIT.md)**

---

![Prediction Story v3.0 64 态因果贝叶斯星图](docs/assets/preview-en.png)

## 为什么做 Prediction Story？

Polymarket、Metaculus、Kalshi 非常擅长给**孤立的二元问题**定价，但现实世界从不孤立结算：
- 当 **AI 自主科研闭环（`M1`）** 跑通，地面训练与实验算力需求飙升，会直接推高 **电网与变压器硬墙（`M2`）** 的碰撞概率；
- 当地面撞墙叠加 **中美硬脱钩（`M3`）**，资本才会被迫大规模押注 **星舰离地太阳能算力（`M4`）**；
- 一旦 **AI 科研闭环（`M1`）** 在蛋白与细胞工艺上打通，**再生医学破壁（`M5`）** 的先验概率会从 `24%` 跃升至 `55%`。

**他们是 Prediction Market，我们是 Prediction Story。**
本项目基于 6 个核心现实变量构造显式因果有向无环图（DAG），精确枚举全部 $2^6 = 64$ 个原子未来态，并全部锚定在真实企业、国家、硬件物理定量与可证伪先行指标之上——**不写虚构人物，只做高逻辑精度的平行未来推演**。

---

## v3.0 核心特性

1. **三大真实世界双语推演包（`src/packs/`）**
   - **AI · 电网与太空（`2026–2033`）**：AI 自主科研、电网变压器瓶颈、中美脱钩、星舰离地算力、免排异再生医学与自动化分配契约（`M1`–`M6`）。
   - **2028 美国大选、AI 就业冲击与美债危机（`2027–2032`）**：白领 AI 替代、关税粘性通胀、10 年期美债期限溢价、2028 选举格局、美联储转向与算力资本税（`P1`–`P6`）。
   - **芯片卡口与台海博弈（`2027–2031`）**：海峡航运危机、国产光刻突破、非台先进制程迁移、双边禁运、关键矿产管控与危机威慑护栏（`S1`–`S6`）。

2. **「对决市场 · You vs. Market」60 秒校准战报**
   - 亲手给出你的 6 项先验判断，系统即时计算你与市场共识之间的 **KL 散度分歧（bits）**、预测人格画像，并指出你的**最大分歧筹码**与**最大世界线偏移**。
   - 一键生成 **1200×630 对决对比卡 PNG**、带完整状态参数的直链，并可将你的判断直接应用到星图。

![You vs. Market 校准对决卡](docs/assets/vs-market-en.png)

3. **交互式因果拓扑与实时 CPT 编辑器（`实证与模型审计`）**
   - 点击交互式 SVG 因果图中的任意节点（`M1`–`M6` / `P1`–`P6` / `S1`–`S6`），直接拖动根节点先验或条件概率表（`CAUSAL_CPT`）权重，观察全部 64 态原子分布与主线排名的实时重算。

![交互式因果拓扑与 CPT 编辑器](docs/assets/dag-audit-en.png)

4. **实时推演简报（Live Dispatch）与概率流动星图**
   - 每次锁定 `YES / NO`、触发实证传感器（`已证实 ↑` / `已证伪 ↓`）或编辑 CPT，星图上方实时生成经济学人风格的动态叙事简报，星图连线按概率权重流动显影。

5. **`LIVE` 与 `LIVE REF` 透明口径隔离**
   - GitHub Actions 每 6 小时自动同步三大推演包的多源预测市场信号写入 `public/markets-live.json`：语义完全对齐的实盘（`LIVE`）更新模型先验；窄范围代理合约透明展示为 `LIVE REF`，绝不扭曲综合先验基准。

---

## 本地运行

```bash
git clone https://github.com/OpenSpyUSA/prediction-story.git
cd prediction-story
npm install
npm run dev
```

浏览器打开 `http://127.0.0.1:5179/?lang=zh`。

### 测试与构建

```bash
npm test          # 运行 16 项多推演包 64 态贝叶斯、CPT 覆盖、KL 对决与直链测试
npm run build     # 生产构建
npm run sync-markets
```

欢迎 Fork 本仓库并在 `src/packs/` 下提交你自己的主题推演包。详细规范见 [CONTRIBUTING.md](./CONTRIBUTING.md)。
