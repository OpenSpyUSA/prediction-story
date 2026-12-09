import React, { useMemo, useState, useCallback, useEffect } from 'react';
import { DEFAULT_PACK } from './packs/index.js';
import { DEFAULT_MARKET_PROBS, computeMultiverse } from './engine/probability.js';
import { detectInitialLang } from './i18n/ui.js';
import { decodeStateFromQuery } from './utils/urlState.js';
import Header from './components/Header.jsx';
import MultiverseMap from './components/MultiverseMap.jsx';
import WhatIfPanel from './components/WhatIfPanel.jsx';
import ScenarioDossier from './components/ScenarioDossier.jsx';
import ActorTrajectories from './components/ActorTrajectories.jsx';
import EvidenceAndAudit from './components/EvidenceAndAudit.jsx';
import ShareModal from './components/ShareModal.jsx';

const EVIDENCE_STORAGE_KEY = 'predictionstory_evidence_v2';
const LANG_STORAGE_KEY = 'predictionstory_lang';

function loadInitialAppState() {
  const urlState =
    typeof window !== 'undefined' ? decodeStateFromQuery(window.location.search) : {};

  let savedEvidence = {};
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(EVIDENCE_STORAGE_KEY);
      if (raw) savedEvidence = JSON.parse(raw);
    } catch {
      // ignore storage errors
    }
  }

  return {
    lang: urlState.lang || detectInitialLang(),
    activeTab: urlState.activeTab || 'map',
    selectedWorldId: urlState.selectedWorldId || 'W5',
    locks: urlState.locks || {},
    whatIfTargets: urlState.whatIfTargets || {},
    evidenceStates:
      Object.keys(urlState.evidenceStates || {}).length > 0
        ? urlState.evidenceStates
        : savedEvidence,
  };
}

