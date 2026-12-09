import { describe, it, expect } from 'vitest';
import {
  computeForecastComparison,
  computeThreeWayComparison,
  computeMultiverse,
  getPackDefaultProbs,
} from './probability.js';
import { buildTimelineCatalog } from './timeline.js';
import { DEFAULT_PACK, PACKS } from '../packs/index.js';
import {
  applyInversion,
  parseMetaculusProbability,
  parsePolymarketPrice,
  selectBestManifoldMarket,
} from '../server/marketProxy.js';

const DEFAULT_MARKET_PROBS = getPackDefaultProbs(DEFAULT_PACK);
const EVIDENCE_SENSORS = DEFAULT_PACK.evidenceSensors;

describe('Multi-pack 64-state Bayesian multiverse engine', () => {
  it('conserves probability = 1.0 and strict tree conservation P(Ri) = sum(children) across all 3 packs', () => {
    for (const pack of PACKS) {
      const defaults = getPackDefaultProbs(pack);
      const res = computeMultiverse({}, defaults, { pack });
      const worldSum = res.livingWorlds.reduce((acc, w) => acc + w.probability, 0);
      const regimeSum = res.regimes.reduce((acc, r) => acc + r.probability, 0);

      expect(worldSum).toBeCloseTo(1.0, 9);
      expect(regimeSum).toBeCloseTo(1.0, 9);
      expect(res.collapsedWorld.probability).toBe(0);

      const wMap = Object.fromEntries(res.livingWorlds.map((w) => [w.id, w.probability]));
      const rMap = Object.fromEntries(res.regimes.map((r) => [r.id, r.probability]));

      expect(rMap.R1).toBeCloseTo(wMap.W1 + wMap.W2, 9);
      expect(rMap.R2).toBeCloseTo(wMap.W3 + wMap.W4, 9);
      expect(rMap.R3).toBeCloseTo(wMap.W5 + wMap.W6, 9);
    }
  });

  it('performs forward Bayesian inference and dynamic collapse when M1 is locked YES', () => {
    const baseline = computeMultiverse({}, DEFAULT_MARKET_PROBS, { pack: DEFAULT_PACK });
    const lockedM1 = computeMultiverse({}, DEFAULT_MARKET_PROBS, {
      pack: DEFAULT_PACK,
      locks: { M1_AGI_DISCOVERY: 1 },
    });

    // Forward DAG propagation: locking M1=1 raises M5 (bio regen) from ~42% to 55%
    expect(lockedM1.inputs.M1_AGI_DISCOVERY).toBeCloseTo(1.0, 9);
    expect(lockedM1.inputs.M5_BIO_REGEN).toBeGreaterThan(baseline.inputs.M5_BIO_REGEN + 0.1);
    expect(lockedM1.inputs.M5_BIO_REGEN).toBeCloseTo(0.55, 2);

    // W5 and W6 require ~M1, so both collapse dynamically to 0.0
    const w5 = lockedM1.livingWorlds.find((w) => w.id === 'W5');
    const w6 = lockedM1.livingWorlds.find((w) => w.id === 'W6');
    expect(w5.probability).toBeCloseTo(0, 9);
    expect(w6.probability).toBeCloseTo(0, 9);
    expect(w5.dynamicallyCollapsed).toBe(true);
    expect(w6.dynamicallyCollapsed).toBe(true);
  });

  it('performs backward Bayesian inference when M5=YES is locked', () => {
    const baseline = computeMultiverse({}, DEFAULT_MARKET_PROBS, { pack: DEFAULT_PACK });
    const lockedM5 = computeMultiverse({}, DEFAULT_MARKET_PROBS, {
      pack: DEFAULT_PACK,
      locks: { M5_BIO_REGEN: 1 },
    });

    expect(lockedM5.inputs.M1_AGI_DISCOVERY).toBeGreaterThan(
      baseline.inputs.M1_AGI_DISCOVERY + 0.14
    );
  });

  it('updates posterior probabilities via Bayes factors from empirical sensors across all 3 packs', () => {
    for (const pack of PACKS) {
      const defaults = getPackDefaultProbs(pack);
      const firstSensor = pack.evidenceSensors[0];
      const primaryImpact = firstSensor.impacts[0];

      const baseline = computeMultiverse({}, defaults, { pack, evidenceStates: {} });
      const confirmed = computeMultiverse({}, defaults, {
        pack,
        evidenceStates: { [firstSensor.id]: 'confirmed' },
      });
      const falsified = computeMultiverse({}, defaults, {
        pack,
        evidenceStates: { [firstSensor.id]: 'falsified' },
      });

      if (primaryImpact.lrConfirm > 1) {
        expect(confirmed.inputs[primaryImpact.marketId]).toBeGreaterThan(
          baseline.inputs[primaryImpact.marketId]
        );
      } else {
        expect(confirmed.inputs[primaryImpact.marketId]).toBeLessThan(
          baseline.inputs[primaryImpact.marketId]
        );
      }
      if (primaryImpact.lrFalsify < 1) {
        expect(falsified.inputs[primaryImpact.marketId]).toBeLessThan(
          baseline.inputs[primaryImpact.marketId]
        );
      }
    }
  });

  it('converges IPF What-If slider targets cleanly across all presets in all 3 packs', () => {
    for (const pack of PACKS) {
      const defaults = getPackDefaultProbs(pack);
      for (const preset of pack.presets) {
        const res = computeMultiverse(preset.id === 'baseline' ? {} : preset.probs, defaults, {
          pack,
          locks: preset.locks || {},
        });
        const sum = res.livingWorlds.reduce((acc, w) => acc + w.probability, 0);
        expect(sum).toBeCloseTo(1.0, 9);

        if (preset.id !== 'baseline') {
          for (const [marketId, target] of Object.entries(preset.probs)) {
            if (preset.locks?.[marketId] === undefined) {
              expect(res.inputs[marketId]).toBeCloseTo(target, 2);
            }
          }
        }
      }
    }
  });

  it('supports runtime customCpt root prior and conditional table overrides', () => {
    const baseline = computeMultiverse({}, DEFAULT_MARKET_PROBS, { pack: DEFAULT_PACK });

    const rootOverride = computeMultiverse({}, DEFAULT_MARKET_PROBS, {
      pack: DEFAULT_PACK,
      customCpt: {
        M1_AGI_DISCOVERY: { prior: 0.9 },
      },
    });
    expect(rootOverride.inputs.M1_AGI_DISCOVERY).toBeCloseTo(0.9, 6);
    expect(rootOverride.inputs.M5_BIO_REGEN).toBeGreaterThan(baseline.inputs.M5_BIO_REGEN);

    const childOverride = computeMultiverse({}, DEFAULT_MARKET_PROBS, {
      pack: DEFAULT_PACK,
      customCpt: {
        M5_BIO_REGEN: {
          table: {
            '1': 0.92,
            '0': 0.72,
          },
        },
      },
    });
    expect(childOverride.inputs.M5_BIO_REGEN).toBeGreaterThan(baseline.inputs.M5_BIO_REGEN + 0.15);
    expect(
      childOverride.livingWorlds.reduce((acc, w) => acc + w.probability, 0)
    ).toBeCloseTo(1.0, 9);
  });

  it('computes KL divergence and You vs. Market comparison insights accurately', () => {
    const marketMv = computeMultiverse({}, DEFAULT_MARKET_PROBS, { pack: DEFAULT_PACK });
    const sameCmp = computeForecastComparison(marketMv, marketMv, DEFAULT_PACK);
    expect(sameCmp.klBits).toBeCloseTo(0, 9);

    const userMv = computeMultiverse(
      { M1_AGI_DISCOVERY: 0.9, M4_ORBITAL_REUSE: 0.82 },
      DEFAULT_MARKET_PROBS,
      { pack: DEFAULT_PACK }
    );
    const diffCmp = computeForecastComparison(userMv, marketMv, DEFAULT_PACK);
    expect(diffCmp.klBits).toBeGreaterThan(0.05);
    expect(diffCmp.archetype.label.en).toBeTruthy();
    expect(diffCmp.archetype.label.zh).toBeTruthy();
    expect(diffCmp.biggestDriverGap).not.toBeNull();
    expect(diffCmp.maxWorldShift).not.toBeNull();
  });

  it('computes 3-way head-to-head comparison between You, Friend, and Market', () => {
    const marketMv = computeMultiverse({}, DEFAULT_MARKET_PROBS, { pack: DEFAULT_PACK });
    const userMv = computeMultiverse(
      { M1_AGI_DISCOVERY: 0.9, M4_ORBITAL_REUSE: 0.8 },
      DEFAULT_MARKET_PROBS,
      { pack: DEFAULT_PACK }
    );
    const friendMv = computeMultiverse(
      { M1_AGI_DISCOVERY: 0.35, M2_POWER_WALL: 0.82 },
      DEFAULT_MARKET_PROBS,
      { pack: DEFAULT_PACK }
    );

    const same = computeThreeWayComparison(userMv, userMv, marketMv, DEFAULT_PACK);
    expect(same.klUserFriend).toBeCloseTo(0, 9);

    const three = computeThreeWayComparison(userMv, friendMv, marketMv, DEFAULT_PACK);
    expect(three.klUserFriend).toBeGreaterThan(0.1);
    expect(three.friendGap).not.toBeNull();
    expect(['user', 'friend', 'tie']).toContain(three.closerToMarket);
  });

  it('builds conservation-exact historical and future-simulated timelines across all 3 packs', () => {
    for (const pack of PACKS) {
      const defaults = getPackDefaultProbs(pack);
      const baseMv = computeMultiverse({}, defaults, { pack });
      const catalog = buildTimelineCatalog(pack, [], baseMv);

      const firstHist = catalog.points[0];
      expect(firstHist.kind).toBe('history');
      expect(firstHist.w0Prob).toBeGreaterThan(0);

      for (const pt of catalog.points) {
        const mv = pt.multiverse;
        const livingSum = mv.livingWorlds.reduce((acc, w) => acc + w.probability, 0);
        const w0Prob = mv.collapsedWorld.probability || 0;
        const regimeSum = mv.regimes.reduce((acc, r) => acc + r.probability, 0);

        expect(livingSum + w0Prob).toBeCloseTo(1.0, 7);
        expect(regimeSum).toBeCloseTo(livingSum, 7);

        for (const r of mv.regimes) {
          const childSum = mv.livingWorlds
            .filter((w) => w.regimeId === r.id)
            .reduce((acc, w) => acc + w.probability, 0);
          expect(r.probability).toBeCloseTo(childSum, 7);
        }
      }

      const simFinal = catalog.points.find((p) => p.id === '2031-GATE');
      expect(simFinal).toBeTruthy();
      expect(simFinal.multiverse.entropyBits).toBeLessThan(baseMv.entropyBits);
      expect(simFinal.multiverse.resolvedGateChips.length).toBe(6);
    }
  });

  it('propagates a direct live root shift (M1=0.55) causally down the DAG without stale child pinning', () => {
    const snapshotMv = computeMultiverse({}, {}, { pack: DEFAULT_PACK });
    const liveRootMv = computeMultiverse({}, { M1_AGI_DISCOVERY: 0.55 }, { pack: DEFAULT_PACK });

    expect(liveRootMv.inputs.M1_AGI_DISCOVERY).toBeCloseTo(0.55, 6);
    expect(liveRootMv.inputs.M2_POWER_WALL).toBeLessThan(snapshotMv.inputs.M2_POWER_WALL);
    expect(liveRootMv.inputs.M5_BIO_REGEN).toBeLessThan(snapshotMv.inputs.M5_BIO_REGEN);
    expect(liveRootMv.inputs.M5_BIO_REGEN).toBeCloseTo(0.55 * 0.55 + 0.45 * 0.24, 5);
  });

  it('computes valid mutual information sensitivity and 4 bounded joint forecasts for all packs', () => {
    for (const pack of PACKS) {
      const res = computeMultiverse({}, getPackDefaultProbs(pack), { pack });
      expect(res.sensitivity.length).toBe(6);
      for (const item of res.sensitivity) {
        expect(item.mutualInfoBits).toBeGreaterThanOrEqual(0);
        expect(item.mutualInfoBits).toBeLessThanOrEqual(res.entropyBits + 1e-9);
      }

      expect(res.jointForecasts.length).toBe(4);
      for (const jf of res.jointForecasts) {
        expect(jf.probability).toBeGreaterThanOrEqual(0);
        expect(jf.probability).toBeLessThanOrEqual(1);
      }
    }
  });
});

