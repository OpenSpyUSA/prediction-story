import React from 'react';
import { pickText, t } from '../i18n/ui.js';

export default function WhatIfPanel({
  lang,
  marketsMeta,
  whatIfTargets,
  locks,
  liveDiagnostics,
  multiverse,
  onChangeProb,
  onToggleLock,
}) {
  const diagMap = Object.fromEntries(liveDiagnostics.map((d) => [d.id, d]));

  return (
    <aside className="whatif-panel" aria-label={t(lang, 'consoleTitle')}>
      <div className="panel-head">
        <h2>
          {t(lang, 'consoleTitle')} ({marketsMeta.length})
        </h2>
        <span className="panel-head-sub">{t(lang, 'consoleDesc')}</span>
      </div>

      <div className="poly-market-list">
        {marketsMeta.map((market) => {
          const val = multiverse.inputs[market.id] ?? market.snapshotProbability;
          const base = multiverse.baselineMarginals[market.id] ?? market.snapshotProbability;
          const delta = val - base;
          const lockVal = locks[market.id];
          const isLocked = lockVal === 0 || lockVal === 1;
          const isDirectTarget = Object.prototype.hasOwnProperty.call(whatIfTargets, market.id);
          const isShifted = !isLocked && (isDirectTarget || Math.abs(delta) >= 0.008);
          const diag = diagMap[market.id];
          const isLive = diag?.status === 'live';

          const yesPct = Math.round(val * 100);
          const noPct = 100 - yesPct;

          const cardStateClass =
            lockVal === 1
              ? 'is-locked-yes'
              : lockVal === 0
              ? 'is-locked-no'
              : isShifted
              ? 'is-shifted'
              : '';

          return (
            <div key={market.id} className={`poly-market-card ${cardStateClass}`}>
              <div className="poly-card-top">
                <div className="poly-card-title" title={pickText(market.question, lang)}>
                  <span className="code-tag">{market.code}</span>
                  {isLive && <span className="poly-live-dot" title="LIVE Market Feed" />}
                  <span className="poly-card-title-text">{pickText(market.shortName, lang)}</span>
                </div>

                <div className="poly-card-odds">
                  {Math.abs(delta) >= 0.008 && (
                    <span className={delta >= 0 ? 'delta-pos' : 'delta-neg'}>
                      {delta >= 0 ? '+' : ''}
                      {(delta * 100).toFixed(0)}%
                    </span>
                  )}
                  <span className="poly-card-pct">{yesPct}%</span>
                </div>
              </div>

              {/* Polymarket-style Split Yes / No Buttons */}
              <div className="poly-btn-pair" role="group" aria-label={`${market.code} Yes/No`}>
                <button
                  type="button"
                  className={`poly-yes-btn ${lockVal === 1 ? 'active' : ''}`}
                  onClick={() => onToggleLock(market.id, 1)}
                  title={t(lang, 'lockYesTitle')}
                >
                  <span>{lockVal === 1 ? '✓ Yes' : 'Yes'}</span>
                  <span>{yesPct}%</span>
                </button>
                <button
                  type="button"
                  className={`poly-no-btn ${lockVal === 0 ? 'active' : ''}`}
                  onClick={() => onToggleLock(market.id, 0)}
                  title={t(lang, 'lockNoTitle')}
                >
                  <span>{lockVal === 0 ? '✓ No' : 'No'}</span>
                  <span>{noPct}%</span>
                </button>
              </div>

              <div className="poly-slider-row">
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
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
