import { describe, it, expect } from 'vitest';
import { encodeStateToQuery, decodeStateFromQuery } from './urlState.js';
import { PACKS } from '../packs/index.js';
import { selectBestManifoldMarket } from '../server/marketProxy.js';

describe('URL state permalink codec', () => {
  it('round-trips default pack (omits pack param) and legacy M1-M6 links cleanly', () => {
    const input = {
      packId: 'civilization-2026-2033',
      lang: 'en',
      activeTab: 'dossier',
      selectedWorldId: 'W1',
      locks: { M1_AGI_DISCOVERY: 1 },
      whatIfTargets: { M4_ORBITAL_REUSE: 0.78 },
      evidenceStates: { E01: 'confirmed', E08: 'falsified' },
    };

    const query = encodeStateToQuery(input);
    expect(query).not.toContain('pack=');

    const decoded = decodeStateFromQuery(query);
    expect(decoded.packId).toBeNull();
    expect(decoded.lang).toBe('en');
    expect(decoded.activeTab).toBe('dossier');
    expect(decoded.selectedWorldId).toBe('W1');
    expect(decoded.locks).toEqual({ M1_AGI_DISCOVERY: 1 });
    expect(decoded.whatIfTargets).toEqual({ M4_ORBITAL_REUSE: 0.78 });
    expect(decoded.evidenceStates).toEqual({ E01: 'confirmed', E08: 'falsified' });
  });

  it('round-trips non-default packs (US Macro P1-P6 and Silicon Strait S1-S6)', () => {
    const macroInput = {
      packId: 'us-macro-2028-2032',
      lang: 'zh',
      activeTab: 'audit',
      selectedWorldId: 'W3',
      locks: { P1_AI_LABOR: 1 },
      whatIfTargets: { P3_BOND_SHOCK: 0.72 },
      evidenceStates: { E02: 'confirmed' },
    };
    const macroQ = encodeStateToQuery(macroInput);
    expect(macroQ).toContain('pack=us-macro-2028-2032');
    const macroOut = decodeStateFromQuery(macroQ);
    expect(macroOut.packId).toBe('us-macro-2028-2032');
    expect(macroOut.locks).toEqual({ P1_AI_LABOR: 1 });
    expect(macroOut.whatIfTargets).toEqual({ P3_BOND_SHOCK: 0.72 });
    expect(macroOut.evidenceStates).toEqual({ E02: 'confirmed' });

    const straitInput = {
      packId: 'silicon-strait-2027-2031',
      lang: 'en',
      activeTab: 'actors',
      selectedWorldId: 'W2',
      locks: { S1_STRAIT_CRISIS: 1 },
      whatIfTargets: { S3_NON_TW_FABS: 0.65 },
      evidenceStates: { E01: 'falsified' },
    };
    const straitQ = encodeStateToQuery(straitInput);
    expect(straitQ).toContain('pack=silicon-strait-2027-2031');
    const straitOut = decodeStateFromQuery(straitQ);
    expect(straitOut.packId).toBe('silicon-strait-2027-2031');
    expect(straitOut.locks).toEqual({ S1_STRAIT_CRISIS: 1 });
    expect(straitOut.whatIfTargets).toEqual({ S3_NON_TW_FABS: 0.65 });
    expect(straitOut.evidenceStates).toEqual({ E01: 'falsified' });
  });

  it('round-trips customCpt overrides and Friend Challenge URLs cleanly', () => {
    const cptQuery = encodeStateToQuery({
      packId: 'civilization-2026-2033',
      lang: 'en',
      customCpt: {
        M1_AGI_DISCOVERY: { prior: 0.77 },
        M2_POWER_WALL: { table: { '1,1': 0.88, '0,0': 0.25 } },
        M5_BIO_REGEN: { table: { '1': 0.72 } },
      },
    });
    expect(cptQuery).toContain('cpt=');
    const decodedCpt = decodeStateFromQuery(cptQuery);
    expect(decodedCpt.customCpt).toEqual({
      M1_AGI_DISCOVERY: { prior: 0.77 },
      M2_POWER_WALL: { table: { '1,1': 0.88, '0,0': 0.25 } },
      M5_BIO_REGEN: { table: { '1': 0.72 } },
    });

    const chQuery = encodeStateToQuery({
      packId: 'us-macro-2028-2032',
      lang: 'zh',
      challenge: {
        name: 'Alex',
        targets: {
          P1_AI_LABOR: 0.75,
          P3_BOND_SHOCK: 0.65,
        },
      },
    });
    expect(chQuery).toContain('ch=');
    const decodedCh = decodeStateFromQuery(chQuery);
    expect(decodedCh.packId).toBe('us-macro-2028-2032');
    expect(decodedCh.challenge).toEqual({
      name: 'Alex',
      targets: {
        P1_AI_LABOR: 0.75,
        P3_BOND_SHOCK: 0.65,
      },
    });
  });

  it('sanitizes invalid query parameters safely', () => {
    const decoded = decodeStateFromQuery('?pack=unknown&lang=fr&w=W99&lock=M1:9,BAD:1&m=M4:999&ev=E99:c');
    expect(decoded.packId).toBeNull();
    expect(decoded.lang).toBeNull();
    expect(decoded.selectedWorldId).toBeNull();
    expect(decoded.locks).toEqual({});
    expect(decoded.whatIfTargets).toEqual({});
    expect(decoded.evidenceStates).toEqual({});
  });
});