describe('Market proxy parsers and inversion logic', () => {
  it('inverts Metaculus #39149 treaty signing probability into decoupling probability', () => {
    const treatyPayload = {
      question: {
        type: 'binary',
        aggregations: {
          recency_weighted: { latest: { centers: [0.1] } },
        },
      },
    };
    const raw = parseMetaculusProbability(treatyPayload);
    expect(raw).toBeCloseTo(0.1, 4);
    expect(applyInversion(raw, true)).toBeCloseTo(0.9, 4);
  });

  it('interpolates Metaculus date CDF up to dateCutoff and parses Polymarket prices', () => {
    const datePayload = {
      question: {
        type: 'date',
        scaling: { range_min: 1700000000, range_max: 2000000000 },
        aggregations: {
          recency_weighted: {
            latest: { forecast_values: [0.0, 0.25, 0.5, 0.75, 1.0] },
          },
        },
      },
    };
    const midProb = parseMetaculusProbability(datePayload, {
      dateCutoff: new Date(1850000000 * 1000).toISOString(),
    });
    expect(midProb).toBeCloseTo(0.5, 3);

    const polyPrice = parsePolymarketPrice([{ outcomePrices: '["0.31", "0.69"]' }]);
    expect(polyPrice).toBeCloseTo(0.31, 4);
  });

  it('selects the highest-participation valid binary Manifold market and applies searchInvert', () => {
    const sampleList = [
      {
        question: 'Will AGI arrive before 2026?',
        slug: 'agi-before-2026',
        isResolved: false,
        outcomeType: 'BINARY',
        uniqueBettorCount: 300,
        probability: 0.12,
      },
      {
        question: 'Low liquidity AGI by 2029?',
        slug: 'low-liq-agi-2029',
        isResolved: false,
        outcomeType: 'BINARY',
        uniqueBettorCount: 4,
        probability: 0.45,
      },
      {
        question: 'Will AI achieve general intelligence before 2030?',
        slug: 'ai-general-intelligence-2030',
        isResolved: false,
        outcomeType: 'BINARY',
        uniqueBettorCount: 185,
        probability: 0.62,
        url: 'https://manifold.markets/test/ai-general-intelligence-2030',
      },
    ];

    const picked = selectBestManifoldMarket(sampleList, {
      mustMatch: '(AGI|general intelligence).*(2029|2030)',
      excludeMatch: 'before 2026',
      minBettors: 15,
      searchInvert: false,
    });
    expect(picked).not.toBeNull();
    expect(picked.prob).toBeCloseTo(0.62, 4);
    expect(picked.bettors).toBe(185);

    const inverted = selectBestManifoldMarket(sampleList, {
      mustMatch: '(AGI|general intelligence).*(2029|2030)',
      excludeMatch: 'before 2026',
      minBettors: 15,
      searchInvert: true,
    });
    expect(inverted.prob).toBeCloseTo(0.38, 4);
  });

  it('matches all 6 observed baseline market marginals simultaneously when live direct values shift', () => {
    const shiftedLive = {
      ...DEFAULT_MARKET_PROBS,
      M1_AGI_DISCOVERY: 0.55,
      M5_BIO_REGEN: 0.0952,
      M6_PUBLIC_COMPACT: 0.1369,
    };
    const res = computeMultiverse({}, shiftedLive, { pack: DEFAULT_PACK });
    expect(res.inputs.M1_AGI_DISCOVERY).toBeCloseTo(0.55, 2);
    expect(res.inputs.M3_US_CN_SPLIT).toBeCloseTo(0.76, 2);
    expect(res.inputs.M5_BIO_REGEN).toBeCloseTo(0.0952, 2);
    expect(res.inputs.M6_PUBLIC_COMPACT).toBeCloseTo(0.1369, 2);
  });
});
