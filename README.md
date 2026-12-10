# Prediction Story

> **Prediction markets give you isolated odds. Prediction Story computes the joint future.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-1652F0?style=for-the-badge)](https://openspyusa.github.io/prediction-story/)
[![GitHub Stars](https://img.shields.io/github/stars/OpenSpyUSA/prediction-story?style=for-the-badge&color=00A83E)](https://github.com/OpenSpyUSA/prediction-story/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-0F172A?style=for-the-badge)](./LICENSE)

**[English](./README.md) · [简体中文](./README.zh-CN.md) · [Contributing a Story Pack](./CONTRIBUTING.md) · [Launch Kit](./LAUNCH_KIT.md)**

---

![Prediction Story Parallel World Markets](docs/assets/preview-en.png)

## The Bifurcation Paradox: Why Isolated Odds Mislead You

Open Polymarket, Metaculus, or Manifold today and look at **Autonomous AI R&D before 2030 (`M1`)**: markets give it a **~55% majority chance**.

Yet if you wire `M1` together with terrestrial power-grid bottlenecks (`M2`), US–China decoupling (`M3`), Starship orbital arrays (`M4`), regenerative medicine (`M5`), and compute-tax compacts (`M6`) inside an exact **64-state Causal Bayesian Network**, something counter-intuitive happens:

> **Even when AI R&D has a 55% edge, the #1 single most probable world in 2030 is still *W5: The Capex Winter* (~30.8%)—beating every single breakthrough timeline.**

**Why?** Because technological stagnation (`¬M1`, 45%) funnels probability mass into just **2 outcomes** (`W5` debt repricing vs. `W6` regulated enclaves), whereas an AI breakthrough (`M1`, 55%) **splinters across 4 violently different physical and political choke points** (`W1` Orbital Concession, `W2` Compute Compact, `W3` Switchboard Grid War, `W4` Stratified Regeneration).

**Prediction markets price isolated numbers. Prediction Story computes the parallel worlds they actually imply.**
Lock `M1 → YES` on the console and watch `W5` collapse to `0.0%` instantaneously; or lock downstream `M5 (Bio-Regeneration) → YES` and watch **Backward Bayesian Inference** force upstream `M1` from **55% → 73% (+18%)**.

| Dimension | Prediction Market | Prediction Story |
| :--- | :--- | :--- |
| **Output** | Isolated `YES/NO` contract prices | **Joint 64-state distribution** ($\Sigma = 100\%$) across 3 real-world Story Packs |
| **Causal Math** | Disconnected order books | **Pure Judea-Pearl DAG** — forward & backward conditioning + editable `CAUSAL_CPT` |
| **Time Axis** | Point-in-time snapshot | **Historical W0 Collapse Replay (`2025-11 → NOW`) + Date-Gated MAP Resolution (`2028 → 2031`)** |
| **Future Realism** | Dry tickers | **21 Institutional Artifacts from the Future** (*The Economist*, *FOMC*, *TSMC*, *FERC*) |
| **Social Hook** | None | **You vs. Friend vs. Market** 3-way blind challenge (`?ch=...`) + KL divergence + `1200×630` PNG |
| **Data Hygiene** | Noisy proxies lumped together | **Strict `LIVE` vs `LIVE REF` split** + daily `public/markets-history.json` archive |

---

## Core Capabilities

1. **Polymarket-Style Parallel World Map & Yes/No Conditioning (`Light` + `Dark` Modes)**
   - Crisp light-first market UI with 1-click `Yes` / `No` contract conditioning pills, instant `Δ` causal shockwave badges, full causal lineage hover illumination, and 1-click Slate-Navy Dark Mode toggle.
   - Replay how falsified 2026 branches (`W0 2026 AGI Miracle` peaking at `24.0%`, `W0 2026 Hard Landing` at `38.0%`) decayed to `0.0%` by December 2026, or step through **Date-Gated MAP Resolution Gates** (`2028 Gate → 2029 Gate → 2031 Resolved`) where variables settle chronologically by their real `resolutionDate` via exact Bayesian conditioning (`src/engine/timeline.js`).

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