describe('All 3 Story Packs bilingual schema integrity', () => {
  it('ensures complete bilingual worlds, actors, markets, DAG nodes, and sensors in every pack', () => {
    expect(PACKS.length).toBe(3);
    for (const pack of PACKS) {
      expect(pack.manifest.id).toBeTruthy();
      expect(pack.manifest.shortTitle.en).toBeTruthy();
      expect(pack.manifest.shortTitle.zh).toBeTruthy();
      expect(Object.keys(pack.scenarios)).toEqual(['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W0']);
      for (const sc of Object.values(pack.scenarios)) {
        expect(sc.title.en).toBeTruthy();
        expect(sc.title.zh).toBeTruthy();
        expect(sc.coreThesis.en).toBeTruthy();
        expect(sc.coreThesis.zh).toBeTruthy();
      }
      expect(pack.actors.length).toBeGreaterThanOrEqual(4);
      expect(pack.evidenceSensors.length).toBeGreaterThanOrEqual(8);
      expect(pack.marketsSnapshot.markets.length).toBe(6);
      expect(pack.variableOrder.length).toBe(6);

      const varSet = new Set(pack.variableOrder);
      for (const m of pack.marketsSnapshot.markets) {
        expect(varSet.has(m.id)).toBe(true);
      }
      for (const sensor of pack.evidenceSensors) {
        for (const imp of sensor.impacts) {
          expect(varSet.has(imp.marketId)).toBe(true);
        }
      }

      expect(Object.keys(pack.artifacts || {})).toEqual(['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W0']);
      for (const art of Object.values(pack.artifacts)) {
        expect(art.publication.en).toBeTruthy();
        expect(art.publication.zh).toBeTruthy();
        expect(art.headline.en).toBeTruthy();
        expect(art.headline.zh).toBeTruthy();
        expect(art.excerpt.en).toBeTruthy();
        expect(art.excerpt.zh).toBeTruthy();
        expect(art.keyFigure.value).toBeTruthy();
      }

      const serialized = JSON.stringify({
        manifest: pack.manifest,
        markets: pack.marketsSnapshot,
        scenarios: pack.scenarios,
        actors: pack.actors,
        sensors: pack.evidenceSensors,
      });
      expect(serialized).not.toMatch(/Workbench|工作台|H0[1-9]/);
      for (const m of [
        ...pack.marketsSnapshot.markets,
        ...pack.marketsSnapshot.collapsedMarkets,
      ]) {
        expect(m.url).not.toMatch(/^https:\/\/(polymarket\.com|manifold\.markets|www\.metaculus\.com|www\.tsmc\.com)\/$/);
      }
    }
  });

  it('rejects off-topic Manifold false positives while matching genuine domain contracts', () => {
    const macroPack = PACKS.find((p) => p.manifest.id === 'us-macro-2028-2032');
    const straitPack = PACKS.find((p) => p.manifest.id === 'silicon-strait-2027-2031');
    const p3 = macroPack.marketsSnapshot.markets.find((m) => m.code === 'P3');
    const s3 = straitPack.marketsSnapshot.markets.find((m) => m.code === 'S3');
    const s4 = straitPack.marketsSnapshot.markets.find((m) => m.code === 'S4');

    const mockMarket = (question, slug = 'mock-slug', probability = 0.42) => ({
      isResolved: false,
      outcomeType: 'BINARY',
      uniqueBettorCount: 60,
      probability,
      question,
      slug,
    });

    expect(
      selectBestManifoldMarket([mockMarket('10 Year Treasury Yield at 3.5%+ on 12/31/2026?')], p3.manifoldSearch)
    ).toBeNull();
    expect(
      selectBestManifoldMarket([mockMarket('Will 10-year US Treasury yield exceed 5.5% in 2028?')], p3.manifoldSearch)
    ).not.toBeNull();

    expect(
      selectBestManifoldMarket([mockMarket("Will Elon's Terafab produce a single chip before 2028?")], s3.manifoldSearch)
    ).toBeNull();
    expect(
      selectBestManifoldMarket([mockMarket('Will TSMC Arizona fab produce 2nm chips by 2029?')], s3.manifoldSearch)
    ).not.toBeNull();

    expect(
      selectBestManifoldMarket(
        [mockMarket('Will China have a commercial, domestically-built EUV machine by the end of 2026?', 'will-china-have-a-commercial-domest')],
        s4.manifoldSearch
      )
    ).toBeNull();
    expect(
      selectBestManifoldMarket(
        [mockMarket('Will the US impose total ASML EUV servicing export controls on China by 2028?')],
        s4.manifoldSearch
      )
    ).not.toBeNull();
  });
});
