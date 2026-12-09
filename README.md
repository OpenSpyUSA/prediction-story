# Prediction Story

> **Prediction markets give you isolated odds. Prediction Story computes the joint future.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-38BDF8?style=for-the-badge)](https://openspyusa.github.io/prediction-story/)
[![GitHub Stars](https://img.shields.io/github/stars/OpenSpyUSA/prediction-story?style=for-the-badge&color=F5B749)](https://github.com/OpenSpyUSA/prediction-story/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-34D399?style=for-the-badge)](./LICENSE)

**[English](./README.md) · [简体中文](./README.zh-CN.md) · [Contributing a Story Pack](./CONTRIBUTING.md) · [Launch Kit](./LAUNCH_KIT.md)**

---

![Prediction Story v3.0 64-State Bayesian Multiverse](docs/assets/preview-en.png)

## Why Prediction Story?

**Prediction markets** (Polymarket, Metaculus, Kalshi) are incredible at pricing **isolated binary questions**:
- *"Will AI cross autonomous R&D loops before 2030?"*
- *"Will the 2028 US Election & 10Y Treasury term premium trigger a Fed pivot?"*
- *"How do Taiwan Strait chokepoints, EUV independence, and non-Taiwan fabs re-weight global compute?"*

**The problem:** Reality doesn't resolve questions one by one in a vacuum. When AI R&D speeds up (`M1`), terrestrial power grid bottlenecks (`M2`) intensify; when grids bottleneck under US–China decoupling (`M3`), capital floods into orbital compute (`M4`); and if `M1` solves protein/scaffold loops, regenerative medicine (`M5`) jumps from 24% to 55%.

**They are Prediction Market. We are Prediction Story.**
Instead of staring at disconnected odds, Prediction Story connects live market priors into a **pack-agnostic 64-state Causal Bayesian Network**, enumerating every joint future ($2^6 = 64$ atomic worlds) across **3 built-in real-world Story Packs** and mapping them to falsifiable scenarios, quantitative physical constraints, and real actors.

| Dimension | Prediction Market | Prediction Story v3.0 |
| :--- | :--- | :--- |
| **Unit of output** | Isolated `YES/NO` contract prices | **Joint world-line distribution** across 64 atomic states ($\Sigma = 100\%$) |
| **Story Packs** | Single question silo | **3 Bilingual Packs**: `AI & Space (2026–2033)`, `2028 US Election & Bonds`, `Taiwan Strait & Chips` |
| **Causal coupling** | Independent order books | **Editable Causal DAG & CPT** — locking `M5=YES` updates `P(M1)` backwards |
| **Personal Duel** | None | **You vs. Market**: 60s calibration quiz + **KL divergence** verdict + `1200×630` duel card |
| **Empirical updates** | Wait for settlement | **Pre-registered 2027–2028 sensors** (`E01`–`E12`) with explicit Bayes Factors (`LR+` / `LR-`) |
| **Feed hygiene** | Noisy proxy odds mixed together | **Strict `LIVE` vs `LIVE REF` split**: narrow proxies display live telemetry without distorting structural priors |

---

## Core Capabilities

1. **Three Built-In Real-World Story Packs (`src/packs/`)**
   - **Pack 1 — AI, Energy, Space & Bio-Regeneration (`2026–2033`)**: Tracks compute scaling, HV transformer walls, US–China tech decoupling, Starship orbital arrays, immune-evasive cell/organ regeneration, and automated-capital compacts (`W0`–`W6`).
   - **Pack 2 — 2028 US Election, AI Labor Shock & Treasury Crisis (`2027–2032`)**: Connects white-collar AI displacement (`P1`), tariff inflation (`P2`), 10Y Treasury term-premium spikes (`P3`), 2028 electoral sweep (`P4`), Fed yield/QE pivots (`P5`), and compute-capital taxation (`P6`).
   - **Pack 3 — Silicon & Strait Chokepoints (`2027–2031`)**: Models Taiwan Strait shipping/blockade shock (`S1`), domestic DUV/EUV lithography breakthroughs (`S2`), Arizona/Japan/EU fab relocation (`S3`), bilateral export embargoes (`S4`), gallium/rare-earth refinement shocks (`S5`), and crisis deterrence (`S6`).

2. **You vs. Market Calibration Duel (`src/components/YouVsMarketModal.jsx`)**
   - Answer 6 fast probability prompts for the active pack and compute your **exact KL divergence (in bits)** against prediction-market consensus (`Aligned Forecaster`, `Focused Contrarian`, `High-Conviction Maverick`, or `Tail-Risk Challenger`).
   - Highlights your single **Biggest Bet Gap**, your **Biggest World-Line Shift**, generates a **1200×630 comparison PNG**, and lets you apply your priors straight to the Star-Map.

![You vs. Prediction Market Duel](docs/assets/vs-market-en.png)

3. **Exact 64-State Causal Bayesian Engine + Live Dispatch (`src/engine/bayesian.js`)**
   - **Forward & Backward Conditioning**: Lock any node `YES` or `NO` and watch incompatible branches dynamically collapse (`0.0% · EXCLUDED`) directly on the animated Star-Map.
   - **Minimum-KL Sliders (IPF)** + **Live Dispatch**: Every slider drag, lock, or sensor toggle updates the Star-Map probability flow lines and an Economist-style real-time narrative summary above the chart.

4. **Interactive Causal DAG & Live CPT Editor (`Sensors & Audit`)**
   - Click any variable (`M1`–`M6`, `P1`–`P6`, `S1`–`S6`) directly inside the interactive SVG DAG to edit root priors or conditional probability table rows (`CAUSAL_CPT`) and inspect live posterior shifts + Top-10 atomic states.

![Causal DAG & Live CPT Editor](docs/assets/dag-audit-en.png)

5. **Multi-Pack Automated Live Sync (`LIVE` vs `LIVE REF`)**
   - Every 6 hours, `.github/workflows/sync-markets.yml` probes upstream prediction markets across all 3 packs and writes `public/markets-live.json`.
   - Direct semantic matches update structural priors cleanly (`LIVE`); narrower proxy contracts surface transparently as `LIVE REF` without distorting broader priors.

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
