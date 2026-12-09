import React, { useState } from 'react';
import { ExternalLink, RefreshCw, Database, Radio, Cpu, RotateCcw } from 'lucide-react';
import { CAUSAL_CPT, MARKET_ORDER } from '../engine/probability.js';
import { MARKET_SHORT_CODES } from '../engine/bayesian.js';
import { pickText, t } from '../i18n/ui.js';

export default function EvidenceAndAudit({
  lang,
  evidenceItems,
  evidenceStates,
  onSetEvidence,
  onClearEvidence,
  marketsMeta,
  collapsedMarkets,
  multiverse,
  liveDiagnostics,
  lastSyncedAt,
  isSyncing,
  onRefreshLive,
}) {
  const [subTab, setSubTab] = useState('sensors');
  const diagMap = Object.fromEntries(liveDiagnostics.map((d) => [d.id, d]));
  const allMarkets = [...marketsMeta, ...collapsedMarkets];

  const activeCount = Object.values(evidenceStates).filter(
    (s) => s === 'confirmed' || s === 'falsified'
  ).length;

  return (
    <section className="markets-layout" aria-label={t(lang, 'auditTitle')}>
      <div className="markets-banner">
        <div>
          <h1 className="stage-title">{t(lang, 'auditTitle')}</h1>
          <p className="stage-desc">{t(lang, 'auditDesc')}</p>
        </div>

        <div className="subtab-bar" role="tablist">
          <button
            type="button"
            className={`subtab-btn ${subTab === 'sensors' ? 'active' : ''}`}
            onClick={() => setSubTab('sensors')}
          >
            <Radio size={14} />
            <span>{t(lang, 'subtabSensors', activeCount)}</span>
          </button>
          <button
            type="button"
            className={`subtab-btn ${subTab === 'markets' ? 'active' : ''}`}
            onClick={() => setSubTab('markets')}
          >
            <Database size={14} />
            <span>{t(lang, 'subtabMarkets')}</span>
          </button>
          <button
            type="button"
            className={`subtab-btn ${subTab === 'dag' ? 'active' : ''}`}
            onClick={() => setSubTab('dag')}
          >
            <Cpu size={14} />
            <span>{t(lang, 'subtabDag')}</span>
          </button>
        </div>
      </div>

      {/* Sub-tab 1: 12 Pre-registered 2027-2028 Empirical Sensors */}
      {subTab === 'sensors' && (
        <>
          <div className="sensor-summary-bar">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <span className="badge badge-mainstream">
                {t(lang, 'activeMainstreamLabel')} {multiverse.mainstreamWorld.code}{' '}
                {pickText(multiverse.mainstreamWorld.title, lang)} ·{' '}
                {(multiverse.mainstreamWorld.probability * 100).toFixed(1)}%
              </span>
              <span className="badge badge-snapshot">
                {t(lang, 'activeSensorsLabel', activeCount, evidenceItems.length)}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {t(lang, 'sensorsHint')}
              </span>
            </div>

            {activeCount > 0 && (
              <button type="button" className="btn-ghost" onClick={onClearEvidence}>
                <RotateCcw size={13} />
                <span>{t(lang, 'clearSensorsBtn')}</span>
              </button>
            )}
          </div>

          <div className="market-cards-grid">
            {evidenceItems.map((sensor) => {
              const status = evidenceStates[sensor.id] || 'pending';
              return (
                <article
                  key={sensor.id}
                  className={`market-card sensor-card ${
                    status === 'confirmed'
                      ? 'is-confirmed'
                      : status === 'falsified'
                      ? 'is-falsified'
                      : ''
                  }`}
                >
                  <div className="market-card-top">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span className="code-tag">{sensor.code}</span>
                        <span className="badge badge-snapshot">{sensor.window}</span>
                        <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          {pickText(sensor.category, lang)}
                        </span>
                      </div>
                      <h3 style={{ margin: 0, fontSize: '0.98rem', lineHeight: 1.4 }}>
                        {pickText(sensor.title, lang)}
                      </h3>
                    </div>
                  </div>

                  <p className="market-basis">
                    <strong>{t(lang, 'criterionPrefix')}</strong> {pickText(sensor.criterion, lang)}
                  </p>

                  <div className="impact-pills">
                    {sensor.impacts.map((imp) => (
                      <span key={imp.marketId} className="badge badge-snapshot">
                        {MARKET_SHORT_CODES[imp.marketId]} · LR+={imp.lrConfirm}× / LR-={imp.lrFalsify}×
                      </span>
                    ))}
                  </div>

                  <div className="market-diag">
                    <span style={{ fontSize: '0.7rem' }}>{pickText(sensor.workbenchRef, lang)}</span>
                    <div className="sensor-btn-group">
                      <button
                        type="button"
                        className={`sensor-btn ${status === 'pending' ? 'active' : ''}`}
                        onClick={() => onSetEvidence(sensor.id, 'pending')}
                      >
                        {t(lang, 'sensorPending')}
                      </button>
                      <button
                        type="button"
                        className={`sensor-btn ${status === 'confirmed' ? 'active-confirm' : ''}`}
                        onClick={() => onSetEvidence(sensor.id, 'confirmed')}
                      >
                        {t(lang, 'sensorConfirm')}
                      </button>
                      <button
                        type="button"
                        className={`sensor-btn ${status === 'falsified' ? 'active-falsify' : ''}`}
                        onClick={() => onSetEvidence(sensor.id, 'falsified')}
                      >
                        {t(lang, 'sensorFalsify')}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      {/* Sub-tab 2: Real-world Prediction Markets */}
      {subTab === 'markets' && (
        <>
          <div className="sensor-summary-bar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span className="badge badge-snapshot">
                <Database size={12} />
                {t(lang, 'snapshotBadge')}
              </span>
              {lastSyncedAt && (
                <span className="badge badge-live">
                  {t(lang, 'lastSyncBadge', lastSyncedAt.slice(11, 19))}
                </span>
              )}
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {t(lang, 'm3InvertHint')}
              </span>
            </div>
            <button type="button" className="btn-primary" onClick={onRefreshLive} disabled={isSyncing}>
              <RefreshCw size={14} className={isSyncing ? 'spin' : ''} />
              <span>{isSyncing ? t(lang, 'probingBtn') : t(lang, 'probeLiveBtn')}</span>
            </button>
          </div>

          <div className="market-cards-grid">
            {allMarkets.map((item) => {
              const diag = diagMap[item.id];
              const isLive = diag?.status === 'live';
              const isCollapsed = Boolean(item.resolved);
              const currentProb = isCollapsed
                ? 0
                : multiverse.inputs[item.id] ?? item.snapshotProbability;

              return (
                <article key={item.id} className="market-card">
                  <div className="market-card-top">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span className="code-tag">{item.code}</span>
                        <span
                          className={`badge ${
                            isCollapsed
                              ? 'badge-collapsed'
                              : isLive
                              ? 'badge-live'
                              : 'badge-snapshot'
                          }`}
                        >
                          {isCollapsed
                            ? t(lang, 'settledLabel', item.resolved)
                            : isLive
                            ? 'LIVE'
                            : 'SNAPSHOT'}
                        </span>
                        {item.invert && <span className="badge badge-whatif">{t(lang, 'invertBadge')}</span>}
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {item.platform}
                        </span>
                      </div>
                      <h3 style={{ margin: 0, fontSize: '1.02rem' }}>{pickText(item.name, lang)}</h3>
                    </div>

                    <div className="market-prob-big">{(currentProb * 100).toFixed(1)}%</div>
                  </div>

                  <p className="market-question">{pickText(item.question, lang)}</p>

                  <p className="market-basis">
                    <strong>{t(lang, 'researchBasisLabel')}</strong> {pickText(item.researchBasis, lang)}
                  </p>

                  <div style={{ fontSize: '0.78rem', color: 'var(--accent-mainstream)' }}>
                    {t(lang, 'modelRoleLabel')} {pickText(item.drivesWorlds, lang)}
                  </div>

                  {diag?.matchedQuestion && (
                    <div className="matched-contract-box">
                      <span className="badge badge-live">
                        {diag.sourceUsed}
                        {diag.bettors ? ` · ${diag.bettors} traders` : ''}
                      </span>
                      <a
                        href={diag.matchedUrl || item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="matched-contract-link"
                      >
                        {diag.matchedQuestion} <ExternalLink size={11} style={{ verticalAlign: '-1px' }} />
                      </a>
                    </div>
                  )}

                  <div className="market-diag">
                    <span>{diag?.note || `Snapshot ${item.snapshotDate}`}</span>
                    <a href={item.url} target="_blank" rel="noreferrer">
                      {t(lang, 'sourceLink')} <ExternalLink size={11} style={{ verticalAlign: '-1px' }} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      {/* Sub-tab 3: Causal DAG CPT & Top-10 Atomic States Audit */}
      {subTab === 'dag' && (
        <div className="audit-grid">
          <section className="audit-panel">
            <h2 className="dossier-h2" style={{ marginTop: 0 }}>
              {t(lang, 'cptTitle')}
            </h2>
            <div className="cpt-list">
              {MARKET_ORDER.map((id) => {
                const node = CAUSAL_CPT[id];
                return (
                  <div key={id} className="cpt-card">
                    <div className="cpt-head">
                      <span>
                        <span className="code-tag" style={{ marginRight: 6 }}>
                          {node.code}
                        </span>
                        <strong>{pickText(node.name, lang)}</strong>
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--accent-market)' }}>
                        {t(lang, 'posteriorLabel')} {(multiverse.inputs[id] * 100).toFixed(1)}%
                      </span>
                    </div>

                    {node.parents.length === 0 ? (
                      <div className="cpt-meta">{t(lang, 'rootPriorLabel', (node.prior * 100).toFixed(0))}</div>
                    ) : (
                      <div className="cpt-table-row">
                        <span className="cpt-meta">
                          {t(lang, 'parentsLabel')} {node.parents.map((p) => MARKET_SHORT_CODES[p]).join(', ')}
                        </span>
                        <div className="cpt-cells">
                          {Object.entries(node.table).map(([k, v]) => (
                            <span key={k} className="cpt-cell">
                              ({k}) → {(v * 100).toFixed(0)}%
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="cpt-rationale">{pickText(node.rationale, lang)}</div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="audit-panel">
            <h2 className="dossier-h2" style={{ marginTop: 0 }}>
              {t(lang, 'topAtomicTitle')}
            </h2>
            <p style={{ margin: '0 0 12px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {t(lang, 'topAtomicDesc')}
            </p>
            <div className="atomic-table-wrap">
              <table className="atomic-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>M1</th>
                    <th>M2</th>
                    <th>M3</th>
                    <th>M4</th>
                    <th>M5</th>
                    <th>M6</th>
                    <th>{t(lang, 'colWorld')}</th>
                    <th style={{ textAlign: 'right' }}>{t(lang, 'colPosterior')}</th>
                  </tr>
                </thead>
                <tbody>
                  {multiverse.topAtomicStates.map((st) => (
                    <tr key={st.mask}>
                      <td>{st.rank}</td>
                      {MARKET_ORDER.map((mid) => (
                        <td key={mid} className={st.assignment[mid] === 1 ? 'bit-yes' : 'bit-no'}>
                          {st.assignment[mid] === 1 ? '✓' : '✗'}
                        </td>
                      ))}
                      <td>
                        <span className="code-tag">{st.worldId}</span>
                      </td>
                      <td style={{ textAlign: 'right', fontWeight: 700 }}>
                        {(st.prob * 100).toFixed(2)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
