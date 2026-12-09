import { describe, it, expect } from 'vitest';
import { encodeStateToQuery, decodeStateFromQuery } from './urlState.js';
import { DEFAULT_PACK } from '../packs/index.js';

describe('URL state permalink codec', () => {
  it('round-trips lang, activeTab, selectedWorldId, locks, sliders, and sensors cleanly', () => {
    const input = {
      lang: 'en',
      activeTab: 'dossier',
      selectedWorldId: 'W1',
      locks: { M1_AGI_DISCOVERY: 1 },
      whatIfTargets: { M4_ORBITAL_REUSE: 0.78 },
      evidenceStates: { E01: 'confirmed', E08: 'falsified' },
    };

    const query = encodeStateToQuery(input);
    const decoded = decodeStateFromQuery(query);

    expect(decoded.lang).toBe('en');
    expect(decoded.activeTab).toBe('dossier');
    expect(decoded.selectedWorldId).toBe('W1');
    expect(decoded.locks).toEqual({ M1_AGI_DISCOVERY: 1 });
    expect(decoded.whatIfTargets).toEqual({ M4_ORBITAL_REUSE: 0.78 });
    expect(decoded.evidenceStates).toEqual({ E01: 'confirmed', E08: 'falsified' });
  });

  it('sanitizes invalid query parameters safely', () => {
    const decoded = decodeStateFromQuery('?lang=fr&w=W99&lock=M1:9,BAD:1&m=M4:999&ev=E99:c');
    expect(decoded.lang).toBeNull();
    expect(decoded.selectedWorldId).toBeNull();
    expect(decoded.locks).toEqual({});
    expect(decoded.whatIfTargets).toEqual({});
    expect(decoded.evidenceStates).toEqual({});
  });
});

describe('Default Story Pack bilingual schema integrity', () => {
  it('has complete bilingual titles and required fields across worlds, actors, markets, and sensors', () => {
    expect(DEFAULT_PACK.manifest.id).toBe('civilization-2026-2033');
    expect(Object.keys(DEFAULT_PACK.scenarios)).toEqual(['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W0']);
    for (const sc of Object.values(DEFAULT_PACK.scenarios)) {
      expect(sc.title.en).toBeTruthy();
      expect(sc.title.zh).toBeTruthy();
      expect(sc.coreThesis.en).toBeTruthy();
      expect(sc.coreThesis.zh).toBeTruthy();
    }
    expect(DEFAULT_PACK.actors.length).toBe(6);
    expect(DEFAULT_PACK.evidenceSensors.length).toBe(12);
    expect(DEFAULT_PACK.marketsSnapshot.markets.length).toBe(6);
  });
});