export default function App() {
  const initial = useMemo(() => loadInitialAppState(), []);

  const [lang, setLang] = useState(initial.lang);
  const [baselineProbs, setBaselineProbs] = useState({ ...DEFAULT_MARKET_PROBS });
  const [whatIfTargets, setWhatIfTargets] = useState(initial.whatIfTargets);
  const [locks, setLocks] = useState(initial.locks);
  const [evidenceStates, setEvidenceStates] = useState(initial.evidenceStates);

  const [liveDiagnostics, setLiveDiagnostics] = useState([]);
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const [activeTab, setActiveTab] = useState(initial.activeTab);
  const [selectedWorldId, setSelectedWorldId] = useState(initial.selectedWorldId);
  const [selectedActorId, setSelectedActorId] = useState(DEFAULT_PACK.actors[0].id);
  const [showShareModal, setShowShareModal] = useState(false);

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
      window.localStorage.setItem(EVIDENCE_STORAGE_KEY, JSON.stringify(evidenceStates));
    } catch {
      // ignore
    }
  }, [evidenceStates]);

  const multiverse = useMemo(
    () =>
      computeMultiverse(whatIfTargets, baselineProbs, {
        evidenceItems: DEFAULT_PACK.evidenceSensors,
        evidenceStates,
        locks,
      }),
    [whatIfTargets, baselineProbs, evidenceStates, locks]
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

  const isModified = useMemo(
    () =>
      Object.keys(whatIfTargets).length > 0 ||
      activeLocksCount > 0 ||
      activeEvidenceCount > 0,
    [whatIfTargets, activeLocksCount, activeEvidenceCount]
  );

  const liveCount = useMemo(
    () => liveDiagnostics.filter((d) => d.status === 'live').length,
    [liveDiagnostics]
  );

  const applyMarketPayload = useCallback(
    (payload) => {
      if (!payload || !Array.isArray(payload.markets)) return;
      setLiveDiagnostics(payload.markets);
      setLastSyncedAt(payload.fetchedAt || new Date().toISOString());

      const nextBase = { ...baselineProbs };
      let updatedAny = false;
      for (const item of payload.markets) {
        if (item.status === 'live' && typeof item.liveProbability === 'number') {
          nextBase[item.id] = item.liveProbability;
          updatedAny = true;
        }
      }
      if (updatedAny) {
        setBaselineProbs(nextBase);
      }
    },
    [baselineProbs]
  );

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

  const handleChangeProb = useCallback((marketId, value) => {
    setWhatIfTargets((prev) => ({
      ...prev,
      [marketId]: value,
    }));
  }, []);

  const handleToggleLock = useCallback((marketId, targetBit) => {
    setLocks((prev) => {
      const next = { ...prev };
      if (next[marketId] === targetBit) {
        delete next[marketId];
      } else {
        next[marketId] = targetBit;
      }
      return next;
    });
    setWhatIfTargets((prev) => {
      const next = { ...prev };
      delete next[marketId];
      return next;
    });
  }, []);

  const handleApplyPreset = useCallback(
    (preset) => {
      if (preset.id === 'baseline') {
        setWhatIfTargets({});
        setLocks({});
      } else {
        setWhatIfTargets({ ...preset.probs });
        setLocks({ ...(preset.locks || {}) });
      }
      const simulated = computeMultiverse(
        preset.id === 'baseline' ? {} : preset.probs,
        baselineProbs,
        {
          evidenceItems: DEFAULT_PACK.evidenceSensors,
          evidenceStates,
          locks: preset.id === 'baseline' ? {} : preset.locks || {},
        }
      );
      setSelectedWorldId(simulated.mainstreamWorld.id);
    },
    [baselineProbs, evidenceStates]
  );

  const handleResetAll = useCallback(() => {
    setWhatIfTargets({});
    setLocks({});
    setEvidenceStates({});
  }, []);

  const handleSetEvidence = useCallback((sensorId, status) => {
    setEvidenceStates((prev) => {
      const next = { ...prev };
      if (status === 'pending') {
        delete next[sensorId];
      } else {
        next[sensorId] = status;
      }
      return next;
    });
  }, []);

  const handleClearEvidence = useCallback(() => {
    setEvidenceStates({});
  }, []);

  const handleOpenDossier = useCallback((worldId) => {
    setSelectedWorldId(worldId);
    setActiveTab('dossier');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpActor = useCallback((actorId) => {
    setSelectedActorId(actorId);
    setActiveTab('actors');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleApplyCounterfactual = useCallback((cf) => {
    if (cf.patchProbs === null) {
      setWhatIfTargets({});
      setLocks({});
    } else {
      setLocks({});
      setWhatIfTargets((prev) => ({
        ...prev,
        ...cf.patchProbs,
      }));
    }
    setSelectedWorldId(cf.targetWorldId);
    setActiveTab('dossier');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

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
        {activeTab === 'map' && (
          <div className="map-workspace">
            <MultiverseMap
              lang={lang}
              multiverse={multiverse}
              selectedWorldId={selectedWorldId}
              onSelectWorld={setSelectedWorldId}
              onOpenStory={handleOpenDossier}
              isModified={isModified}
              activeLocksCount={activeLocksCount}
              activeEvidenceCount={activeEvidenceCount}
            />
            <WhatIfPanel
              lang={lang}
              marketsMeta={DEFAULT_PACK.marketsSnapshot.markets}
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
            multiverse={multiverse}
            selectedWorldId={selectedWorldId}
            evidenceItems={DEFAULT_PACK.evidenceSensors}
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
            multiverse={multiverse}
            selectedActorId={selectedActorId}
            onSelectActor={setSelectedActorId}
            onOpenDossier={handleOpenDossier}
          />
        )}

        {activeTab === 'audit' && (
          <EvidenceAndAudit
            lang={lang}
            evidenceItems={DEFAULT_PACK.evidenceSensors}
            evidenceStates={evidenceStates}
            onSetEvidence={handleSetEvidence}
            onClearEvidence={handleClearEvidence}
            marketsMeta={DEFAULT_PACK.marketsSnapshot.markets}
            collapsedMarkets={DEFAULT_PACK.marketsSnapshot.collapsedMarkets}
            multiverse={multiverse}
            liveDiagnostics={liveDiagnostics}
            lastSyncedAt={lastSyncedAt}
            isSyncing={isSyncing}
            onRefreshLive={refreshLiveMarkets}
          />
        )}
      </main>

      {showShareModal && (
        <ShareModal
          lang={lang}
          activeTab={activeTab}
          selectedWorldId={selectedWorldId}
          locks={locks}
          whatIfTargets={whatIfTargets}
          evidenceStates={evidenceStates}
          multiverse={multiverse}
          onClose={() => setShowShareModal(false)}
        />
      )}
    </div>
  );
}
