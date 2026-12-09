import React from 'react';
import { ArrowRight, Sparkles, Archive, Compass } from 'lucide-react';
import { pickText, t } from '../i18n/ui.js';
import LiveDispatch from './LiveDispatch.jsx';

const REGIME_POS = {
  R1: { x: 400, y: 118 },
  R2: { x: 400, y: 270 },
  R3: { x: 400, y: 422 },
};

const WORLD_POS = {
  W1: { x: 745, y: 66 },
  W2: { x: 745, y: 158 },
  W3: { x: 745, y: 250 },
  W4: { x: 745, y: 342 },
  W5: { x: 745, y: 434 },
  W6: { x: 745, y: 526 },
  W0: { x: 400, y: 564 },
};

const ORIGIN_POS = { x: 118, y: 270 };

function tierColor(tier) {
  if (tier === 'mainstream') return '#F5B749';
  if (tier === 'tail') return '#FB7185';
  if (tier === 'collapsed') return '#64748B';
  return '#38BDF8';
}

function tierLabel(world, lang) {
  if (world.dynamicallyCollapsed) return t(lang, 'tierExcluded');
  if (world.tier === 'mainstream') return t(lang, 'tierMainstream');
  if (world.tier === 'tail') return t(lang, 'tierTail');
  if (world.tier === 'collapsed') return t(lang, 'tierCollapsed');
  return t(lang, 'tierContender');
}

