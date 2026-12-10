import React, { useEffect, useMemo, useState } from 'react';
import { Clock, Play, Pause, RotateCcw } from 'lucide-react';
import { pickText } from '../i18n/ui.js';

const LINE_COLORS = ['#1652F0', '#00A83E', '#7C3AED'];

export default function TimelineScrubber({
  lang,
  pack,
  timelineCatalog,
  selectedStepId,
  onSelectStep,
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  const points = timelineCatalog?.points || [];
  const activeIdx = Math.max(
    0,
    points.findIndex((p) => p.id === selectedStepId)
  );
  const activePoint = points[activeIdx] || timelineCatalog?.nowPoint;

  useEffect(() => {
    if (!isPlaying || points.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      onSelectStep((prevId) => {
        const idx = points.findIndex((p) => p.id === prevId);
        const nextIdx = idx + 1;
        if (nextIdx >= points.length) {
          setIsPlaying(false);
          return 'NOW';
        }
        return points[nextIdx].id;
      });
    }, 1350);
    return () => window.clearInterval(timer);
  }, [isPlaying, points, onSelectStep]);

  // Identify top 3 living worlds at NOW to plot consistently across full timeline
  const topSeriesWorlds = useMemo(() => {
    const nowWorlds = timelineCatalog?.nowPoint?.multiverse?.sortedLivingWorlds || [];
    return nowWorlds.slice(0, 3).map((w, i) => ({
      id: w.id,
      code: w.code,
      title: w.title,
      color: LINE_COLORS[i % LINE_COLORS.length],
    }));
  }, [timelineCatalog]);

  if (points.length === 0 || !activePoint) return null;

  const svgW = 860;
  const svgH = 112;
  const padX = 28;
  const padY = 16;
  const usableW = svgW - padX * 2;
  const usableH = svgH - padY * 2;

  const maxProb = useMemo(() => {
    let m = 0.4;
    for (const pt of points) {
      m = Math.max(m, pt.w0Prob || 0);
      for (const sw of topSeriesWorlds) {
        const w = pt.multiverse?.livingWorlds?.find((x) => x.id === sw.id);
        if (w) m = Math.max(m, w.probability);
      }
    }
    return Math.min(1, Math.ceil(m * 10) / 10);
  }, [points, topSeriesWorlds]);

  const toX = (idx) => (points.length <= 1 ? padX : padX + (idx / (points.length - 1)) * usableW);
  const toY = (prob) => padY + usableH - (Math.min(maxProb, Math.max(0, prob)) / maxProb) * usableH;

  const w0Path = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(pt.w0Prob || 0).toFixed(1)}`)
    .join(' ');

  const nowIdx = points.findIndex((p) => p.id === 'NOW');
  const modeTag =
    activePoint.kind === 'history'
      ? lang === 'zh'
        ? '历史演化回溯'
        : 'HISTORICAL REPLAY'
      : activePoint.kind === 'future-sim'
      ? lang === 'zh'
        ? '未来收敛推演'
        : 'FUTURE CONVERGENCE SIM'
      : lang === 'zh'
      ? '实时当前态'
      : 'LIVE NOW';

  const modeClass =
    activePoint.kind === 'history'
      ? 'badge-whatif'
      : activePoint.kind === 'future-sim'
      ? 'badge-mainstream'
      : 'badge-live';

  const w0Title = pickText(pack?.collapsedWorld?.title, lang);
  const activeMv = activePoint.multiverse;

  return (
    <div className="timeline-scrubber-card" aria-label="Multiverse Time-Collapse Scrubber">
      <div className="scrubber-head">
        <div className="scrubber-title-group">
          <Clock size={14} color="var(--poly-blue)" />
          <span className="scrubber-title">
            {lang === 'zh'
              ? '历史走势 × 到期坍缩推演'
              : 'Odds History & Resolution Timeline'}
          </span>
          <span className={`badge ${modeClass}`}>
            {modeTag} · {activePoint.date}
          </span>
        </div>

        <div className="scrubber-controls">
          <button
            type="button"
            className="btn-ghost btn-xs"
            onClick={() => {
              if (!isPlaying && activeIdx === points.length - 1) {
                onSelectStep(points[0].id);
              }
              setIsPlaying((prev) => !prev);
            }}
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} />}
            <span>{isPlaying ? (lang === 'zh' ? '暂停' : 'Pause') : lang === 'zh' ? '时间回放' : 'Replay'}</span>
          </button>

          {selectedStepId !== 'NOW' && (
            <button
              type="button"
              className="btn-ghost btn-xs"
              onClick={() => {
                setIsPlaying(false);
                onSelectStep('NOW');
              }}
            >
              <RotateCcw size={12} />
              <span>{lang === 'zh' ? '回到 NOW' : 'Back to NOW'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Sparkline SVG */}
      <div className="scrubber-chart-wrap">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="scrubber-svg" role="img" aria-label="Probability Timeline">
          {/* Future zone shading */}
          {nowIdx >= 0 && nowIdx < points.length - 1 && (
            <rect
              x={toX(nowIdx)}
              y={padY - 4}
              width={svgW - padX - toX(nowIdx) + 8}
              height={usableH + 8}
              rx="6"
              fill="var(--poly-blue-soft)"
            />
          )}

          {/* Horizontal baseline grid */}
          {[0, 0.5, 1].map((frac) => {
            const y = padY + usableH * (1 - frac);
            return (
              <line
                key={frac}
                x1={padX}
                y1={y}
                x2={svgW - padX}
                y2={y}
                stroke="var(--border-subtle)"
                strokeDasharray="2 4"
              />
            );
          })}

          {/* NOW vertical divider */}
          {nowIdx >= 0 && (
            <line
              x1={toX(nowIdx)}
              y1={padY - 6}
              x2={toX(nowIdx)}
              y2={svgH - padY + 4}
              stroke="var(--yes-solid)"
              strokeOpacity="0.45"
              strokeDasharray="3 3"
            />
          )}

          {/* W0 Historical Collapse Curve */}
          <path
            d={w0Path}
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeDasharray="5 4"
            strokeOpacity="0.82"
          />

          {/* Top 3 Living Worlds Curves */}
          {topSeriesWorlds.map((sw) => {
            const pathStr = points
              .map((pt, i) => {
                const w = pt.multiverse?.livingWorlds?.find((x) => x.id === sw.id);
                const prob = w ? w.probability : 0;
                return `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(prob).toFixed(1)}`;
              })
              .join(' ');
            return (
              <path
                key={sw.id}
                d={pathStr}
                fill="none"
                stroke={sw.color}
                strokeWidth="2.3"
                strokeOpacity="0.92"
              />
            );
          })}

          {/* Active Cursor */}
          <line
            x1={toX(activeIdx)}
            y1={padY - 6}
            x2={toX(activeIdx)}
            y2={svgH - padY + 4}
            stroke="var(--poly-blue)"
            strokeWidth="1.5"
          />

          {/* Interactive Click Dots */}
          {points.map((pt, i) => {
            const isActive = i === activeIdx;
            const lead = pt.multiverse?.mainstreamWorld;
            const yDot = toY(lead ? lead.probability : 0);
            return (
              <g
                key={pt.id}
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  setIsPlaying(false);
                  onSelectStep(pt.id);
                }}
              >
                <circle
                  cx={toX(i)}
                  cy={yDot}
                  r={isActive ? 5.2 : 3.4}
                  fill={isActive ? 'var(--poly-blue)' : 'var(--svg-card-bg)'}
                  stroke="var(--poly-blue)"
                  strokeWidth="1.8"
                />
              </g>
            );
          })}
        </svg>

        <div className="scrubber-legend">
          <span className="scrubber-leg-item">
            <i className="leg-dash" /> W0 {w0Title} ({((activePoint.w0Prob || 0) * 100).toFixed(1)}%)
          </span>
          {topSeriesWorlds.map((sw) => {
            const w = activeMv?.livingWorlds?.find((x) => x.id === sw.id);
            return (
              <span key={sw.id} className="scrubber-leg-item">
                <i className="dot" style={{ background: sw.color }} />
                {sw.code} {pickText(sw.title, lang)} ({((w?.probability || 0) * 100).toFixed(1)}%)
              </span>
            );
          })}
          {activeMv && (
            <span className="scrubber-entropy-tag">
              H(W) = {activeMv.entropyBits.toFixed(2)} bits
            </span>
          )}
        </div>
      </div>

      {/* Interactive Range + Milestones */}
      <input
        type="range"
        min="0"
        max={Math.max(0, points.length - 1)}
        step="1"
        value={activeIdx}
        aria-label="Time Horizon Scrubber"
        className="range-input scrubber-range"
        onChange={(e) => {
          setIsPlaying(false);
          const pt = points[Number(e.target.value)];
          if (pt) onSelectStep(pt.id);
        }}
      />

      <div className="scrubber-milestones">
        {points.map((pt) => (
          <button
            key={pt.id}
            type="button"
            className={`milestone-pill ${pt.id === selectedStepId ? 'active' : ''} is-${pt.kind}`}
            onClick={() => {
              setIsPlaying(false);
              onSelectStep(pt.id);
            }}
          >
            {pickText(pt.label, lang)}
          </button>
        ))}
      </div>

      {activePoint.eventNote && (
        <div className="scrubber-note">{pickText(activePoint.eventNote, lang)}</div>
      )}
    </div>
  );
}
