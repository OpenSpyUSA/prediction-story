import React, { useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { pickText, t } from '../i18n/ui.js';

const REGIME_POS = {
  R1: { x: 392, y: 96 },
  R2: { x: 392, y: 242 },
  R3: { x: 392, y: 388 },
};

const WORLD_POS = {
  W1: { x: 748, y: 58 },
  W2: { x: 748, y: 135 },
  W3: { x: 748, y: 212 },
  W4: { x: 748, y: 289 },
  W5: { x: 748, y: 366 },
  W6: { x: 748, y: 443 },
  W0: { x: 392, y: 484 },
};

const ORIGIN_POS = { x: 112, y: 242 };

function tierStrokeVar(tier) {
  if (tier === 'mainstream') return 'var(--poly-blue)';
  if (tier === 'tail') return 'var(--accent-tail)';
  if (tier === 'collapsed') return 'var(--accent-collapsed)';
  return 'var(--accent-market)';
}

function bezierPath(x1, y1, x2, y2) {
  const dx = (x2 - x1) * 0.52;
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

function buildCompactVerdict({ pack, multiverse, lang, locks, whatIfTargets, evidenceStates, hasCustomCpt }) {
  const lead = multiverse.mainstreamWorld;
  const leadPct = (lead.probability * 100).toFixed(1);
  const lockedEntries = Object.entries(locks || {}).filter(([, v]) => v === 0 || v === 1);
  const sensorCount = Object.values(evidenceStates || {}).filter(
    (s) => s === 'confirmed' || s === 'falsified'
  ).length;
  const sliderCount = Object.keys(whatIfTargets || {}).length;
  const isTimelineShift =
    multiverse.timelineMode === 'history' || multiverse.timelineMode === 'future-sim';

  const isConditioned =
    lockedEntries.length > 0 || sensorCount > 0 || sliderCount > 0 || hasCustomCpt || isTimelineShift;

  if (!isConditioned) {
    const id = pack?.manifest?.id;
    if (id === 'civilization-2026-2033') {
      const m1Pct = ((multiverse.inputs.M1_AGI_DISCOVERY ?? 0.55) * 100).toFixed(0);
      return {
        isShockwave: false,
        tag: lang === 'zh' ? '分岔悖论' : 'PARADOX',
        text:
          lang === 'zh'
            ? `AI 科研破壁有 ${m1Pct}% 胜算，但突破后分流为 4 条竞争支线——单一最高概率世界仍是 ${lead.code} ${pickText(lead.title, 'zh')} (${leadPct}%)。`
            : `AI R&D trades at ${m1Pct}% Yes, yet splits across 4 choke points—leaving ${lead.code} ${pickText(lead.title, 'en')} #1 at ${leadPct}%.`,
      };
    }
    if (id === 'us-macro-2028-2032') {
      const p1Pct = ((multiverse.inputs.P1_AI_LABOR ?? 0.48) * 100).toFixed(0);
      const p2Pct = ((multiverse.inputs.P2_TARIFF_INFLATION ?? 0.52) * 100).toFixed(0);
      return {
        isShockwave: false,
        tag: lang === 'zh' ? '宏观三难' : 'PARADOX',
        text:
          lang === 'zh'
            ? `${p1Pct}% 白领替代撞上 ${p2Pct}% 粘性通胀，就业、物价与美债难以兼顾，${lead.code} ${pickText(lead.title, 'zh')} (${leadPct}%) 暂居榜首。`
            : `${p1Pct}% AI labor shock meets ${p2Pct}% sticky inflation—leaving ${lead.code} ${pickText(lead.title, 'en')} leading at ${leadPct}%.`,
      };
    }
    const s1NoPct = ((1 - (multiverse.inputs.S1_STRAIT_CRISIS ?? 0.14)) * 100).toFixed(0);
    const r2Pct = ((multiverse.regimes.find((r) => r.id === 'R2')?.probability ?? 0.51) * 100).toFixed(1);
    return {
      isShockwave: false,
      tag: lang === 'zh' ? '冷战悖论' : 'PARADOX',
      text:
        lang === 'zh'
          ? `台海有 ${s1NoPct}% 概率避免热战，但断供与矿产反制仍将全球推入 ${r2Pct}% 概率的硅基消耗冷战。`
          : `${s1NoPct}% peaceful Strait odds still drive a ${r2Pct}% Silicon Cold War via tool embargoes & mineral retaliation.`,
    };
  }

  let biggestInduced = null;
  for (const varId of pack.variableOrder || []) {
    if (locks[varId] === 0 || locks[varId] === 1) continue;
    if (Object.prototype.hasOwnProperty.call(whatIfTargets, varId)) continue;
    const nowP = multiverse.inputs?.[varId];
    const baseP = multiverse.baselineMarginals?.[varId];
    if (!Number.isFinite(nowP) || !Number.isFinite(baseP)) continue;
    const diff = nowP - baseP;
    if (Math.abs(diff) >= 0.015 && (!biggestInduced || Math.abs(diff) > Math.abs(biggestInduced.diff))) {
      biggestInduced = {
        code: pack.shortCodes[varId],
        baseP,
        nowP,
        diff,
        isRoot: !pack.causalCpt[varId]?.parents?.length,
      };
    }
  }

  const lockTag = lockedEntries
    .map(([id, bit]) => `${pack.shortCodes[id]}=${bit === 1 ? 'YES' : 'NO'}`)
    .join(', ');

  if (lang === 'zh') {
    const prefix =
      multiverse.timelineMode === 'history'
        ? `历史回溯 (${multiverse.timelineLabel})`
        : multiverse.timelineMode === 'future-sim'
        ? `到期结算 (${multiverse.timelineLabel})`
        : lockTag
        ? `已锁定 ${lockTag}`
        : '自定义推演';
    const shiftNote = biggestInduced
      ? ` · ${biggestInduced.isRoot ? '反向贝叶斯' : '因果传导'}拉动 ${biggestInduced.code} ${(
          biggestInduced.baseP * 100
        ).toFixed(0)}% → ${(biggestInduced.nowP * 100).toFixed(0)}% (${
          biggestInduced.diff >= 0 ? '+' : ''
        }${(biggestInduced.diff * 100).toFixed(0)}%)`
      : '';
    return {
      isShockwave: true,
      tag: '因果联动',
      text: `${prefix}：${lead.code} ${pickText(lead.title, 'zh')} 领跑 (${leadPct}%)${shiftNote}`,
    };
  }

  const prefix =
    multiverse.timelineMode === 'history'
      ? `Replay (${multiverse.timelineLabel})`
      : multiverse.timelineMode === 'future-sim'
      ? `Gate (${multiverse.timelineLabel})`
      : lockTag
      ? `Locked ${lockTag}`
      : 'Custom Priors';
  const shiftNote = biggestInduced
    ? ` · ${biggestInduced.isRoot ? 'Backward Bayes' : 'Causal DAG'} shifts ${biggestInduced.code} ${(
        biggestInduced.baseP * 100
      ).toFixed(0)}% → ${(biggestInduced.nowP * 100).toFixed(0)}% (${
        biggestInduced.diff >= 0 ? '+' : ''
      }${(biggestInduced.diff * 100).toFixed(0)}%)`
    : '';
  return {
    isShockwave: true,
    tag: 'SHOCKWAVE',
    text: `${prefix}: ${lead.code} ${pickText(lead.title, 'en')} leads at ${leadPct}%${shiftNote}`,
  };
}

export default function MultiverseMap({
  lang,
  pack,
  multiverse,
  selectedWorldId,
  onSelectWorld,
  onOpenStory,
  locks = {},
  whatIfTargets = {},
  evidenceStates = {},
  hasCustomCpt = false,
}) {
  const [hoveredWorldId, setHoveredWorldId] = useState(null);
  const [hoveredRegimeId, setHoveredRegimeId] = useState(null);

  const scenarios = pack?.scenarios || {};
  const lead = multiverse.mainstreamWorld;
  const leadPct = (lead.probability * 100).toFixed(1);
  const leadDelta = (lead.delta * 100).toFixed(1);
  const showLeadDelta = Math.abs(lead.delta) >= 0.002;

  const selectedWorld =
    multiverse.allWorlds.find((w) => w.id === selectedWorldId) || multiverse.mainstreamWorld;
  const selectedScenario = scenarios[selectedWorld.id] || scenarios[multiverse.mainstreamWorld.id];
  const regimeMap = Object.fromEntries(multiverse.regimes.map((r) => [r.id, r]));

  const peakPct = Math.round((multiverse.collapsedWorld?.peakProbability || 0.24) * 100);
  const w0Prob = multiverse.collapsedWorld?.probability || 0;
  const isW0Alive = w0Prob > 0.001;

  const isHovering = Boolean(hoveredWorldId || hoveredRegimeId);
  const hoveredWorld = hoveredWorldId
    ? multiverse.allWorlds.find((w) => w.id === hoveredWorldId)
    : null;
  const activeHoverRegimeId = hoveredRegimeId || hoveredWorld?.regimeId || null;

  const verdict = buildCompactVerdict({
    pack,
    multiverse,
    lang,
    locks,
    whatIfTargets,
    evidenceStates,
    hasCustomCpt,
  });

  return (
    <section className="map-stage-card" aria-label={t(lang, 'mapTitle')}>
      {/* Minimalist Polymarket Event Header */}
      <div className="poly-event-header">
        <div className="poly-event-title-col">
          <h1 className="stage-title">
            {pickText(pack?.manifest?.title, lang) || t(lang, 'mapTitle')}
          </h1>
          <p className="poly-verdict-line" role="status" aria-live="polite">
            <span className={`poly-verdict-tag ${verdict.isShockwave ? 'is-shockwave' : ''}`}>
              <Zap size={11} />
              <span>{verdict.tag}</span>
            </span>
            <span>{verdict.text}</span>
          </p>
        </div>

        <div className="poly-hero-stat">
          <span className="poly-hero-label">
            <span className="dot dot-mainstream" />
            <span>
              #1 {lead.code} · {pickText(lead.title, lang)}
            </span>
          </span>
          <div className="poly-hero-odds-row">
            <span className="poly-hero-pct">{leadPct}%</span>
            {showLeadDelta && (
              <span className={`poly-delta-pill ${lead.delta >= 0 ? 'pos' : 'neg'}`}>
                {lead.delta >= 0 ? '▲ +' : '▼ '}
                {leadDelta}%
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Crisp Polymarket Parallel World Branching Map */}
      <div className="svg-wrap">
        <svg viewBox="0 0 920 518" className="multiverse-svg" role="img" aria-label="Parallel World Branching Map">
          <defs>
            <pattern id="poly-dots" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="var(--svg-grid-dot)" />
            </pattern>
            <filter id="poly-card-shadow" x="-8%" y="-10%" width="116%" height="126%">
              <feDropShadow dx="0" dy="1.5" stdDeviation="2" floodColor="#0f172a" floodOpacity="0.06" />
            </filter>
          </defs>

          <rect x="0" y="0" width="920" height="518" fill="url(#poly-dots)" pointerEvents="none" />

          {/* Column Labels */}
          <text x="112" y="20" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="700">
            {lang === 'zh' ? '当前基准 · NOW' : 'MARKET NOW'}
          </text>
          <text x="392" y="20" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="700">
            {lang === 'zh' ? '宏观分岔态 (100%)' : 'MACRO REGIMES (100%)'}
          </text>
          <text x="748" y="20" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="700">
            {lang === 'zh'
              ? `平行世界赔率 · ${pack?.manifest?.horizon || '2028–2033'}`
              : `PARALLEL WORLDS · ${pack?.manifest?.horizon || '2028–2033'}`}
          </text>

          {/* Edges: Origin -> Regimes */}
          {multiverse.regimes.map((regime) => {
            const target = REGIME_POS[regime.id];
            const isHighlighted = isHovering
              ? activeHoverRegimeId === regime.id
              : selectedWorld.regimeId === regime.id;
            const isDimmed = isHovering && activeHoverRegimeId !== regime.id;
            const isZero = regime.probability < 1e-9;
            const strokeW = isZero ? 1.2 : 1.8 + regime.probability * 10;
            const pathD = bezierPath(ORIGIN_POS.x + 80, ORIGIN_POS.y, target.x - 102, target.y);
            const durSec = Math.max(2.2, 6.0 - regime.probability * 4.0).toFixed(2);
            return (
              <g
                key={`e-origin-${regime.id}`}
                style={{ opacity: isDimmed ? 0.2 : 1, transition: 'opacity 0.18s ease' }}
              >
                <path
                  d={pathD}
                  fill="none"
                  stroke={isZero ? 'var(--accent-collapsed)' : isHighlighted ? 'var(--poly-blue)' : 'var(--svg-edge-idle)'}
                  strokeWidth={isHighlighted ? strokeW + 0.8 : strokeW}
                  strokeDasharray={isZero ? '4 4' : undefined}
                  strokeOpacity={isZero ? 0.45 : isHighlighted ? 0.92 : 0.7}
                />
                {!isZero && isHighlighted && (
                  <path
                    d={pathD}
                    fill="none"
                    className="flow-edge"
                    stroke="var(--poly-blue)"
                    strokeWidth={Math.max(1.4, strokeW * 0.45)}
                    strokeOpacity={0.55}
                    style={{ animationDuration: `${durSec}s` }}
                  />
                )}
              </g>
            );
          })}

          {/* Edge: Origin -> Collapsed W0 */}
          <path
            d={bezierPath(ORIGIN_POS.x + 58, ORIGIN_POS.y + 34, WORLD_POS.W0.x - 118, WORLD_POS.W0.y)}
            fill="none"
            stroke={isW0Alive ? 'var(--poly-blue)' : 'var(--accent-collapsed)'}
            strokeWidth={isW0Alive ? 1.8 + w0Prob * 10 : 1.4}
            strokeDasharray={isW0Alive ? undefined : '5 5'}
            strokeOpacity={
              isHovering && hoveredWorldId !== 'W0'
                ? 0.2
                : isW0Alive || selectedWorld.id === 'W0'
                ? 0.85
                : 0.48
            }
          />

          {/* Edges: Regimes -> Living Worlds */}
          {multiverse.livingWorlds.map((world) => {
            const source = REGIME_POS[world.regimeId];
            const target = WORLD_POS[world.id];
            const isSelected = world.id === selectedWorld.id;
            const isLineageHit =
              hoveredWorldId === world.id || (hoveredRegimeId && hoveredRegimeId === world.regimeId);
            const isDimmed = isHovering && !isLineageHit;
            const color = tierStrokeVar(world.tier);
            const isZero = world.dynamicallyCollapsed;
            const strokeW = isZero ? 1.2 : 1.6 + world.probability * 15;
            const pathD = bezierPath(source.x + 102, source.y, target.x - 138, target.y);
            const durSec = Math.max(1.8, 5.8 - world.probability * 7.8).toFixed(2);
            return (
              <g
                key={`e-${world.regimeId}-${world.id}`}
                style={{ opacity: isDimmed ? 0.18 : 1, transition: 'opacity 0.18s ease' }}
              >
                <path
                  d={pathD}
                  fill="none"
                  stroke={isZero ? 'var(--accent-collapsed)' : isSelected || isLineageHit || world.isMainstream ? color : 'var(--svg-edge-idle)'}
                  strokeWidth={isLineageHit || isSelected ? strokeW + 0.8 : strokeW}
                  strokeDasharray={isZero ? '4 4' : undefined}
                  strokeOpacity={
                    isZero ? 0.35 : isLineageHit || isSelected ? 0.95 : world.isMainstream ? 0.8 : 0.65
                  }
                />
                {!isZero && (world.isMainstream || isSelected || isLineageHit) && (
                  <path
                    d={pathD}
                    fill="none"
                    className="flow-edge"
                    stroke={color}
                    strokeWidth={Math.max(1.3, strokeW * 0.4)}
                    strokeOpacity={0.7}
                    style={{ animationDuration: `${durSec}s` }}
                  />
                )}
              </g>
            );
          })}

          {/* Origin Card */}
          <g transform={`translate(${ORIGIN_POS.x}, ${ORIGIN_POS.y})`} filter="url(#poly-card-shadow)">
            <rect
              x="-80"
              y="-38"
              width="160"
              height="76"
              rx="10"
              fill="var(--svg-card-bg)"
              stroke="var(--poly-blue)"
              strokeWidth="1.8"
            />
            <text x="0" y="-12" textAnchor="middle" fill="var(--poly-blue)" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)">
              {multiverse.timelineLabel || '2026-12'}
            </text>
            <text x="0" y="8" textAnchor="middle" fill="var(--text-primary)" fontSize="13.5" fontWeight="800">
              {t(lang, 'originTitle')}
            </text>
            <text x="0" y="25" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
              H = {multiverse.entropyBits.toFixed(2)} bits
            </text>
          </g>

          {/* Regime Cards R1..R3 */}
          {multiverse.regimes.map((regime) => {
            const pos = REGIME_POS[regime.id];
            const isActivePath = isHovering
              ? activeHoverRegimeId === regime.id
              : selectedWorld.regimeId === regime.id;
            const isDimmed = isHovering && activeHoverRegimeId !== regime.id;
            const isZero = regime.probability < 1e-9;
            const regimeName = pickText(regime.name, lang);
            return (
              <g
                key={regime.id}
                className="svg-node"
                transform={`translate(${pos.x}, ${pos.y})`}
                filter="url(#poly-card-shadow)"
                style={{
                  opacity: isDimmed ? 0.35 : isZero ? 0.55 : 1,
                }}
                onMouseEnter={() => setHoveredRegimeId(regime.id)}
                onMouseLeave={() => setHoveredRegimeId(null)}
              >
                <rect
                  x="-102"
                  y="-31"
                  width="204"
                  height="62"
                  rx="10"
                  fill={isActivePath ? 'var(--svg-card-active-bg)' : 'var(--svg-card-bg)'}
                  stroke={isZero ? 'var(--accent-collapsed)' : isActivePath ? 'var(--poly-blue)' : 'var(--svg-card-border)'}
                  strokeWidth={isActivePath ? 1.8 : 1.1}
                  strokeDasharray={isZero ? '4 4' : undefined}
                />
                <text x="-86" y="-8" fill="var(--text-muted)" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)">
                  {regime.code}
                </text>
                <text
                  x="86"
                  y="-7"
                  textAnchor="end"
                  fill={isZero ? 'var(--text-muted)' : 'var(--poly-blue)'}
                  fontSize="13.5"
                  fontWeight="800"
                >
                  {(regime.probability * 100).toFixed(1)}%
                </text>
                <text
                  x="-86"
                  y="14"
                  fill="var(--text-primary)"
                  fontSize={lang === 'en' ? '12.5' : '13.5'}
                  fontWeight="700"
                >
                  {regimeName}
                </text>
              </g>
            );
          })}

          {/* Living World Cards W1..W6 (Polymarket Outcome Style) */}
          {multiverse.livingWorlds.map((world) => {
            const pos = WORLD_POS[world.id];
            const isSelected = world.id === selectedWorld.id;
            const isLineageHit =
              hoveredWorldId === world.id || (hoveredRegimeId && hoveredRegimeId === world.regimeId);
            const isDimmed = isHovering && !isLineageHit;
            const color = tierStrokeVar(world.tier);
            const pct = (world.probability * 100).toFixed(1);
            const deltaPct = (world.delta * 100).toFixed(1);
            const showDelta = Math.abs(world.delta) >= 0.002;
            const titleText = pickText(world.title, lang);
            const barWidth = world.dynamicallyCollapsed
              ? 0
              : Math.max(4, Math.min(244, world.probability * 244));

            return (
              <g
                key={world.id}
                className="svg-node"
                transform={`translate(${pos.x}, ${pos.y})`}
                filter="url(#poly-card-shadow)"
                style={{
                  opacity: isDimmed ? 0.3 : world.dynamicallyCollapsed ? 0.55 : 1,
                }}
                onMouseEnter={() => setHoveredWorldId(world.id)}
                onMouseLeave={() => setHoveredWorldId(null)}
                onClick={() => onSelectWorld(world.id)}
                onDoubleClick={() => onOpenStory(world.id)}
              >
                <rect
                  x="-138"
                  y="-30"
                  width="276"
                  height="60"
                  rx="10"
                  fill={isSelected || isLineageHit ? 'var(--svg-card-active-bg)' : 'var(--svg-card-bg)'}
                  stroke={
                    isSelected || isLineageHit
                      ? color
                      : world.isMainstream
                      ? 'var(--poly-blue)'
                      : 'var(--svg-card-border)'
                  }
                  strokeWidth={isSelected || isLineageHit ? 2.1 : world.isMainstream ? 1.6 : 1.1}
                  strokeDasharray={world.dynamicallyCollapsed ? '5 4' : undefined}
                />

                <text
                  x="-122"
                  y="-10"
                  fill={world.dynamicallyCollapsed ? 'var(--text-muted)' : color}
                  fontSize="10.5"
                  fontWeight="800"
                  fontFamily="var(--font-mono)"
                >
                  {world.dynamicallyCollapsed
                    ? `${world.code} · ${t(lang, 'factExcludedTag')}`
                    : `#${world.rank} · ${world.code}`}
                </text>

                <text
                  x="-122"
                  y="10"
                  fill="var(--text-primary)"
                  fontSize={lang === 'en' ? '13' : '13.5'}
                  fontWeight="700"
                >
                  {titleText}
                </text>

                <text
                  x="122"
                  y={showDelta ? '-4' : '4'}
                  textAnchor="end"
                  fill={world.dynamicallyCollapsed ? 'var(--text-muted)' : color}
                  fontSize="16"
                  fontWeight="800"
                >
                  {pct}%
                </text>

                {showDelta && (
                  <text
                    x="122"
                    y="12"
                    textAnchor="end"
                    fill={world.delta >= 0 ? 'var(--yes-text)' : 'var(--no-text)'}
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    {world.delta >= 0 ? '+' : ''}
                    {deltaPct}%
                  </text>
                )}

                {/* Bottom Polymarket Probability Bar */}
                <rect
                  x="-122"
                  y="20"
                  width="244"
                  height="3.5"
                  rx="2"
                  fill="var(--svg-track-bg)"
                />
                {barWidth > 0 && (
                  <rect
                    x="-122"
                    y="20"
                    width={barWidth}
                    height="3.5"
                    rx="2"
                    fill={color}
                  />
                )}
              </g>
            );
          })}

          {/* Collapsed Historical Branch W0 */}
          <g
            className="svg-node"
            transform={`translate(${WORLD_POS.W0.x}, ${WORLD_POS.W0.y})`}
            style={{
              opacity: isHovering && hoveredWorldId !== 'W0' ? 0.32 : 1,
            }}
            onMouseEnter={() => setHoveredWorldId('W0')}
            onMouseLeave={() => setHoveredWorldId(null)}
            onClick={() => onSelectWorld('W0')}
            onDoubleClick={() => onOpenStory('W0')}
          >
            <rect
              x="-118"
              y="-22"
              width="236"
              height="44"
              rx="9"
              fill={selectedWorld.id === 'W0' ? 'var(--svg-card-active-bg)' : 'var(--svg-card-bg)'}
              stroke={isW0Alive ? 'var(--poly-blue)' : 'var(--accent-collapsed)'}
              strokeWidth={selectedWorld.id === 'W0' || isW0Alive ? 1.8 : 1.1}
              strokeDasharray={isW0Alive ? undefined : '5 4'}
            />
            <text
              x="-104"
              y="-4"
              fill={isW0Alive ? 'var(--poly-blue)' : 'var(--text-muted)'}
              fontSize="9.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              {isW0Alive ? t(lang, 'historyLiveNodeTag') : t(lang, 'collapsedNodeTag')}
            </text>
            <text
              x="104"
              y="-3"
              textAnchor="end"
              fill={isW0Alive ? 'var(--poly-blue)' : 'var(--text-muted)'}
              fontSize="12.5"
              fontWeight="800"
            >
              {(w0Prob * 100).toFixed(1)}%
            </text>
            <text x="-104" y="13" fill="var(--text-secondary)" fontSize="12" fontWeight="600">
              {pickText(multiverse.collapsedWorld.title, lang)}
            </text>
            <text x="104" y="13" textAnchor="end" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
              {lang === 'zh' ? `峰值 ${peakPct}%` : `Peak ${peakPct}%`}
            </text>
          </g>
        </svg>
      </div>

      {/* Sleek 1-Row Selected World Bar */}
      <div className="selected-bar">
        <div className="selected-bar-left">
          <div className="selected-bar-pct">{(selectedWorld.probability * 100).toFixed(1)}%</div>
          <div className="selected-bar-info">
            <div className="selected-bar-title-row">
              <h3 className="selected-bar-title">
                {selectedWorld.code} · {pickText(selectedScenario.title, lang)}
              </h3>
              {Math.abs(selectedWorld.delta || 0) >= 0.002 && (
                <span className={`poly-delta-pill ${selectedWorld.delta >= 0 ? 'pos' : 'neg'}`}>
                  {selectedWorld.delta >= 0 ? '+' : ''}
                  {(selectedWorld.delta * 100).toFixed(1)}%
                </span>
              )}
              {selectedWorld.regimeId && regimeMap[selectedWorld.regimeId] && (
                <span className="badge badge-snapshot">
                  {pickText(regimeMap[selectedWorld.regimeId].name, lang)}
                </span>
              )}
            </div>
            <p className="selected-bar-thesis">{pickText(selectedScenario.coreThesis, lang)}</p>
          </div>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => onOpenStory(selectedWorld.id)}
        >
          <span>{t(lang, 'openDossierBtn')}</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </section>
  );
}
