import { DEFAULT_PACK, PACK_MAP } from '../packs/index.js';

const VALID_TABS = new Set(['map', 'dossier', 'actors', 'audit']);

function getPackDictionaries(packId) {
  const pack = PACK_MAP[packId] || DEFAULT_PACK;
  const varToCode = pack.shortCodes || {};
  const codeToVar = Object.fromEntries(
    Object.entries(varToCode).map(([varId, code]) => [code, varId])
  );
  const validWorlds = new Set([
    ...Object.keys(pack.worlds || {}),
    ...(pack.collapsedWorld?.id ? [pack.collapsedWorld.id] : []),
  ]);
  const validSensors = new Set((pack.evidenceSensors || []).map((s) => s.id));
  return { pack, varToCode, codeToVar, validWorlds, validSensors };
}

export function encodeStateToQuery({
  packId,
  lang,
  activeTab,
  selectedWorldId,
  locks = {},
  whatIfTargets = {},
  evidenceStates = {},
  customCpt = {},
  challenge = null,
} = {}) {
  const params = new URLSearchParams();
  const { pack, varToCode, validWorlds, validSensors } = getPackDictionaries(packId);

  if (pack.manifest.id !== DEFAULT_PACK.manifest.id) {
    params.set('pack', pack.manifest.id);
  }
  if (lang === 'en' || lang === 'zh') {
    params.set('lang', lang);
  }
  if (activeTab && VALID_TABS.has(activeTab) && activeTab !== 'map') {
    params.set('tab', activeTab);
  }
  if (selectedWorldId && validWorlds.has(selectedWorldId)) {
    params.set('w', selectedWorldId);
  }

  const lockParts = Object.entries(locks)
    .filter(([id, val]) => varToCode[id] && (val === 0 || val === 1))
    .map(([id, val]) => `${varToCode[id]}:${val}`);
  if (lockParts.length > 0) {
    params.set('lock', lockParts.join(','));
  }

  const targetParts = Object.entries(whatIfTargets)
    .filter(([id, val]) => varToCode[id] && Number.isFinite(val) && locks[id] === undefined)
    .map(([id, val]) => {
      const pct = Math.min(98, Math.max(2, Math.round(val * 100)));
      return `${varToCode[id]}:${pct}`;
    });
  if (targetParts.length > 0) {
    params.set('m', targetParts.join(','));
  }

  const evParts = Object.entries(evidenceStates)
    .filter(([id, st]) => validSensors.has(id) && (st === 'confirmed' || st === 'falsified'))
    .map(([id, st]) => `${id}:${st === 'confirmed' ? 'c' : 'f'}`);
  if (evParts.length > 0) {
    params.set('ev', evParts.join(','));
  }

  const cptParts = [];
  for (const [id, override] of Object.entries(customCpt || {})) {
    const code = varToCode[id];
    if (!code || !override) continue;
    if (Number.isFinite(override.prior)) {
      const pct = Math.min(95, Math.max(5, Math.round(override.prior * 100)));
      cptParts.push(`${code}:${pct}`);
    }
    if (override.table && typeof override.table === 'object') {
      for (const [condKey, val] of Object.entries(override.table)) {
        if (!Number.isFinite(val)) continue;
        const bits = condKey.replace(/,/g, '');
        if (!/^[01]+$/.test(bits)) continue;
        const pct = Math.min(95, Math.max(5, Math.round(val * 100)));
        cptParts.push(`${code}.${bits}:${pct}`);
      }
    }
  }
  if (cptParts.length > 0) {
    params.set('cpt', cptParts.join(','));
  }

  if (challenge && challenge.targets) {
    const safeName =
      String(challenge.name || 'Friend')
        .replace(/[|,&=?#]/g, '')
        .trim()
        .slice(0, 20) || 'Friend';
    const chPairs = Object.entries(challenge.targets)
      .filter(([id, val]) => varToCode[id] && Number.isFinite(val))
      .map(([id, val]) => `${varToCode[id]}:${Math.min(95, Math.max(5, Math.round(val * 100)))}`);
    if (chPairs.length > 0) {
      params.set('ch', `${safeName}|${chPairs.join(',')}`);
    }
  }

  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export function decodeStateFromQuery(searchString = '') {
  const clean = searchString.startsWith('?') ? searchString.slice(1) : searchString;
  const params = new URLSearchParams(clean);

  const packParam = params.get('pack');
  const resolvedPack = packParam && PACK_MAP[packParam] ? PACK_MAP[packParam] : null;
  const packId = resolvedPack ? resolvedPack.manifest.id : null;

  const { pack, codeToVar, validWorlds, validSensors } = getPackDictionaries(packId);

  const langParam = params.get('lang');
  const lang = langParam === 'en' || langParam === 'zh' ? langParam : null;

  const tabParam = params.get('tab');
  const activeTab = VALID_TABS.has(tabParam) ? tabParam : null;

  const worldParam = params.get('w');
  const selectedWorldId = VALID_WORLDS_CHECK(validWorlds, worldParam);

  const locks = {};
  const lockStr = params.get('lock');
  if (lockStr) {
    for (const pair of lockStr.split(',')) {
      const [code, valStr] = pair.split(':');
      const marketId = codeToVar[code];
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
      const marketId = codeToVar[code];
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
      if (validSensors.has(id) && (flag === 'c' || flag === 'f')) {
        evidenceStates[id] = flag === 'c' ? 'confirmed' : 'falsified';
      }
    }
  }

  const customCpt = {};
  const cptStr = params.get('cpt');
  if (cptStr) {
    for (const pair of cptStr.split(',')) {
      const [left, pctStr] = pair.split(':');
      const pct = Number(pctStr);
      if (!left || !Number.isFinite(pct) || pct < 5 || pct > 95) continue;
      const prob = Number((pct / 100).toFixed(2));

      if (left.includes('.')) {
        const [code, condBits] = left.split('.');
        const varId = codeToVar[code];
        const baseNode = varId ? pack.causalCpt?.[varId] : null;
        if (
          baseNode &&
          Array.isArray(baseNode.parents) &&
          baseNode.parents.length > 0 &&
          condBits &&
          condBits.length === baseNode.parents.length &&
          /^[01]+$/.test(condBits)
        ) {
          const condKey = condBits.split('').join(',');
          if (baseNode.table && Object.prototype.hasOwnProperty.call(baseNode.table, condKey)) {
            customCpt[varId] = {
              ...(customCpt[varId] || {}),
              table: { ...(customCpt[varId]?.table || {}), [condKey]: prob },
            };
          }
        }
      } else {
        const varId = codeToVar[left];
        const baseNode = varId ? pack.causalCpt?.[varId] : null;
        if (baseNode && (!baseNode.parents || baseNode.parents.length === 0)) {
          customCpt[varId] = { ...(customCpt[varId] || {}), prior: prob };
        }
      }
    }
  }

  let challenge = null;
  const chStr = params.get('ch');
  if (chStr && chStr.includes('|')) {
    const [rawName, pairsStr] = chStr.split('|');
    const safeName = String(rawName || 'Friend').replace(/[|,&=?#]/g, '').trim().slice(0, 20) || 'Friend';
    const chTargets = {};
    for (const pair of (pairsStr || '').split(',')) {
      const [code, pctStr] = pair.split(':');
      const varId = codeToVar[code];
      const pct = Number(pctStr);
      if (varId && Number.isFinite(pct) && pct >= 5 && pct <= 95) {
        chTargets[varId] = Number((pct / 100).toFixed(2));
      }
    }
    if (Object.keys(chTargets).length > 0) {
      challenge = { name: safeName, targets: chTargets };
    }
  }

  return {
    packId,
    lang,
    activeTab,
    selectedWorldId,
    locks,
    whatIfTargets,
    evidenceStates,
    customCpt,
    challenge,
  };
}

function VALID_WORLDS_CHECK(validWorlds, worldParam) {
  return validWorlds.has(worldParam) ? worldParam : null;
}

export function buildShareUrl(state) {
  const query = encodeStateToQuery(state);
  if (typeof window === 'undefined') {
    return `https://openspyusa.github.io/prediction-story/${query}`;
  }
  return `${window.location.origin}${window.location.pathname}${query}`;
}

export function buildChallengeUrl({ packId, lang, challengerName, targets }) {
  const query = encodeStateToQuery({
    packId,
    lang,
    challenge: {
      name: challengerName,
      targets,
    },
  });
  if (typeof window === 'undefined') {
    return `https://openspyusa.github.io/prediction-story/${query}`;
  }
  return `${window.location.origin}${window.location.pathname}${query}`;
}
