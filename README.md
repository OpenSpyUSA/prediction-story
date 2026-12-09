# Prediction Story

> **Prediction markets give you isolated odds. Prediction Story computes the joint future.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-38BDF8?style=for-the-badge)](https://openspyusa.github.io/prediction-story/)
[![GitHub Stars](https://img.shields.io/github/stars/OpenSpyUSA/prediction-story?style=for-the-badge&color=F5B749)](https://github.com/OpenSpyUSA/prediction-story/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-34D399?style=for-the-badge)](./LICENSE)

**[English](./README.md) · [简体中文](./README.zh-CN.md) · [Contributing a Story Pack](./CONTRIBUTING.md) · [Launch Kit](./LAUNCH_KIT.md)**

---

![Prediction Story 64-State Bayesian Multiverse](docs/assets/preview-en.png)

## Why Prediction Story?

**Prediction markets** (Polymarket, Metaculus, Kalshi) are incredible at pricing **isolated binary questions**:
- *"Will AI cross autonomous R&D loops before 2030?"*
- *"Will the US & China sign an AGI accord by 2030?"*
- *"Will Starship achieve in-orbit propellant transfer?"*

**The problem:** Reality doesn't resolve questions one by one in a vacuum. When AI R&D speeds up (`M1`), terrestrial power grid bottlenecks (`M2`) intensify; when grids bottleneck under US–China decoupling (`M3`), capital floods into orbital compute (`M4`); and if `M1` solves protein/scaffold loops, regenerative medicine (`M5`) jumps from 24% to 55%.

**They are Prediction Market. We are Prediction Story.**
Instead of staring at disconnected odds, Prediction Story connects live market priors into a **64-state Causal Bayesian Network**, enumerating every joint future ($2^6 = 64$ atomic worlds) and mapping them to falsifiable, real-world scenarios, quantitative physical constraints, and real actors.

| Dimension | Prediction Market | Prediction Story |
| :--- | :--- | :--- |
| **Unit of output** | Isolated `YES/NO` contract prices | **Joint world-line distribution** across 64 atomic states ($\Sigma = 100\%$) |
| **Causal coupling** | Mostly independent order books | **Explicit DAG & CPT** — locking `M5=YES` updates `P(M1)` backwards |
| **Empirical updates** | Wait for final contract settlement | **12 pre-registered 2027–2028 sensors** with explicit Bayes Factors (`LR+` / `LR-`) |
| **Sensitivity** | Hard to tell which variable matters most | **Shannon Mutual Information $I(W; M_i)$** ranks the #1 fork driver live |
| **Output** | Ticker chart | **Shareable permalinks + 1200×630 forecast cards + real-actor trajectories** |

---

## Core Capabilities

1. **Exact 64-State Causal Bayesian Engine (`src/engine/bayesian.js`)**
   - Enumerates all $2^6 = 64$ binary combinations across 6 core forks (`M1` AI R&D loop, `M2` Grid & thermal wall, `M3` US–China hard decoupling, `M4` Starship reuse & orbital solar, `M5` Immune-evasive bio-regeneration, `M6` Compute tax & public exit compact).
   - **Forward & Backward Conditioning**: Hard-lock any node to `YES` or `NO` and watch downstream & upstream probabilities recompute—even dynamically collapsing impossible branches (`0.0% · EXCLUDED`) directly on the SVG star-map.
   - **Minimum-KL Causal Sliders (IPF)**: Drag any continuous slider via Iterative Proportional Fitting while preserving the causal DAG correlation structure.

2. **Live Empirical Sensors & Transparent Model Audit (`Sensors & Audit`)**
   - Toggle **12 pre-registered 2027–2028 indicators** (`E01`–`E12`) as `Confirmed ↑` or `Falsified ↓` to propagate explicit Bayes Factors across all 64 atomic states.
   - Full auditability: inspect every row of `CAUSAL_CPT` and the **Top-10 highest-probability atomic states** live.

![Causal DAG & 64-State Audit](docs/assets/dag-audit-en.png)

3. **Real-World Dossiers & Real Actors — Zero Fictional Fluff**
   - Every branch (`W1` Orbital Concession, `W2` The Compute Compact, `W3` Switchboard War, `W4` Stratified Regeneration, `W5` The Capex Winter, `W6` Verifiable Enclaves, plus falsified `W0` 2026 AGI Miracle) tracks **real organizations** (DeepMind, OpenAI, Anthropic, ByteDance Seed, ASML, TSMC, NVIDIA, SpaceX, Blackstone/QTS, JPMorgan, US/China/EU/JP/NL/TW/KR) and **hard engineering numbers** (`~2,450 m²/MW` orbital solar, `766–2,420 m²/MW` vacuum radiation cooling, `24–48 mo` transformer lead times, `10/12` islet follow-ups).

4. **Built to Go Viral: Permalinks + 1200×630 PNG Cards**
   - Click **Share** to generate a full-state permalink (`?lang=en&w=W1&lock=M1:1...`) and download a crisp **1200×630 forecast card PNG** ready for X, Hacker News, or newsletters.

![Share Card Modal](docs/assets/share-modal-en.png)

5. **Automated Market Sync via GitHub Actions**
   - Every 6 hours, `.github/workflows/sync-markets.yml` probes Polymarket Gamma & Metaculus APIs (applying `1 - p` inversion on `#39149` treaty odds and CDF interpolation on `#3479` date distributions), caches `public/markets-live.json`, and redeploys GitHub Pages automatically.

---

## Quick Start

```bash
git clone https://github.com/OpenSpyUSA/prediction-story.git
cd prediction-story
npm install
npm run dev
```

Open `http://127.0.0.1:5179/` (append `?lang=en` or `?lang=zh` to force language).

### Run Tests & Sync Markets

```bash
# Run 64-state Bayesian & permalink test suite
npm test

# Production build
npm run build

# Probe Polymarket / Metaculus live odds (optional METACULUS_API_TOKEN)
METACULUS_API_TOKEN=your_token npm run sync-markets
```

---

## Fork & Contribute Your Own Story Pack

Prediction Story is structured around modular **Story Packs** (`src/packs/`). Want to model:
- **US 2028 Election & Macro Fiscal Scenarios**?
- **Taiwan Strait / Energy Chokepoint Supply Chains**?
- **Fusion / Battery / Climate Geoengineering Timelines**?
- **Crypto / Sovereign Debt / Stablecoin Regimes**?

Read **[CONTRIBUTING.md](./CONTRIBUTING.md)** to ship a new bilingual Story Pack in 15 minutes via PR.

---

## Star History & Support

If **Prediction Story** changed how you read prediction markets, please consider giving the repo a ⭐ Star and sharing your favorite conditional world-line!
