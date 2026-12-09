import React, { useMemo, useState, useCallback, useEffect } from 'react';
import { PACKS, PACK_MAP, DEFAULT_PACK } from './packs/index.js';
import { getPackDefaultProbs, computeMultiverse } from './engine/probability.js';
import { detectInitialLang } from './i18n/ui.js';
import { decodeStateFromQuery } from './utils/urlState.js';
import Header from './components/Header.jsx';
import PackBar from './components/PackBar.jsx';
import MultiverseMap from './components/MultiverseMap.jsx';
import WhatIfPanel from './components/WhatIfPanel.jsx';
import ScenarioDossier from './components/ScenarioDossier.jsx';
import ActorTrajectories from './components/ActorTrajectories.jsx';
import EvidenceAndAudit from './components/EvidenceAndAudit.jsx';
import ShareModal from './components/ShareModal.jsx';
import YouVsMarketModal from './components/YouVsMarketModal.jsx';

const EVIDENCE_STORAGE_KEY = 'predictionstory_evidence_v3';
const LANG_STORAGE_KEY = 'predictionstory_lang';

function buildPackDict(fn) {
  return Object.fromEntries(PACKS.map((p) => [p.manifest.id, fn(p)]));
}

function loadInitialAppState() {
  const urlState =
    typeof window !== 'undefined' ? decodeStateFromQuery(window.location.search) : {};

  const initialPackId =
    urlState.packId && PACK_MAP[urlState.packId] ? urlState.packId : DEFAULT_PACK.manifest.id;

  let savedEvidenceByPack = {};
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(EVIDENCE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          savedEvidenceByPack = parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
  }

  const evidenceByPack = buildPackDict((p) => {
    const pid = p.manifest.id;
    if (pid === initialPackId && Object.keys(urlState.evidenceStates || {}).length > 0) {
      return urlState.evidenceStates;
    }
    return savedEvidenceByPack[pid] || {};
  });

  const whatIfByPack = buildPackDict((p) =>
    p.manifest.id === initialPackId ? urlState.whatIfTargets || {} : {}
  );
  const locksByPack = buildPackDict((p) =>
    p.manifest.id === initialPackId ? urlState.locks || {} : {}
  );

  const selectedWorldByPack = buildPackDict((p) => {
    if (p.manifest.id === initialPackId && urlState.selectedWorldId) {
      return urlState.selectedWorldId;
    }
    const base = computeMultiverse({}, getPackDefaultProbs(p), { pack: p });
    return base.mainstreamWorld.id;
  });

  return {
    lang: urlState.lang || detectInitialLang(),
    activePackId: initialPackId,
    activeTab: urlState.activeTab || 'map',
    selectedWorldByPack,
    locksByPack,
    whatIfByPack,
    evidenceByPack,
  };
}

