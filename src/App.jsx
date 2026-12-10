import React, { useMemo, useState, useCallback, useEffect } from 'react';
import { PACKS, PACK_MAP, DEFAULT_PACK } from './packs/index.js';
import { getPackDefaultProbs, computeMultiverse } from './engine/probability.js';
import { buildTimelineCatalog } from './engine/timeline.js';
import { decodeStateFromQuery } from './utils/urlState.js';
import Header from './components/Header.jsx';
import PackBar from './components/PackBar.jsx';
import MultiverseMap from './components/MultiverseMap.jsx';
import WhatIfPanel from './components/WhatIfPanel.jsx';
import TimelineScrubber from './components/TimelineScrubber.jsx';
import ScenarioDossier from './components/ScenarioDossier.jsx';
import ActorTrajectories from './components/ActorTrajectories.jsx';
import EvidenceAndAudit from './components/EvidenceAndAudit.jsx';
import ShareModal from './components/ShareModal.jsx';
import YouVsMarketModal from './components/YouVsMarketModal.jsx';
import { pickText, t, detectInitialLang } from './i18n/ui.js';

const EVIDENCE_STORAGE_KEY = 'predictionstory_evidence_v3';
const LANG_STORAGE_KEY = 'predictionstory_lang';
const THEME_STORAGE_KEY = 'predictionstory_theme';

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
  const customCptByPack = buildPackDict((p) =>
    p.manifest.id === initialPackId ? urlState.customCpt || {} : {}
  );

  const selectedWorldByPack = buildPackDict((p) => {
    if (p.manifest.id === initialPackId && urlState.selectedWorldId) {
      return urlState.selectedWorldId;
    }
    const base = computeMultiverse({}, getPackDefaultProbs(p), { pack: p });
    return base.mainstreamWorld.id;
  });

  let initialTheme = 'light';
  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      const qTheme = params.get('theme');
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (qTheme === 'dark' || qTheme === 'light') {
        initialTheme = qTheme;
      } else if (savedTheme === 'dark' || savedTheme === 'light') {
        initialTheme = savedTheme;
      }
    } catch {
      // ignore
    }
  }

  return {
    lang: urlState.lang || detectInitialLang(),
    theme: initialTheme,
    activePackId: initialPackId,
    activeTab: urlState.activeTab || 'map',
    selectedWorldByPack,
    locksByPack,
    whatIfByPack,
    evidenceByPack,
    customCptByPack,
    incomingChallenge: urlState.challenge || null,
  };
}

