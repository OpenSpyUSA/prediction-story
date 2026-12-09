const CODE_TO_MARKET_ID = {
  M1: 'M1_AGI_DISCOVERY',
  M2: 'M2_POWER_WALL',
  M3: 'M3_US_CN_SPLIT',
  M4: 'M4_ORBITAL_REUSE',
  M5: 'M5_BIO_REGEN',
  M6: 'M6_PUBLIC_COMPACT',
};

const MARKET_ID_TO_CODE = Object.fromEntries(
  Object.entries(CODE_TO_MARKET_ID).map(([code, id]) => [id, code])
);

const VALID_WORLDS = new Set(['W0', 'W1', 'W2', 'W3', 'W4', 'W5', 'W6']);
const VALID_TABS = new Set(['map', 'dossier', 'actors', 'audit']);
const VALID_SENSORS = new Set([
  'E01',
  'E02',
  'E03',
  'E04',
  'E05',
  'E06',
  'E07',
  'E08',
  'E09',
  'E10',
  'E11',
  'E12',
]);

export function encodeStateToQuery({
  lang,
  activeTab,
  selectedWorldId,
  locks = {},
  whatIfTargets = {},
  evidenceStates = {},
} = {}) {
  const params = new URLSearchParams();

  if (lang === 'en' || lang === 'zh') {
    params.set('lang', lang);
  }
  if (activeTab && VALID_TABS.has(activeTab) && activeTab !== 'map') {
    params.set('tab', activeTab);
  }
  if (selectedWorldId && VALID_WORLDS.has(selectedWorldId)) {
    params.set('w', selectedWorldId);
  }

  const lockParts = Object.entries(locks)
    .filter(([id, val]) => MARKET_ID_TO_CODE[id] && (val === 0 || val === 1))
    .map(([id, val]) => `${MARKET_ID_TO_CODE[id]}:${val}`);
  if (lockParts.length > 0) {
    params.set('lock', lockParts.join(','));
  }

  const targetParts = Object.entries(whatIfTargets)
    .filter(([id, val]) => MARKET_ID_TO_CODE[id] && Number.isFinite(val) && locks[id] === undefined)
    .map(([id, val]) => {
      const pct = Math.min(98, Math.max(2, Math.round(val * 100)));
      return `${MARKET_ID_TO_CODE[id]}:${pct}`;
    });
  if (targetParts.length > 0) {
    params.set('m', targetParts.join(','));
  }

  const evParts = Object.entries(evidenceStates)
    .filter(([id, st]) => VALID_SENSORS.has(id) && (st === 'confirmed' || st === 'falsified'))
    .map(([id, st]) => `${id}:${st === 'confirmed' ? 'c' : 'f'}`);
  if (evParts.length > 0) {
    params.set('ev', evParts.join(','));
  }

  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export function decodeStateFromQuery(searchString = '') {
  const clean = searchString.startsWith('?') ? searchString.slice(1) : searchString;
  const params = new URLSearchParams(clean);

  const langParam = params.get('lang');
  const lang = langParam === 'en' || langParam === 'zh' ? langParam : null;

  const tabParam = params.get('tab');
  const activeTab = VALID_TABS.has(tabParam) ? tabParam : null;

  const worldParam = params.get('w');
  const selectedWorldId = VALID_WORLDS.has(worldParam) ? worldParam : null;

  const locks = {};
  const lockStr = params.get('lock');
  if (lockStr) {
    for (const pair of lockStr.split(',')) {
      const [code, valStr] = pair.split(':');
      const marketId = CODE_TO_MARKET_ID[code];
      if (marketId && (valStr === '0' || valStr === '1')) {
        locks[marketId] = Number(valStr);
      }
    }
  }

  const whatIfTargets = {};
  const mStr = params.get('m');
  if (mStr) {
    for (const pair of mStr.split(',')) {
      const [code, pctStr] = pair.split(':');
      const marketId = CODE_TO_MARKET_ID[code];
      const pct = Number(pctStr);
      if (marketId && Number.isFinite(pct) && pct >= 2 && pct <= 98 && locks[marketId] === undefined) {
        whatIfTargets[marketId] = Number((pct / 100).toFixed(2));
      }
    }
  }

  const evidenceStates = {};
  const evStr = params.get('ev');
  if (evStr) {
    for (const pair of evStr.split(',')) {
      const [id, flag] = pair.split(':');
      if (VALID_SENSORS.has(id) && (flag === 'c' || flag === 'f')) {
        evidenceStates[id] = flag === 'c' ? 'confirmed' : 'falsified';
      }
    }
  }

  return {
    lang,
    activeTab,
    selectedWorldId,
    locks,
    whatIfTargets,
    evidenceStates,
  };
}

export function buildShareUrl(state) {
  const query = encodeStateToQuery(state);
  if (typeof window === 'undefined') {
    return `https://openspyusa.github.io/prediction-story/${query}`;
  }
  return `${window.location.origin}${window.location.pathname}${query}`;
}