function bezierPath(x1, y1, x2, y2) {
  const dx = (x2 - x1) * 0.52;
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

export default function MultiverseMap({
  lang,
  pack,
  multiverse,
  selectedWorldId,
  onSelectWorld,
  onOpenStory,
  isModified,
  activeLocksCount,
  activeEvidenceCount,
  locks = {},
  evidenceStates = {},
  hasCustomCpt = false,
}) {
  const scenarios = pack?.scenarios || {};
  const selectedWorld =
    multiverse.allWorlds.find((w) => w.id === selectedWorldId) || multiverse.mainstreamWorld;
  const selectedScenario = scenarios[selectedWorld.id] || scenarios[multiverse.mainstreamWorld.id];
  const firstIndicator = selectedScenario?.earlyIndicators?.[0];
  const topDriver = multiverse.sensitivity?.[0];

  const regimeMap = Object.fromEntries(multiverse.regimes.map((r) => [r.id, r]));
  const peakPct = Math.round((multiverse.collapsedWorld?.peakProbability || 0.24) * 100);

  return (
    <section className="map-stage-card" aria-label={t(lang, 'mapTitle')}>
      <div className="stage-header">
        <div>
          <h1 className="stage-title">{pickText(pack?.manifest?.title, lang) || t(lang, 'mapTitle')}</h1>
          <p className="stage-desc">{pickText(pack?.manifest?.description, lang) || t(lang, 'mapDesc')}</p>
        </div>

        <div className="legend-row">
          <span className="legend-item">
            <i className="dot dot-mainstream" /> {t(lang, 'legendMainstream')}
          </span>
          <span className="legend-item">
            <i className="dot dot-contender" /> {t(lang, 'legendContender')}
          </span>
          <span className="legend-item">
            <i className="dot dot-tail" /> {t(lang, 'legendTail')}
          </span>
          <span className="legend-item">
            <i className="dot dot-collapsed" /> {t(lang, 'legendCollapsed')}
          </span>
          {hasCustomCpt && (
            <span className="badge badge-whatif">{t(lang, 'customCptBadge')}</span>
          )}
          {activeEvidenceCount > 0 && (
            <span className="badge badge-live">{t(lang, 'badgeSensors', activeEvidenceCount)}</span>
          )}
          {activeLocksCount > 0 && (
            <span className="badge badge-whatif">{t(lang, 'badgeLocks', activeLocksCount)}</span>
          )}
          {isModified && activeLocksCount === 0 && activeEvidenceCount === 0 && !hasCustomCpt && (
            <span className="badge badge-whatif">{t(lang, 'badgeWhatIf')}</span>
          )}
        </div>
      </div>

      <LiveDispatch
        lang={lang}
        pack={pack}
        multiverse={multiverse}
        locks={locks}
        evidenceStates={evidenceStates}
        hasCustomCpt={hasCustomCpt}
      />

      <div className="svg-wrap">
        <svg viewBox="0 0 920 610" className="multiverse-svg" role="img" aria-label="Multiverse SVG">
          <defs>
            <filter id="glow-amber" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <text x="118" y="28" textAnchor="middle" fill="#66738A" fontSize="10.5" fontFamily="monospace">
            {t(lang, 'colOrigin')}
          </text>
          <text x="400" y="28" textAnchor="middle" fill="#66738A" fontSize="10.5" fontFamily="monospace">
            {t(lang, 'colRegimes')}
          </text>
          <text x="745" y="28" textAnchor="middle" fill="#66738A" fontSize="10.5" fontFamily="monospace">
            {t(lang, 'colWorlds')}
          </text>

          {/* Edges: Origin -> Regimes */}
          {multiverse.regimes.map((regime) => {
            const target = REGIME_POS[regime.id];
            const isHighlighted = selectedWorld.regimeId === regime.id;
            const isZero = regime.probability < 1e-9;
            const strokeW = isZero ? 1.2 : 1.6 + regime.probability * 10;
            const pathD = bezierPath(ORIGIN_POS.x + 82, ORIGIN_POS.y, target.x - 102, target.y);
            return (
              <g key={`e-origin-${regime.id}`}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={isZero ? '#475569' : isHighlighted ? '#38BDF8' : 'rgba(148, 163, 184, 0.28)'}
                  strokeWidth={strokeW}
                  strokeDasharray={isZero ? '4 4' : undefined}
                  strokeOpacity={isZero ? 0.35 : isHighlighted ? 0.85 : 0.45}
                />
                {!isZero && regime.probability >= 0.08 && (
                  <path
                    d={pathD}
                    fill="none"
                    className="flow-edge"
                    stroke={isHighlighted ? '#7DD3FC' : '#94A3B8'}
                    strokeWidth={Math.max(1.2, strokeW * 0.42)}
                    strokeOpacity={isHighlighted ? 0.72 : 0.32}
                    style={{ animationDuration: `${Math.max(2.1, 6.4 - regime.probability * 4.5).toFixed(2)}s` }}
                  />
                )}
              </g>
            );
          })}

          {/* Edge: Origin -> Collapsed W0 */}
          <path
            d={bezierPath(ORIGIN_POS.x + 60, ORIGIN_POS.y + 34, WORLD_POS.W0.x - 120, WORLD_POS.W0.y)}
            fill="none"
            stroke="#64748B"
            strokeWidth={1.6}
            strokeDasharray="5 5"
            strokeOpacity={selectedWorld.id === 'W0' ? 0.9 : 0.45}
          />

          {/* Edges: Regimes -> Living Worlds */}
          {multiverse.livingWorlds.map((world) => {
            const source = REGIME_POS[world.regimeId];
            const target = WORLD_POS[world.id];
            const isSelected = world.id === selectedWorld.id;
            const color = tierColor(world.tier);
            const isZero = world.dynamicallyCollapsed;
            const strokeW = isZero ? 1.2 : 1.4 + world.probability * 16;
            const pathD = bezierPath(source.x + 102, source.y, target.x - 134, target.y);
            return (
              <g key={`e-${world.regimeId}-${world.id}`}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={color}
                  strokeWidth={strokeW}
                  strokeDasharray={isZero ? '4 4' : undefined}
                  strokeOpacity={isZero ? 0.28 : isSelected ? 0.95 : world.isMainstream ? 0.72 : 0.36}
                />
                {!isZero && world.probability >= 0.04 && (
                  <path
                    d={pathD}
                    fill="none"
                    className="flow-edge"
                    stroke={color}
                    strokeWidth={Math.max(1.2, strokeW * 0.4)}
                    strokeOpacity={isSelected || world.isMainstream ? 0.85 : 0.48}
                    style={{ animationDuration: `${Math.max(1.8, 6.2 - world.probability * 8.5).toFixed(2)}s` }}
                  />
                )}
              </g>
            );
          })}

          {/* Origin Node */}
          <g transform={`translate(${ORIGIN_POS.x}, ${ORIGIN_POS.y})`}>
            <rect
              x="-82"
              y="-42"
              width="164"
              height="84"
              rx="12"
              fill="#141C2C"
              stroke="#38BDF8"
              strokeWidth="1.8"
            />
            <text x="0" y="-13" textAnchor="middle" fill="#38BDF8" fontSize="11" fontFamily="monospace">
              2026-12-08
            </text>
            <text x="0" y="9" textAnchor="middle" fill="#EDE9DF" fontSize="14.5" fontWeight="700">
              {t(lang, 'originTitle')}
            </text>
            <text x="0" y="28" textAnchor="middle" fill="#9AA5B8" fontSize="10">
              {t(lang, 'originSub')}
            </text>
          </g>

          {/* Regime Nodes */}
          {multiverse.regimes.map((regime) => {
            const pos = REGIME_POS[regime.id];
            const isActivePath = selectedWorld.regimeId === regime.id;
            const isZero = regime.probability < 1e-9;
            const regimeName = pickText(regime.name, lang);
            return (
              <g key={regime.id} transform={`translate(${pos.x}, ${pos.y})`} opacity={isZero ? 0.55 : 1}>
                <rect
                  x="-102"
                  y="-36"
                  width="204"
                  height="72"
                  rx="11"
                  fill="#0E131F"
                  stroke={isZero ? '#475569' : isActivePath ? '#38BDF8' : 'rgba(148,163,184,0.32)'}
                  strokeWidth={isActivePath ? 1.8 : 1.1}
                  strokeDasharray={isZero ? '4 4' : undefined}
                />
                <text x="-86" y="-12" fill="#9AA5B8" fontSize="11" fontFamily="monospace">
                  {regime.code}
                </text>
                <text x="86" y="-12" textAnchor="end" fill={isZero ? '#64748B' : '#38BDF8'} fontSize="13" fontWeight="700" fontFamily="monospace">
                  {(regime.probability * 100).toFixed(1)}%
                </text>
                <text
                  x="0"
                  y="11"
                  textAnchor="middle"
                  fill="#EDE9DF"
                  fontSize={lang === 'en' ? '12.5' : '14'}
                  fontWeight="600"
                >
                  {regimeName}
                </text>
                <text x="0" y="26" textAnchor="middle" fill="#66738A" fontSize="9.5">
                  {regime.enName}
                </text>
              </g>
            );
          })}

          {/* Living World Nodes W1..W6 */}
          {multiverse.livingWorlds.map((world) => {
            const pos = WORLD_POS[world.id];
            const isSelected = world.id === selectedWorld.id;
            const color = tierColor(world.tier);
            const pct = (world.probability * 100).toFixed(1);
            const deltaPct = (world.delta * 100).toFixed(1);
            const showDelta = Math.abs(world.delta) >= 0.002;
            const titleText = pickText(world.title, lang);

            return (
              <g
                key={world.id}
                className="svg-node"
                transform={`translate(${pos.x}, ${pos.y})`}
                opacity={world.dynamicallyCollapsed ? 0.58 : 1}
                onClick={() => onSelectWorld(world.id)}
              >
                <rect
                  x="-134"
                  y="-34"
                  width="268"
                  height="68"
                  rx="11"
                  fill={isSelected ? '#1A2438' : '#101624'}
                  stroke={color}
                  strokeWidth={isSelected ? 2.4 : world.isMainstream ? 1.8 : 1.1}
                  strokeDasharray={world.dynamicallyCollapsed ? '5 4' : undefined}
                  filter={world.isMainstream ? 'url(#glow-amber)' : undefined}
                />
                <text x="-118" y="-12" fill={color} fontSize="10.5" fontWeight="700" fontFamily="monospace">
                  {world.dynamicallyCollapsed ? `${world.code} · ${t(lang, 'factExcludedTag')}` : `${world.code} · #${world.rank}`}
                </text>
                <text x="118" y="-12" textAnchor="end" fill={color} fontSize="14.5" fontWeight="700" fontFamily="monospace">
                  {pct}%
                </text>
                <text
                  x="-118"
                  y="9"
                  fill="#EDE9DF"
                  fontSize={lang === 'en' ? '13' : '14'}
                  fontWeight="700"
                >
                  {titleText}
                </text>
                {showDelta && (
                  <text
                    x="118"
                    y="9"
                    textAnchor="end"
                    fill={world.delta >= 0 ? '#34D399' : '#FB7185'}
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="monospace"
                  >
                    {world.delta >= 0 ? '+' : ''}
                    {deltaPct}%
                  </text>
                )}
                <text x="-118" y="25" fill="#7D8BA1" fontSize="9.5" fontFamily="monospace">
                  {world.equationNote}
                </text>
              </g>
            );
          })}

          {/* Collapsed Historical Branch W0 */}
          <g
            className="svg-node"
            transform={`translate(${WORLD_POS.W0.x}, ${WORLD_POS.W0.y})`}
            onClick={() => onSelectWorld('W0')}
          >
            <rect
              x="-120"
              y="-30"
              width="240"
              height="60"
              rx="10"
              fill={selectedWorld.id === 'W0' ? '#171E2C' : '#0B0F18'}
              stroke="#64748B"
              strokeWidth={selectedWorld.id === 'W0' ? 2 : 1.2}
              strokeDasharray="5 4"
            />
            <text x="-104" y="-7" fill="#94A3B8" fontSize="10" fontFamily="monospace">
              {t(lang, 'collapsedNodeTag')}
            </text>
            <text x="104" y="-7" textAnchor="end" fill="#94A3B8" fontSize="12.5" fontWeight="700" fontFamily="monospace">
              0.0%
            </text>
            <text x="-104" y="15" fill="#CBD5E1" fontSize="13" fontWeight="600">
              {pickText(multiverse.collapsedWorld.title, lang)}
            </text>
            <text x="104" y="15" textAnchor="end" fill="#64748B" fontSize="9.5" fontFamily="monospace">
              {lang === 'zh' ? `峰值 ~${peakPct}%` : `Peak ~${peakPct}%`}
            </text>
          </g>
        </svg>
      </div>

      {/* 64-State Joint Risk Telemetry Strip */}
      <div className="joint-strip">
        <div className="joint-strip-head">
          <span>
            <Compass size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
            {t(lang, 'jointStripTitle')}
          </span>
          {topDriver && (
            <span className="top-driver-pill">
              {t(lang, 'topDriverPrefix')}{' '}
              <strong>
                {topDriver.code} {pickText(topDriver.name, lang)}
              </strong>{' '}
              {t(
                lang,
                'topDriverExplain',
                topDriver.mutualInfoBits.toFixed(2),
                (topDriver.shareOfEntropy * 100).toFixed(0)
              )}
            </span>
          )}
        </div>
        <div className="joint-grid">
          {multiverse.jointForecasts.map((jf) => (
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

      {/* Selected World Summary Bar */}
      <div className={`selected-preview ${selectedWorld.collapsed ? 'is-collapsed' : ''}`}>
        <div>
          <div className="preview-meta">
            <span className={`badge badge-${selectedWorld.tier}`}>
              {selectedWorld.collapsed ? <Archive size={11} /> : <Sparkles size={11} />}
              {selectedWorld.code} · {tierLabel(selectedWorld, lang)}
            </span>
            <span className="badge badge-snapshot">
              {t(lang, 'probLabel')} {(selectedWorld.probability * 100).toFixed(1)}%
            </span>
            <span className="badge badge-snapshot">{selectedWorld.equationNote}</span>
            {selectedWorld.regimeId && (
              <span className="badge badge-snapshot">
                {t(lang, 'regimeLabel')}: {pickText(regimeMap[selectedWorld.regimeId].name, lang)} (
                {(regimeMap[selectedWorld.regimeId].probability * 100).toFixed(1)}%)
              </span>
            )}
          </div>

          <h3 className="preview-title">
            {selectedWorld.code} · {pickText(selectedScenario.title, lang)}{' '}
            {lang === 'zh' ? `（${selectedScenario.horizon}）` : `(${selectedScenario.horizon})`}
          </h3>
          <p className="preview-question">{pickText(selectedScenario.coreThesis, lang)}</p>
          <p className="preview-causal">
            {pickText(selectedScenario.causalSummary, lang)}
            {firstIndicator
              ? ` | ${t(lang, 'firstIndicatorPrefix')} (${firstIndicator.window}): ${pickText(
                  firstIndicator.signal,
                  lang
                )}`
              : ''}
          </p>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => onOpenStory(selectedWorld.id)}
        >
          <span>{t(lang, 'openDossierBtn')}</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
}
