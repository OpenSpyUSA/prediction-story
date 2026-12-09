# Prediction Story

> **Prediction markets give you isolated odds. Prediction Story computes the joint future.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-38BDF8?style=for-the-badge)](https://openspyusa.github.io/prediction-story/)
[![GitHub Stars](https://img.shields.io/github/stars/OpenSpyUSA/prediction-story?style=for-the-badge&color=F5B749)](https://github.com/OpenSpyUSA/prediction-story/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-34D399?style=for-the-badge)](./LICENSE)

**[English](./README.md) · [简体中文](./README.zh-CN.md) · [Contributing a Story Pack](./CONTRIBUTING.md) · [Launch Kit](./LAUNCH_KIT.md)**

---

![Prediction Story v4.0 Observatory Star-Map & Time-Collapse Scrubber](docs/assets/preview-en.png)

## Why Prediction Story?

**Prediction markets** (Polymarket, Metaculus, Kalshi) are incredible at pricing **isolated binary questions**:
- *"Will AI cross autonomous R&D loops before 2030?"*
- *"Will the 2028 US Election & 10Y Treasury term premium trigger a Fed pivot?"*
- *"How do Taiwan Strait chokepoints, EUV independence, and non-Taiwan fabs re-weight global compute?"*

**The problem:** Reality doesn't resolve questions one by one in a vacuum. When AI R&D speeds up (`M1`), terrestrial power grid bottlenecks (`M2`) intensify; when grids bottleneck under US–China decoupling (`M3`), capital floods into orbital compute (`M4`); and if `M1` solves protein/scaffold loops, regenerative medicine (`M5`) jumps from 24% to 55%.

**They are Prediction Market. We are Prediction Story.**
Instead of staring at disconnected odds, Prediction Story connects live market priors into a **pack-agnostic 64-state Causal Bayesian Network**, enumerating every joint future ($2^6 = 64$ atomic worlds) across **3 built-in real-world Story Packs** and mapping them to falsifiable scenarios, historical evolution curves, primary-document artifacts from the future, quantitative physical constraints, and real actors.

| Dimension | Prediction Market | Prediction Story v4.0 |
| :--- | :--- | :--- |
| **Unit of output** | Isolated `YES/NO` contract prices | **Joint world-line distribution** across 64 atomic states ($\Sigma = 100\%$) |
| **Observatory Star-Map** | Static order-book tables | **Astronomical coordinate canvas**, luminous probability particles & full-lineage hover focus |
| **Time Dimension** | Single point-in-time odds | **Probability Evolution & Time-Collapse Scrubber** (`2025-11` W0 decay → `NOW` → `2030 Sim`) |
| **Future Realism** | Dry probabilities only | **21 Institutional Artifacts from the Future** (*The Economist*, *FOMC*, *TSMC*, *FERC*) |
| **Social Duel** | None | **You vs. Friend vs. Market** 3-way blind challenge + KL divergence + `1200×630` PNG |
| **Feed hygiene** | Noisy proxy odds mixed together | **Strict `LIVE` vs `LIVE REF` split** + daily `public/markets-history.json` archive |

---

## Core Capabilities

1. **Observatory Artpiece Star-Map + Time-Collapse Scrubber (`src/engine/timeline.js`)**
   - Watch historical falsified branches (e.g., `W0 2026 AGI Miracle` peaking at `24.0%`, `W0 2026 Hard Landing` at `38.0%`) decay smoothly to `0.0%`, replay `NOW`, and simulate future evidence accumulation (`2027 Sim` → `2028 Sim` → `2030 Sim`) with strict Bayesian conservation (`Σ = 100%`).
   - Animated light-particles travel proportionally to edge weight along the astronomical Bezier graph; hovering any Regime or World illuminates its causal lineage across the observatory.

2. **Three Built-In Real-World Story Packs (`src/packs/`)**
   - **Pack 1 — AI, Energy, Space & Bio-Regeneration (`2026–2033`)**: Tracks compute scaling, HV transformer walls, US–China tech decoupling, Starship orbital arrays, immune-evasive cell/organ regeneration, and automated-capital compacts (`W0`–`W6`).
   - **Pack 2 — 2028 US Election, AI Labor Shock & Treasury Crisis (`2027–2032`)**: Connects white-collar AI displacement (`P1`), tariff inflation (`P2`), 10Y Treasury term-premium spikes (`P3`), 2028 electoral sweep (`P4`), Fed yield/QE pivots (`P5`), and compute-capital taxation (`P6`).
   - **Pack 3 — Silicon & Strait Chokepoints (`2027–2031`)**: Models Taiwan Strait shipping/blockade shock (`S1`), domestic DUV/EUV lithography breakthroughs (`S2`), Arizona/Japan/EU fab relocation (`S3`), bilateral export embargoes (`S4`), gallium/rare-earth refinement shocks (`S5`), and crisis deterrence (`S6`).

3. **21 "Artifacts from the Future" in World Dossiers (`ScenarioDossier.jsx`)**
   - Zero fictional characters—every branch carries a simulated institutional dispatch (*SpaceX / FCC Docket & The Economist*, *FOMC Policy Minutes*, *TSMC Investor Dispatch*, *FERC Bulk-Power Bulletin*, *BIS Export Enforcement Notice*) plus one-click **Copy Excerpt** and **Copy Markdown**.

![Future Institutional Artifact Dossier](docs/assets/artifact-dossier-en.png)

4. **Viral "You vs. Friend vs. Market" 3-Way Blind Challenge (`YouVsMarketModal.jsx`)**
   - Answer 6 rapid probability prompts, compute your **exact KL divergence (bits)** vs. market consensus, and copy a **Blind Challenge Link** (`?ch=Name|...`) hiding your odds until your friend submits—revealing a 3-way verdict (`Amber = You`, `Violet = Friend`, `Slate = Market`) and a `1200×630` comparison PNG.

![You vs. Friend vs. Market 3-Way Duel](docs/assets/vs-market-en.png)

5. **Interactive Causal DAG, Live CPT Editor & Custom CPT Permalinks (`Sensors & Audit`)**
   - Click any variable (`M1`–`M6`, `P1`–`P6`, `S1`–`S6`) directly inside the interactive SVG DAG to edit root priors or conditional probability table rows (`CAUSAL_CPT`), share `?cpt=...` permalinks, and inspect Top-10 atomic states.

![Causal DAG & Live CPT Editor](docs/assets/dag-audit-en.png)

6. **Multi-Pack Automated Live Sync & Daily Trend Archive (`sync-markets.mjs`)**
   - Every 6 hours, `.github/workflows/sync-markets.yml` probes upstream prediction markets across all 3 packs, writes `public/markets-live.json`, and appends daily snapshots into `public/markets-history.json`. Direct semantic matches update structural priors cleanly (`LIVE`); narrower proxy contracts surface transparently as `LIVE REF`.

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
