import React from 'react';
import { SlidersHorizontal, Lock } from 'lucide-react';
import { pickText, t } from '../i18n/ui.js';

function barColor(tier) {
  if (tier === 'mainstream') return '#F5B749';
  if (tier === 'tail') return '#FB7185';
  if (tier === 'collapsed') return '#64748B';
  return '#38BDF8';
}

export default function WhatIfPanel({
  lang,
  pack,
  marketsMeta,
  whatIfTargets,
  locks,
  liveDiagnostics,
  multiverse,
  selectedWorldId,
  onChangeProb,
  onToggleLock,
  onApplyPreset,
  onSelectWorld,
}) {
  const diagMap = Object.fromEntries(liveDiagnostics.map((d) => [d.id, d]));
  const presets = pack?.presets || [];

  return (
    <aside className="whatif-panel" aria-label={t(lang, 'consoleTitle')}>
      <div className="panel-head">
        <div>
          <h2>
            <SlidersHorizontal size={15} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            {t(lang, 'consoleTitle')}
          </h2>
          <p>{t(lang, 'consoleDesc')}</p>
        </div>
      </div>

      {/* Scenario Presets */}
      <div>
        <div className="sidebar-heading" style={{ margin: '0 0 6px' }}>
          {t(lang, 'presetsHeading')}
        </div>
        <div className="preset-grid">
          {presets.map((preset) => {
            const sameLocks =
              Object.keys(locks).length === Object.keys(preset.locks || {}).length &&
              Object.entries(preset.locks || {}).every(([k, v]) => locks[k] === v);
            const sameTargets =
              preset.id === 'baseline'
                ? Object.keys(whatIfTargets).length === 0 && sameLocks
                : sameLocks &&
                  Object.entries(preset.probs).every(
                    ([k, v]) => Math.abs((multiverse.inputs[k] ?? 0) - v) < 0.015
                  );

            return (
              <button
                key={preset.id}
                type="button"
                className={`preset-btn ${sameTargets ? 'active' : ''}`}
                onClick={() => onApplyPreset(preset)}
              >
                <span className="preset-name">{pickText(preset.name, lang)}</span>
                <span className="preset-sub">{pickText(preset.subtitle, lang)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 6 Market Sliders + Hard Conditioning Locks */}
      <div className="slider-list">
        {marketsMeta.map((market) => {
          const val = multiverse.inputs[market.id] ?? market.snapshotProbability;
          const base = multiverse.baselineMarginals[market.id] ?? market.snapshotProbability;
          const delta = val - base;
          const lockVal = locks[market.id];
          const isLocked = lockVal === 0 || lockVal === 1;
          const isDirectTarget = Object.prototype.hasOwnProperty.call(whatIfTargets, market.id);
          const isLinkedShift = !isLocked && !isDirectTarget && Math.abs(delta) >= 0.008;
          const diag = diagMap[market.id];
          const isLive = diag?.status === 'live';
          const isLiveRef = isLive && (market.liveApplyMode || diag?.liveApplyMode) === 'reference';
          const feedTag = isLiveRef
            ? `${t(lang, 'liveRefBadge')} ${diag?.liveProbability != null ? `${(diag.liveProbability * 100).toFixed(0)}%` : ''}`
            : isLive
            ? 'LIVE'
            : 'SNAPSHOT';

          return (
            <div
              key={market.id}
              className={`slider-item ${
                isLocked ? 'locked' : isDirectTarget ? 'modified' : isLinkedShift ? 'linked' : ''
              }`}
            >
              <div className="slider-top">
                <span className="slider-label">
                  <span className="code-tag">{market.code}</span>
                  <span>{pickText(market.shortName, lang)}</span>
                </span>

                <div className="slider-controls-right">
                  <div className="lock-btn-group" role="group" aria-label={`${market.code} Lock`}>
                    <button
                      type="button"
                      className={`lock-btn ${lockVal === 1 ? 'active-yes' : ''}`}
                      onClick={() => onToggleLock(market.id, 1)}
                      title={t(lang, 'lockYesTitle')}
                    >
                      YES
                    </button>
                    <button
                      type="button"
                      className={`lock-btn ${lockVal === 0 ? 'active-no' : ''}`}
                      onClick={() => onToggleLock(market.id, 0)}
                      title={t(lang, 'lockNoTitle')}
                    >
                      NO
                    </button>
                  </div>

                  <span className="slider-numbers">
                    {Math.abs(delta) >= 0.008 && (
                      <span className={delta >= 0 ? 'delta-pos' : 'delta-neg'}>
                        {delta >= 0 ? '+' : ''}
                        {(delta * 100).toFixed(0)}%
                      </span>
                    )}
                    <strong>{(val * 100).toFixed(0)}%</strong>
                  </span>
                </div>
              </div>

              <input
                type="range"
                min="0.02"
                max="0.98"
                step="0.01"
                value={Math.min(0.98, Math.max(0.02, val))}
                disabled={isLocked}
                aria-label={`${market.code} ${pickText(market.shortName, lang)}`}
                className="range-input"
                onChange={(e) => onChangeProb(market.id, parseFloat(e.target.value))}
              />

              <div className="slider-foot">
                <span>
                  <i
                    className={`dot ${isLive ? 'dot-live' : 'dot-collapsed'}`}
                    style={{ width: 6, height: 6, marginRight: 5 }}
                  />
                  {isLocked ? (
                    <>
                      <Lock size={10} style={{ verticalAlign: '-1px', marginRight: 3 }} />
                      {lockVal === 1 ? t(lang, 'lockedYesFoot') : t(lang, 'lockedNoFoot')}
                    </>
                  ) : isLinkedShift ? (
                    t(lang, 'linkedShiftFoot', (base * 100).toFixed(0))
                  ) : (
                    `${feedTag} · ${t(lang, 'baseFoot', (base * 100).toFixed(0))}`
                  )}
                </span>
                <span>{market.platform}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live World Ranking & Entropy */}
      <div className="dist-section">
        <div className="dist-header">
          <span>{t(lang, 'worldWeightsTitle')}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.71rem' }}>
            {t(lang, 'entropyLabel', multiverse.entropyBits.toFixed(2), multiverse.maxEntropyBits.toFixed(2))}
          </span>
        </div>

        {multiverse.sortedLivingWorlds.map((world) => {
          const isSelected = world.id === selectedWorldId;
          return (
            <div
              key={world.id}
              className="dist-row"
              onClick={() => onSelectWorld(world.id)}
              style={{
                background: isSelected ? 'rgba(255,255,255,0.06)' : undefined,
                opacity: world.dynamicallyCollapsed ? 0.55 : 1,
              }}
            >
              <span className="dist-name">
                <strong style={{ fontFamily: 'var(--font-mono)', marginRight: 4 }}>
                  {world.code}
                </strong>
                {pickText(world.title, lang)}
              </span>
              <div className="dist-bar-track">
                <div
                  className="dist-bar-fill"
                  style={{
                    width: `${world.dynamicallyCollapsed ? 0 : Math.max(world.probability * 100, 2)}%`,
                    backgroundColor: barColor(world.tier),
                  }}
                />
              </div>
              <span className="dist-pct">{(world.probability * 100).toFixed(1)}%</span>
            </div>
          );
        })}
      </div>

      {/* Mutual Information Sensitivity Ranking */}
      <div className="dist-section">
        <div className="dist-header">
          <span>{t(lang, 'sensitivityTitle')}</span>
        </div>
        {multiverse.sensitivity.slice(0, 4).map((item) => (
          <div key={item.marketId} className="sens-row">
            <span className="sens-name">
              <span className="code-tag" style={{ marginRight: 5 }}>
                {item.code}
              </span>
              {pickText(item.name, lang)}
            </span>
            <span className="sens-val">
              {item.isLocked ? t(lang, 'lockedLabel') : `${item.mutualInfoBits.toFixed(2)} bits`}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}