export default function App() {
  const initial = useMemo(() => loadInitialAppState(), []);

  const [lang, setLang] = useState(initial.lang);
  const [theme, setTheme] = useState(initial.theme);
  const [activePackId, setActivePackId] = useState(initial.activePackId);
  const [baselineByPack, setBaselineByPack] = useState(() =>
    buildPackDict(() => ({}))
  );
  const [whatIfByPack, setWhatIfByPack] = useState(initial.whatIfByPack);
  const [locksByPack, setLocksByPack] = useState(initial.locksByPack);
  const [evidenceByPack, setEvidenceByPack] = useState(initial.evidenceByPack);
  const [customCptByPack, setCustomCptByPack] = useState(initial.customCptByPack);
  const [timelineStepByPack, setTimelineStepByPack] = useState(() => buildPackDict(() => 'NOW'));
  const [historyByPack, setHistoryByPack] = useState({});

  const [diagnosticsByPack, setDiagnosticsByPack] = useState(() => buildPackDict(() => []));
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const [activeTab, setActiveTab] = useState(initial.activeTab);
  const [selectedWorldByPack, setSelectedWorldByPack] = useState(initial.selectedWorldByPack);
  const [selectedActorByPack, setSelectedActorByPack] = useState(() =>
    buildPackDict((p) => p.actors[0]?.id)
  );
  const [showShareModal, setShowShareModal] = useState(false);
  const [incomingChallenge, setIncomingChallenge] = useState(initial.incomingChallenge);
  const [showDuelModal, setShowDuelModal] = useState(Boolean(initial.incomingChallenge));

  const activePack = PACK_MAP[activePackId] || DEFAULT_PACK;
  const baselineProbs = baselineByPack[activePackId] || {};
  const whatIfTargets = whatIfByPack[activePackId] || {};
  const locks = locksByPack[activePackId] || {};
  const evidenceStates = evidenceByPack[activePackId] || {};
  const customCpt = customCptByPack[activePackId] || {};
  const liveDiagnostics = diagnosticsByPack[activePackId] || [];
  const selectedWorldId = selectedWorldByPack[activePackId] || 'W1';
  const selectedActorId = selectedActorByPack[activePackId] || activePack.actors[0]?.id;
  const selectedStepId = timelineStepByPack[activePackId] || 'NOW';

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
      document.documentElement.dataset.theme = theme;
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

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

  const timelineCatalog = useMemo(
    () =>
      buildTimelineCatalog(activePack, historyByPack[activePackId], multiverse, {
        whatIfTargets,
        baselineProbs,
        evidenceStates,
        locks,
        customCpt,
      }),
    [activePack, historyByPack, activePackId, multiverse, whatIfTargets, baselineProbs, evidenceStates, locks, customCpt]
  );

  const displayMultiverse = useMemo(() => {
    if (selectedStepId === 'NOW') return multiverse;
    const hit = timelineCatalog.points.find((p) => p.id === selectedStepId);
    return hit?.multiverse || multiverse;
  }, [selectedStepId, timelineCatalog, multiverse]);

  const activeEvidenceCount = useMemo(
    () =>
      Object.values(evidenceStates).filter((s) => s === 'confirmed' || s === 'falsified').length,
    [evidenceStates]
  );

  const activeLocksCount = useMemo(
    () => Object.values(locks).filter((v) => v === 0 || v === 1).length,
    [locks]
  );

  const hasCustomCpt = useMemo(() => Object.keys(customCpt).length > 0, [customCpt]);

  const isModified = useMemo(
    () =>
      Object.keys(whatIfTargets).length > 0 ||
      activeLocksCount > 0 ||
      activeEvidenceCount > 0 ||
      hasCustomCpt ||
      selectedStepId !== 'NOW',
    [whatIfTargets, activeLocksCount, activeEvidenceCount, hasCustomCpt, selectedStepId]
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
        const nextBase = { ...(next[pid] || {}) };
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

      if (!payload || !(payload.liveCount > 0)) {
        const staticRes = await fetch('./markets-live.json', { cache: 'no-store' });
        if (staticRes.ok) {
          const staticJson = await staticRes.json();
          if (!payload || (staticJson?.liveCount ?? 0) >= (payload?.liveCount ?? 0)) {
            payload = staticJson;
          }
        }
      }

      if (payload) {
        applyMarketPayload(payload);
      }

      try {
        const histRes = await fetch('./markets-history.json', { cache: 'no-store' });
        if (histRes.ok) {
          const histJson = await histRes.json();
          if (histJson?.packs && typeof histJson.packs === 'object') {
            setHistoryByPack(histJson.packs);
          }
        }
      } catch {
        // Optional history archive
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

  const snapToNow = useCallback(() => {
    setTimelineStepByPack((prev) =>
      prev[activePackId] === 'NOW' ? prev : { ...prev, [activePackId]: 'NOW' }
    );
  }, [activePackId]);

  const handleSelectTimelineStep = useCallback(
    (stepOrUpdater) => {
      setTimelineStepByPack((prev) => {
        const current = prev[activePackId] || 'NOW';
        const nextVal =
          typeof stepOrUpdater === 'function' ? stepOrUpdater(current) : stepOrUpdater;
        return { ...prev, [activePackId]: nextVal };
      });
    },
    [activePackId]
  );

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
      snapToNow();
      setWhatIfByPack((prev) => ({
        ...prev,
        [activePackId]: {
          ...(prev[activePackId] || {}),
          [marketId]: value,
        },
      }));
    },
    [activePackId, snapToNow]
  );

  const handleToggleLock = useCallback(
    (marketId, targetBit) => {
      snapToNow();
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
    [activePackId, snapToNow]
  );

  const handleApplyPreset = useCallback(
    (preset) => {
      snapToNow();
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
    [activePackId, activePack, baselineProbs, evidenceStates, customCpt, setSelectedWorldId, snapToNow]
  );

  const handleResetAll = useCallback(() => {
    setWhatIfByPack((prev) => ({ ...prev, [activePackId]: {} }));
    setLocksByPack((prev) => ({ ...prev, [activePackId]: {} }));
    setEvidenceByPack((prev) => ({ ...prev, [activePackId]: {} }));
    setCustomCptByPack((prev) => ({ ...prev, [activePackId]: {} }));
    setTimelineStepByPack((prev) => ({ ...prev, [activePackId]: 'NOW' }));
  }, [activePackId]);

  const handleSetEvidence = useCallback(
    (sensorId, status) => {
      snapToNow();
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
    [activePackId, snapToNow]
  );

  const handleClearEvidence = useCallback(() => {
    snapToNow();
    setEvidenceByPack((prev) => ({ ...prev, [activePackId]: {} }));
  }, [activePackId, snapToNow]);

  const handleUpdateCpt = useCallback(
    (varId, condKeyOrNull, val) => {
      snapToNow();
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
    [activePackId, snapToNow]
  );

  const handleResetCpt = useCallback(() => {
    snapToNow();
    setCustomCptByPack((prev) => ({ ...prev, [activePackId]: {} }));
  }, [activePackId, snapToNow]);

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
      snapToNow();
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
    [activePackId, setSelectedWorldId, snapToNow]
  );

  const handleApplyDuelModel = useCallback(
    (targets, leadWorldId) => {
      snapToNow();
      setLocksByPack((prev) => ({ ...prev, [activePackId]: {} }));
      setWhatIfByPack((prev) => ({ ...prev, [activePackId]: { ...targets } }));
      setSelectedWorldId(leadWorldId);
      setActiveTab('map');
    },
    [activePackId, setSelectedWorldId, snapToNow]
  );

  const handleOpenFreshDuel = useCallback(() => {
    setIncomingChallenge(null);
    setShowDuelModal(true);
  }, []);

  const handleCloseDuel = useCallback(() => {
    setShowDuelModal(false);
    setIncomingChallenge(null);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('ch')) {
        url.searchParams.delete('ch');
        window.history.replaceState({}, '', url.toString());
      }
    } catch {
      // ignore
    }
  }, []);

  const topDriver = displayMultiverse.sensitivity?.[0];

  return (
    <div className="app-shell">
      <Header
        lang={lang}
        onToggleLang={setLang}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        activeEvidenceCount={activeEvidenceCount}
        isModified={isModified}
        isSyncing={isSyncing}
        liveCount={liveCount}
        onRefreshLive={refreshLiveMarkets}
        onResetWhatIf={handleResetAll}
        onOpenShare={() => setShowShareModal(true)}
        onOpenDuel={handleOpenFreshDuel}
      />

      <PackBar
        lang={lang}
        activePackId={activePackId}
        onSelectPack={handleSelectPack}
        presets={activePack.presets}
        locks={locks}
        whatIfTargets={whatIfTargets}
        multiverse={displayMultiverse}
        onApplyPreset={handleApplyPreset}
        showPresets={activeTab === 'map'}
      />

      <main className="main-content">
        {activeTab === 'map' && (
          <>
            <div className="map-workspace">
              <MultiverseMap
                lang={lang}
                pack={activePack}
                multiverse={displayMultiverse}
                selectedWorldId={selectedWorldId}
                onSelectWorld={setSelectedWorldId}
                onOpenStory={handleOpenDossier}
                locks={locks}
                whatIfTargets={whatIfTargets}
                evidenceStates={evidenceStates}
                hasCustomCpt={hasCustomCpt}
              />
              <WhatIfPanel
                lang={lang}
                marketsMeta={activePack.marketsSnapshot.markets}
                whatIfTargets={whatIfTargets}
                locks={locks}
                liveDiagnostics={liveDiagnostics}
                multiverse={displayMultiverse}
                onChangeProb={handleChangeProb}
                onToggleLock={handleToggleLock}
              />
            </div>

            <div className="below-fold-grid">
              <TimelineScrubber
                lang={lang}
                pack={activePack}
                timelineCatalog={timelineCatalog}
                selectedStepId={selectedStepId}
                onSelectStep={handleSelectTimelineStep}
              />

              <div className="joint-strip">
                <div className="joint-strip-head">
                  <span>{t(lang, 'jointStripTitle')}</span>
                  {topDriver && (
                    <span className="top-driver-pill">
                      {t(lang, 'topDriverPrefix')}{' '}
                      <strong>
                        {topDriver.code} {pickText(topDriver.name, lang)}
                      </strong>{' '}
                      ({topDriver.mutualInfoBits.toFixed(2)} bits)
                    </span>
                  )}
                </div>
                <div className="joint-grid">
                  {displayMultiverse.jointForecasts.map((jf) => (
                    <div key={jf.id} className="joint-card" title={pickText(jf.note, lang)}>
                      <div className="joint-top">
                        <span className="joint-formula">{jf.formula}</span>
                        <span className="joint-pct">{(jf.probability * 100).toFixed(1)}%</span>
                      </div>
                      <div className="joint-label">{pickText(jf.label, lang)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'dossier' && (
          <ScenarioDossier
            lang={lang}
            pack={activePack}
            multiverse={displayMultiverse}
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
            multiverse={displayMultiverse}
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
            multiverse={displayMultiverse}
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
          customCpt={customCpt}
          multiverse={displayMultiverse}
          onClose={() => setShowShareModal(false)}
        />
      )}

      {showDuelModal && (
        <YouVsMarketModal
          lang={lang}
          pack={activePack}
          baselineProbs={multiverse.baselineMarginals}
          incomingChallenge={incomingChallenge}
          onApplyMyModel={handleApplyDuelModel}
          onClose={handleCloseDuel}
        />
      )}
    </div>
  );
}
