# Contributing a Story Pack to Prediction Story

Prediction Story separates the **64-State Bayesian Multiverse Engine** (`src/engine/`) from **Domain Story Packs** (`src/packs/`). Anyone can build and PR a new real-world forecasting pack in ~15 minutes.

## Ideas for High-Impact Story Packs

- **2028 US Election & Fiscal Regimes** (Deficit, Tariffs, Fed Independence, AI Labor Tax, Tech Antitrust, Sovereign Debt)
- **Taiwan Strait & Global Semiconductor Supply Chains** (Sanctions, Fab Diversification, Energy Blockades, Allied Deterrence)
- **Energy, Fusion & Climate Engineering** (SMRs, Grid Storage, Stratospheric Aerosol Injection, Carbon Border Adjustments)
- **Longevity & Biotech Policy** (In-Vivo Editing, Xenotransplantation, FDA Accelerated Pathways, Payer Solvency)

## Pack Directory Structure

Create a new directory `src/packs/<your-pack-id>/`:

```text
src/packs/your-pack-id/
├── manifest.js       # Pack ID, bilingual title, version, author
├── markets.json      # 6 root/child prediction markets + optional resolved collapsed markets
├── dag.js            # Explicit CPT + deterministic 64-state classification predicate
├── evidence.js       # 8-12 pre-registered empirical sensors with LR+ / LR- Bayes Factors
├── scenarios.js      # Bilingual dossiers: causal timeline, quantitative constraints, early indicators
├── actors.js         # Real-world organizations/states & cross-branch trajectories (no fictional fluff)
└── index.js          # Exports the pack object
```

## Rules for High-Signal Packs

1. **Real-world anchors only**: Cite concrete organizations, institutions, technologies, and physical/financial denominators. Avoid generic sci-fi clichés or fictional characters.
2. **Bilingual `{ en, zh }` fields** (or clear English with optional translations) so global visitors can switch languages seamlessly.
3. **Explicit DAG + Deterministic Partition**: Ensure all 64 atomic states partition cleanly into macro-regimes and leaf worlds with zero arbitrary weighting constants.
4. **Falsifiable Sensors**: Every indicator in `evidence.js` must specify an objective pass/fail threshold and realistic Bayes Factors (`lrConfirm`, `lrFalsify`).
5. **Test & Verify**: Run `npm test && npm run build` before opening your PR.
