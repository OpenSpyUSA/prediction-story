# Prediction Story · 因果贝叶斯平行未来推演引擎

> **预测市场（Prediction Market）给出孤立的单一赔率；Prediction Story 把它们连成联合的未来。**

[![Live Demo](https://img.shields.io/badge/在线体验-GitHub_Pages-38BDF8?style=for-the-badge)](https://openspyusa.github.io/prediction-story/?lang=zh)
[![GitHub Stars](https://img.shields.io/github/stars/OpenSpyUSA/prediction-story?style=for-the-badge&color=F5B749)](https://github.com/OpenSpyUSA/prediction-story/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-34D399?style=for-the-badge)](./LICENSE)

**[English](./README.md) · [简体中文](./README.zh-CN.md) · [贡献新推演包](./CONTRIBUTING.md) · [全球传播素材包](./LAUNCH_KIT.md)**

---

![Prediction Story 64 态因果贝叶斯星图](docs/assets/preview-en.png)

## 为什么做 Prediction Story？

Polymarket、Metaculus、Kalshi 非常擅长给**孤立的二元问题**定价，但现实世界从不孤立结算：
- 当 **AI 自主科研闭环（`M1`）** 跑通，地面训练与实验算力需求飙升，会直接推高 **电网与变压器硬墙（`M2`）** 的碰撞概率；
- 当地面撞墙叠加 **中美硬脱钩（`M3`）**，资本才会被迫大规模押注 **星舰离地太阳能算力（`M4`）**；
- 一旦 **AI 科研闭环（`M1`）** 在蛋白与细胞工艺上打通，**再生医学破壁（`M5`）** 的先验概率会从 `24%` 跃升至 `55%`。

**他们是 Prediction Market，我们是 Prediction Story。**
本项目基于 6 个核心现实变量构造显式因果有向无环图（DAG），精确枚举全部 $2^6 = 64$ 个原子未来态，并全部锚定在真实企业、国家、硬件物理定量与 2027–2028 可证伪先行指标之上——**不写虚构人物，只做高逻辑精度的平行未来推演**。

---

## 核心特性

- **64 态精确因果贝叶斯网络**：支持点击任意变量 `YES / NO` 硬锁定触发正反向贝叶斯条件推断（例如锁定 `M1=YES`，`W5/W6` 即时在星图上动态坍缩为 `0.0% · 事实排除`；锁定 `M5=YES`，反向把 `P(M1)` 从 `58%` 推升至 `76%`）；拖动滑块时通过最小 KL 散度 IPF 保持因果联动。
- **12 条 2027–2028 预登记实证传感器**：可一键标记 `已证实 ↑` 或 `已证伪 ↓`，通过显式似然比（Bayes Factor）实时修正全部 64 态分布。
- **互信息敏感度排序 $I(W; M_i)$ & 4 项跨分桶联合风险**：直接量化当前最该紧盯哪一个变量，以及诸如 `P(M1 ∧ M2 ∧ M3)` 复合撞墙风险的精确联合概率。
- **零黑箱审计台**：完整公开 `CAUSAL_CPT` 全部条件概率表与当前 Top-10 最高概率原子世界态。
- **天然适配社交传播**：支持**完整状态 URL 直链分享**、**1200×630 高清分享卡 PNG 一键导出**、以及一键生成 X（Twitter）推文。
- **全自动云端同步**：GitHub Actions 每 6 小时自动抓取 Polymarket / Metaculus 赔率并重新构建发布到 GitHub Pages。

---

## 本地运行

```bash
git clone https://github.com/OpenSpyUSA/prediction-story.git
cd prediction-story
npm install
npm run dev
```

浏览器打开 `http://127.0.0.1:5179/?lang=zh`。

欢迎 Fork 本仓库并在 `src/packs/` 下提交你自己的主题推演包（如美股宏观、全球选举、地缘供应链或能源矿产）。详细规范见 [CONTRIBUTING.md](./CONTRIBUTING.md)。
