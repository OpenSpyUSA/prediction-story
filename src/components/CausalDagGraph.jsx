import React, { useMemo, useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import { pickText } from '../i18n/ui.js';

function computeDagLayout(pack) {
  const cpt = pack.causalCpt;
  const order = pack.variableOrder;
  const depthMap = {};

  const getDepth = (id) => {
    if (depthMap[id] !== undefined) return depthMap[id];
    const parents = cpt[id]?.parents || [];
    if (parents.length === 0) {
      depthMap[id] = 0;
      return 0;
    }
    const d = 1 + Math.max(...parents.map((p) => getDepth(p)));
    depthMap[id] = d;
    return d;
  };

  for (const id of order) getDepth(id);
  const maxDepth = Math.max(...Object.values(depthMap), 1);

  const layers = {};
  for (const id of order) {
    const d = depthMap[id];
    if (!layers[d]) layers[d] = [];
    layers[d].push(id);
  }

  const positions = {};
  const width = 740;
  const height = 276;
  const xPad = 105;
  const xStep = maxDepth > 0 ? (width - xPad * 2) / maxDepth : 0;

  for (const [dStr, ids] of Object.entries(layers)) {
    const d = Number(dStr);
    const x = maxDepth === 0 ? width / 2 : xPad + d * xStep;
    const yStep = height / (ids.length + 1);
    ids.forEach((id, idx) => {
      positions[id] = { x, y: yStep * (idx + 1) };
    });
  }

  return { positions, width, height };
}

export default function CausalDagGraph({
  lang,
  pack,
  multiverse,
  customCpt,
  onUpdateCpt,
  onResetCpt,
}) {
  const [selectedNodeId, setSelectedNodeId] = useState(pack.variableOrder[0]);
  const effectiveCpt = multiverse.effectiveCpt || pack.causalCpt;
  const activeNodeId = effectiveCpt[selectedNodeId] ? selectedNodeId : pack.variableOrder[0];
  const activeNode = effectiveCpt[activeNodeId];

  const { positions, width, height } = useMemo(() => computeDagLayout(pack), [pack]);
  const hasCustomCpt = Object.keys(customCpt || {}).length > 0;

  const edges = useMemo(() => {
    const list = [];
    for (const id of pack.variableOrder) {
      const node = effectiveCpt[id];
      for (const pid of node.parents || []) {
        list.push({ from: pid, to: id });
      }
    }
    return list;
  }, [pack, effectiveCpt]);

  const marketMetaMap = useMemo(
    () => Object.fromEntries((pack.marketsSnapshot?.markets || []).map((m) => [m.id, m])),
    [pack]
  );

  return (
    <div className="dag-graph-box">
      <div className="dag-graph-head">
        <div>
          <h3 style={{ margin: 0, fontSize: '0.94rem' }}>
            {lang === 'zh'
              ? '交互式因果拓扑与实时 CPT 编辑器（点击节点可修改条件概率表）'
              : 'Interactive Causal Topology & Live CPT Editor (Click Any Node to Edit Weights)'}
          </h3>
        </div>
        {hasCustomCpt && (
          <button type="button" className="btn-ghost" onClick={onResetCpt}>
            <RotateCcw size={12} />
            <span>{lang === 'zh' ? '恢复默认 CPT' : 'Reset CPT'}</span>
          </button>
        )}
      </div>

      <div className="dag-visual-grid">
        <div className="dag-svg-wrap">
          <svg viewBox={`0 0 ${width} ${height}`} className="dag-svg" role="img" aria-label="Causal DAG">
            <defs>
              <marker
                id="dag-arrow"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--poly-blue)" />
              </marker>
            </defs>

            {edges.map((e) => {
              const p1 = positions[e.from];
              const p2 = positions[e.to];
              const isRelated = e.from === activeNodeId || e.to === activeNodeId;
              return (
                <line
                  key={`${e.from}-${e.to}`}
                  x1={p1.x + 78}
                  y1={p1.y}
                  x2={p2.x - 84}
                  y2={p2.y}
                  stroke={isRelated ? 'var(--poly-blue)' : 'var(--svg-edge-idle)'}
                  strokeWidth={isRelated ? 2.2 : 1.3}
                  markerEnd="url(#dag-arrow)"
                />
              );
            })}

            {pack.variableOrder.map((id) => {
              const pos = positions[id];
              const node = effectiveCpt[id];
              const post = multiverse.inputs[id] ?? 0;
              const isSel = id === activeNodeId;
              const isCustomized = Boolean(customCpt?.[id]);
              const labelText = pickText(marketMetaMap[id]?.shortName || node.name, lang);
              return (
                <g
                  key={id}
                  className="svg-node"
                  transform={`translate(${pos.x}, ${pos.y})`}
                  onClick={() => setSelectedNodeId(id)}
                >
                  <rect
                    x="-78"
                    y="-25"
                    width="156"
                    height="50"
                    rx="9"
                    fill={isSel ? 'var(--svg-card-active-bg)' : 'var(--svg-card-bg)'}
                    stroke={isCustomized ? 'var(--yes-solid)' : isSel ? 'var(--poly-blue)' : 'var(--svg-card-border)'}
                    strokeWidth={isSel ? 2.2 : 1.2}
                  />
                  <text x="-66" y="-5" fill="var(--poly-blue)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
                    {node.code}
                  </text>
                  <text x="66" y="-5" textAnchor="end" fill="var(--text-primary)" fontSize="12" fontWeight="800">
                    {(post * 100).toFixed(0)}%
                  </text>
                  <text x="0" y="14" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontWeight="600">
                    {labelText}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Node Live CPT Editor */}
        <div className="cpt-editor-card">
          <div className="cpt-editor-head">
            <span className="code-tag">{activeNode.code}</span>
            <strong>{pickText(activeNode.name, lang)}</strong>
            <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent-market)' }}>
              {((multiverse.inputs[activeNodeId] ?? 0) * 100).toFixed(1)}%
            </span>
          </div>

          <p style={{ margin: '6px 0 10px', fontSize: '0.77rem', lineHeight: 1.45, color: 'var(--text-secondary)' }}>
            {pickText(activeNode.rationale, lang)}
          </p>

          {!activeNode.parents || activeNode.parents.length === 0 ? (
            <div className="cpt-slider-row">
              <div className="cpt-slider-top">
                <span>
                  <Sliders size={11} style={{ marginRight: 4, verticalAlign: '-1px' }} />
                  {lang === 'zh' ? '根节点先验概率' : 'Root Prior P(YES)'}
                </span>
                <strong>{(activeNode.prior * 100).toFixed(0)}%</strong>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.95"
                step="0.01"
                value={activeNode.prior}
                className="range-input"
                onChange={(e) => onUpdateCpt(activeNodeId, null, parseFloat(e.target.value))}
              />
            </div>
          ) : (
            <div className="cpt-sliders-list">
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 4 }}>
                {lang === 'zh' ? '父节点条件概率：' : 'Conditional P(YES | Parents): '}
                {activeNode.parents.map((p) => pack.shortCodes[p]).join(', ')}
              </div>
              {Object.entries(activeNode.table).map(([condKey, val]) => (
                <div key={condKey} className="cpt-slider-row">
                  <div className="cpt-slider-top">
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem' }}>
                      ({condKey})
                    </span>
                    <strong>{(val * 100).toFixed(0)}%</strong>
                  </div>
                  <input
                    type="range"
                    min="0.05"
                    max="0.95"
                    step="0.01"
                    value={val}
                    className="range-input"
                    onChange={(e) => onUpdateCpt(activeNodeId, condKey, parseFloat(e.target.value))}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