export default function App() {
  const initial = useMemo(() => loadInitialAppState(), []);

  const [lang, setLang] = useState(initial.lang);
  const [activePackId, setActivePackId] = useState(initial.activePackId);
  const [baselineByPack, setBaselineByPack] = useState(() =>
    buildPackDict((p) => getPackDefaultProbs(p))
  );
  const [whatIfByPack, setWhatIfByPack] = useState(initial.whatIfByPack);
  const [locksByPack, setLocksByPack] = useState(initial.locksByPack);
  const [evidenceByPack, setEvidenceByPack] = useState(initial.evidenceByPack);
  const [customCptByPack, setCustomCptByPack] = useState(() => buildPackDict(() => ({})));

  const [diagnosticsByPack, setDiagnosticsByPack] = useState(() => buildPackDict(() => []));
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const [activeTab, setActiveTab] = useState(initial.activeTab);
  const [selectedWorldByPack, setSelectedWorldByPack] = useState(initial.selectedWorldByPack);
  const [selectedActorByPack, setSelectedActorByPack] = useState(() =>
    buildPackDict((p) => p.actors[0]?.id)
  );
  const [showShareModal, setShowShareModal] = useState(false);
  const [showDuelModal, setShowDuelModal] = useState(false);

  const activePack = PACK_MAP[activePackId] || DEFAULT_PACK;
  const baselineProbs = baselineByPack[activePackId] || getPackDefaultProbs(activePack);
  const whatIfTargets = whatIfByPack[activePackId] || {};
  const locks = locksByPack[activePackId] || {};
  const evidenceStates = evidenceByPack[activePackId] || {};
  const customCpt = customCptByPack[activePackId] || {};
  const liveDiagnostics = diagnosticsByPack[activePackId] || [];
  const selectedWorldId = selectedWorldByPack[activePackId] || 'W1';
  const selectedActorId = selectedActorByPack[activePackId] || activePack.actors[0]?.id;

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
      document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', lang);
        window.history.replaceState({}, '', url.toString());
      }
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(EVIDENCE_STORAGE_KEY, JSON.stringify(evidenceByPack));
    } catch {
      // ignore
    }
  }, [evidenceByPack]);

  const multiverse = useMemo(
    () =>
      computeMultiverse(whatIfTargets, baselineProbs, {
        pack: activePack,
        evidenceStates,
        locks,
        customCpt,
      }),
    [whatIfTargets, baselineProbs, activePack, evidenceStates, locks, customCpt]
  );

  const activeEvidenceCount = useMemo(
    () =>
      Object.values(evidenceStates).filter((s) => s === 'confirmed' || s === 'falsified').length,
    [evidenceStates]
  );

  const activeLocksCount = useMemo(
    () => Object.values(locks).filter((v) => v === 0 || v === 1).length,
    [locks]
  );

  const hasCustomCpt = useMemo(
    () => Object.keys(customCpt).length > 0,
    [customCpt]
  );

  const isModified = useMemo(
    () =>
      Object.keys(whatIfTargets).length > 0 ||
      activeLocksCount > 0 ||
      activeEvidenceCount > 0 ||
      hasCustomCpt,
    [whatIfTargets, activeLocksCount, activeEvidenceCount, hasCustomCpt]
  );

  const liveCount = useMemo(
    () => liveDiagnostics.filter((d) => d.status === 'live').length,
    [liveDiagnostics]
  );

  const applyMarketPayload = useCallback((payload) => {
    if (!payload) return;
    setLastSyncedAt(payload.fetchedAt || new Date().toISOString());

    const packReports =
      payload.packs && typeof payload.packs === 'object'
        ? payload.packs
        : Array.isArray(payload.markets)
        ? { [DEFAULT_PACK.manifest.id]: { markets: payload.markets } }
        : {};

    setDiagnosticsByPack((prev) => {
      const next = { ...prev };
      for (const [pid, rep] of Object.entries(packReports)) {
        if (Array.isArray(rep?.markets)) {
          next[pid] = rep.markets;
        }
      }
      return next;
    });

    setBaselineByPack((prev) => {
      const next = { ...prev };
      let changedAny = false;

      for (const [pid, rep] of Object.entries(packReports)) {
        const pack = PACK_MAP[pid];
        if (!pack || !Array.isArray(rep?.markets)) continue;
        const metaMap = Object.fromEntries(pack.marketsSnapshot.markets.map((m) => [m.id, m]));
        const nextBase = { ...(next[pid] || getPackDefaultProbs(pack)) };
        let packChanged = false;

        for (const item of rep.markets) {
          const marketMeta = metaMap[item.id];
          const applyMode = item.liveApplyMode || marketMeta?.liveApplyMode || 'direct';
          if (
            item.status === 'live' &&
            typeof item.liveProbability === 'number' &&
            applyMode === 'direct'
          ) {
            nextBase[item.id] = item.liveProbability;
            packChanged = true;
          }
        }

        if (packChanged) {
          next[pid] = nextBase;
          changedAny = true;
        }
      }

      return changedAny ? next : prev;
    });
  }, []);

  const refreshLiveMarkets = useCallback(async () => {
    setIsSyncing(true);
    try {
      let payload = null;
      const isStaticHost =
        typeof window !== 'undefined' &&
        (window.location.hostname.endsWith('github.io') || window.location.protocol === 'file:');

      if (!isStaticHost) {
        try {
          const res = await fetch('/api/markets/live', { cache: 'no-store' });
          const contentType = res.headers.get('content-type') || '';
          if (res.ok && contentType.includes('application/json')) {
            payload = await res.json();
          }
        } catch {
          // Ignore and fall back to static JSON
        }
      }

      if (!payload) {
        const staticRes = await fetch('./markets-live.json', { cache: 'no-store' });
        if (staticRes.ok) {
          payload = await staticRes.json();
        }
      }

      if (payload) {
        applyMarketPayload(payload);
      }
    } catch {
      // Keep built-in snapshot safely
    } finally {
      setIsSyncing(false);
    }
  }, [applyMarketPayload]);

  useEffect(() => {
    refreshLiveMarkets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectPack = useCallback((nextPackId) => {
    if (!PACK_MAP[nextPackId]) return;
    setActivePackId(nextPackId);
    try {
      const url = new URL(window.location.href);
      if (nextPackId === DEFAULT_PACK.manifest.id) {
        url.searchParams.delete('pack');
      } else {
        url.searchParams.set('pack', nextPackId);
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore
    }
  }, []);

  const setSelectedWorldId = useCallback(
    (worldId) => {
      setSelectedWorldByPack((prev) => ({ ...prev, [activePackId]: worldId }));
    },
    [activePackId]
  );

  const setSelectedActorId = useCallback(
    (actorId) => {
      setSelectedActorByPack((prev) => ({ ...prev, [activePackId]: actorId }));
    },
    [activePackId]
  );

  const handleChangeProb = useCallback(
    (marketId, value) => {
      setWhatIfByPack((prev) => ({
        ...prev,
        [activePackId]: {
          ...(prev[activePackId] || {}),
          [marketId]: value,
        },
      }));
    },
    [activePackId]
  );

  const handleToggleLock = useCallback(
    (marketId, targetBit) => {
      setLocksByPack((prev) => {
        const current = { ...(prev[activePackId] || {}) };
        if (current[marketId] === targetBit) {
          delete current[marketId];
        } else {
          current[marketId] = targetBit;
        }
        return { ...prev, [activePackId]: current };
      });
      setWhatIfByPack((prev) => {
        const current = { ...(prev[activePackId] || {}) };
        delete current[marketId];
        return { ...prev, [activePackId]: current };
      });
    },
    [activePackId]
  );

  const handleApplyPreset = useCallback(
    (preset) => {
      if (preset.id === 'baseline') {
        setWhatIfByPack((prev) => ({ ...prev, [activePackId]: {} }));
        setLocksByPack((prev) => ({ ...prev, [activePackId]: {} }));
      } else {
        setWhatIfByPack((prev) => ({ ...prev, [activePackId]: { ...preset.probs } }));
        setLocksByPack((prev) => ({ ...prev, [activePackId]: { ...(preset.locks || {}) } }));
      }
      const simulated = computeMultiverse(
        preset.id === 'baseline' ? {} : preset.probs,
        baselineProbs,
        {
          pack: activePack,
          evidenceStates,
          locks: preset.id === 'baseline' ? {} : preset.locks || {},
          customCpt,
        }
      );
      setSelectedWorldId(simulated.mainstreamWorld.id);
    },
    [activePackId, activePack, baselineProbs, evidenceStates, customCpt, setSelectedWorldId]
  );

  const handleResetAll = useCallback(() => {
    setWhatIfByPack((prev) => ({ ...prev, [activePackId]: {} }));
    setLocksByPack((prev) => ({ ...prev, [activePackId]: {} }));
    setEvidenceByPack((prev) => ({ ...prev, [activePackId]: {} }));
    setCustomCptByPack((prev) => ({ ...prev, [activePackId]: {} }));
  }, [activePackId]);

  const handleSetEvidence = useCallback(
    (sensorId, status) => {
      setEvidenceByPack((prev) => {
        const current = { ...(prev[activePackId] || {}) };
        if (status === 'pending') {
          delete current[sensorId];
        } else {
          current[sensorId] = status;
        }
        return { ...prev, [activePackId]: current };
      });
    },
    [activePackId]
  );

  const handleClearEvidence = useCallback(() => {
    setEvidenceByPack((prev) => ({ ...prev, [activePackId]: {} }));
  }, [activePackId]);

  const handleUpdateCpt = useCallback(
    (varId, condKeyOrNull, val) => {
      setCustomCptByPack((prev) => {
        const packCpt = { ...(prev[activePackId] || {}) };
        const prevNode = packCpt[varId] || {};
        if (condKeyOrNull === null) {
          packCpt[varId] = { ...prevNode, prior: val };
        } else {
          packCpt[varId] = {
            ...prevNode,
            table: { ...(prevNode.table || {}), [condKeyOrNull]: val },
          };
        }
        return { ...prev, [activePackId]: packCpt };
      });
    },
    [activePackId]
  );

  const handleResetCpt = useCallback(() => {
    setCustomCptByPack((prev) => ({ ...prev, [activePackId]: {} }));
  }, [activePackId]);

  const handleOpenDossier = useCallback(
    (worldId) => {
      setSelectedWorldId(worldId);
      setActiveTab('dossier');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setSelectedWorldId]
  );

  const handleJumpActor = useCallback(
    (actorId) => {
      setSelectedActorId(actorId);
      setActiveTab('actors');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setSelectedActorId]
  );

  const handleApplyCounterfactual = useCallback(
    (cf) => {
      if (cf.patchProbs === null) {
        setWhatIfByPack((prev) => ({ ...prev, [activePackId]: {} }));
        setLocksByPack((prev) => ({ ...prev, [activePackId]: {} }));
      } else {
        setLocksByPack((prev) => ({ ...prev, [activePackId]: {} }));
        setWhatIfByPack((prev) => ({
          ...prev,
          [activePackId]: {
            ...(prev[activePackId] || {}),
            ...cf.patchProbs,
          },
        }));
      }
      setSelectedWorldId(cf.targetWorldId);
      setActiveTab('dossier');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activePackId, setSelectedWorldId]
  );

  const handleApplyDuelModel = useCallback(
    (targets, leadWorldId) => {
      setLocksByPack((prev) => ({ ...prev, [activePackId]: {} }));
      setWhatIfByPack((prev) => ({ ...prev, [activePackId]: { ...targets } }));
      setSelectedWorldId(leadWorldId);
      setActiveTab('map');
    },
    [activePackId, setSelectedWorldId]
  );

  return (
    <div className="app-shell">
      <Header
        lang={lang}
        onToggleLang={setLang}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        mainstreamWorld={multiverse.mainstreamWorld}
        activeEvidenceCount={activeEvidenceCount}
        isModified={isModified}
        isSyncing={isSyncing}
        liveCount={liveCount}
        onRefreshLive={refreshLiveMarkets}
        onResetWhatIf={handleResetAll}
        onOpenShare={() => setShowShareModal(true)}
      />

      <main className="main-content">
        <PackBar
          lang={lang}
          activePackId={activePackId}
          onSelectPack={handleSelectPack}
          onOpenDuel={() => setShowDuelModal(true)}
        />

        {activeTab === 'map' && (
          <div className="map-workspace">
            <MultiverseMap
              lang={lang}
              pack={activePack}
              multiverse={multiverse}
              selectedWorldId={selectedWorldId}
              onSelectWorld={setSelectedWorldId}
              onOpenStory={handleOpenDossier}
              isModified={isModified}
              activeLocksCount={activeLocksCount}
              activeEvidenceCount={activeEvidenceCount}
              locks={locks}
              evidenceStates={evidenceStates}
              hasCustomCpt={hasCustomCpt}
            />
            <WhatIfPanel
              lang={lang}
              pack={activePack}
              marketsMeta={activePack.marketsSnapshot.markets}
              whatIfTargets={whatIfTargets}
              locks={locks}
              liveDiagnostics={liveDiagnostics}
              multiverse={multiverse}
              selectedWorldId={selectedWorldId}
              onChangeProb={handleChangeProb}
              onToggleLock={handleToggleLock}
              onApplyPreset={handleApplyPreset}
              onSelectWorld={setSelectedWorldId}
            />
          </div>
        )}

        {activeTab === 'dossier' && (
          <ScenarioDossier
            lang={lang}
            pack={activePack}
            multiverse={multiverse}
            selectedWorldId={selectedWorldId}
            evidenceItems={activePack.evidenceSensors}
            evidenceStates={evidenceStates}
            onSelectWorld={setSelectedWorldId}
            onJumpActor={handleJumpActor}
            onApplyCounterfactual={handleApplyCounterfactual}
            onSetEvidence={handleSetEvidence}
          />
        )}

        {activeTab === 'actors' && (
          <ActorTrajectories
            lang={lang}
            pack={activePack}
            multiverse={multiverse}
            selectedActorId={selectedActorId}
            onSelectActor={setSelectedActorId}
            onOpenDossier={handleOpenDossier}
          />
        )}

        {activeTab === 'audit' && (
          <EvidenceAndAudit
            lang={lang}
            pack={activePack}
            evidenceItems={activePack.evidenceSensors}
            evidenceStates={evidenceStates}
            onSetEvidence={handleSetEvidence}
            onClearEvidence={handleClearEvidence}
            marketsMeta={activePack.marketsSnapshot.markets}
            collapsedMarkets={activePack.marketsSnapshot.collapsedMarkets}
            multiverse={multiverse}
            liveDiagnostics={liveDiagnostics}
            lastSyncedAt={lastSyncedAt}
            isSyncing={isSyncing}
            onRefreshLive={refreshLiveMarkets}
            customCpt={customCpt}
            onUpdateCpt={handleUpdateCpt}
            onResetCpt={handleResetCpt}
          />
        )}
      </main>

      {showShareModal && (
        <ShareModal
          lang={lang}
          pack={activePack}
          activeTab={activeTab}
          selectedWorldId={selectedWorldId}
          locks={locks}
          whatIfTargets={whatIfTargets}
          evidenceStates={evidenceStates}
          multiverse={multiverse}
          onClose={() => setShowShareModal(false)}
        />
      )}

      {showDuelModal && (
        <YouVsMarketModal
          lang={lang}
          pack={activePack}
          baselineProbs={baselineProbs}
          onApplyMyModel={handleApplyDuelModel}
          onClose={() => setShowDuelModal(false)}
        />
      )}
    </div>
  );
}
