import React, { useState } from 'react';
import {
  Sun,
  Moon,
  ArrowRight,
  Building2,
  GitFork,
  CheckCircle2,
  XCircle,
  Gauge,
  Newspaper,
  Copy,
  Check,
  FileCode,
} from 'lucide-react';
import { pickText, t } from '../i18n/ui.js';

export default function ScenarioDossier({
  lang,
  pack,
  multiverse,
  selectedWorldId,
  evidenceItems,
  evidenceStates,
  onSelectWorld,
  onJumpActor,
  onApplyCounterfactual,
  onSetEvidence,
}) {
  const [paperTheme, setPaperTheme] = useState(false);
  const [copiedMode, setCopiedMode] = useState(null);

  const scenarios = pack?.scenarios || {};
  const actors = pack?.actors || [];
  const artifacts = pack?.artifacts || {};
  const worldSensorLinks = pack?.worldSensorLinks || {};

  const world =
    multiverse.allWorlds.find((w) => w.id === selectedWorldId) || multiverse.mainstreamWorld;
  const scenario = scenarios[world.id] || scenarios[multiverse.mainstreamWorld.id];
  const artifact = artifacts[world.id] || null;

  const handleCopyText = async (mode) => {
    if (!scenario) return;
    let payload = '';
    if (mode === 'excerpt' && artifact) {
      payload = `[${pickText(artifact.publication, lang)} · ${pickText(artifact.dateline, lang)}]\n${pickText(
        artifact.headline,
        lang
      )}\n\n${pickText(artifact.excerpt, lang)}\n\n— Prediction Story (${pack?.manifest?.id})`;
    } else {
      const steps = (scenario.timeline || [])
        .map((s) => `- **${pickText(s.period, lang)}** — ${pickText(s.headline, lang)}: ${pickText(s.detail, lang)}`)
        .join('\n');
      payload = `# ${world.code} · ${pickText(scenario.title, lang)} (${(world.probability * 100).toFixed(
        1
      )}%)\n> ${pickText(scenario.coreThesis, lang)}\n\n${steps}\n`;
    }
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedMode(mode);
      setTimeout(() => setCopiedMode(null), 1800);
    } catch {
      // ignore clipboard restriction
    }
  };
  const actorMap = Object.fromEntries(actors.map((a) => [a.id, a]));
  const orderedWorlds = [...multiverse.sortedLivingWorlds, multiverse.collapsedWorld];
  const linkedSensorIds = worldSensorLinks[world.id] || [];
  const linkedSensors = evidenceItems.filter((item) => linkedSensorIds.includes(item.id));

  return (
    <div className="reader-layout">
      <aside className="reader-sidebar" aria-label={t(lang, 'dossierSidebar')}>
        <div className="sidebar-heading">{t(lang, 'dossierSidebar')}</div>
        {orderedWorlds.map((w) => {
          const sc = scenarios[w.id];
          const isActive = w.id === world.id;
          return (
            <button
              key={w.id}
              type="button"
              className={`world-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelectWorld(w.id)}
            >
              <div className="world-nav-top">
                <span>
                  {w.code} · {pickText(w.title, lang)}
                </span>
                <span
                  className="world-nav-prob"
                  style={{
                    color: w.collapsed
                      ? '#94A3B8'
                      : w.isMainstream
                      ? '#F5B749'
                      : '#38BDF8',
                  }}
                >
                  {(w.probability * 100).toFixed(1)}%
                </span>
              </div>
              <div className="world-nav-sub">{sc.horizon}</div>
            </button>
          );
        })}
      </aside>

      <article className={`story-article ${paperTheme ? 'paper-theme' : ''}`}>
        <div className="story-topbar">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span className={`badge badge-${world.tier}`}>
              {world.code} · {pickText(world.title, lang)} · {(world.probability * 100).toFixed(1)}%
            </span>
            <span className="badge badge-snapshot">{world.equationNote}</span>
          </div>

          <button
            type="button"
            className="btn-ghost"
            onClick={() => setPaperTheme((prev) => !prev)}
          >
            {paperTheme ? <Moon size={14} /> : <Sun size={14} />}
            <span>{paperTheme ? t(lang, 'themeToDark') : t(lang, 'themeToPaper')}</span>
          </button>
        </div>

        <h1 className="story-title">{pickText(scenario.title, lang)}</h1>
        <p className="story-subtitle">{pickText(scenario.subtitle, lang)}</p>

        <blockquote className="epigraph">{pickText(scenario.coreThesis, lang)}</blockquote>

        <div className="story-causal-box">
          <strong>{t(lang, 'bayesianMechanism')}</strong>{' '}
          {pickText(scenario.causalSummary, lang)}
        </div>

        {/* Future Institutional Primary-Document Artifact */}
        {artifact && (
          <section className="future-artifact-card" aria-label={t(lang, 'artifactTitle')}>
            <div className="artifact-masthead">
              <div className="artifact-pub-row">
                <span className="artifact-pub-badge">
                  <Newspaper size={13} />
                  <span>{pickText(artifact.publication, lang)}</span>
                </span>
                <span className="artifact-doctype">{pickText(artifact.docType, lang)}</span>
              </div>
              <span className="artifact-dateline">{pickText(artifact.dateline, lang)}</span>
            </div>

            <div className="artifact-body-grid">
              <div>
                <div className="artifact-kicker">{t(lang, 'artifactTitle')}</div>
                <h3 className="artifact-headline">{pickText(artifact.headline, lang)}</h3>
                <p className="artifact-excerpt">{pickText(artifact.excerpt, lang)}</p>
              </div>

              {artifact.keyFigure && (
                <div className="artifact-metric-box">
                  <span className="artifact-metric-label">
                    {pickText(artifact.keyFigure.label, lang)}
                  </span>
                  <strong className="artifact-metric-val">{artifact.keyFigure.value}</strong>
                </div>
              )}
            </div>

            <div className="artifact-actions">
              <button
                type="button"
                className="btn-ghost btn-xs"
                onClick={() => handleCopyText('excerpt')}
              >
                {copiedMode === 'excerpt' ? <Check size={12} /> : <Copy size={12} />}
                <span>
                  {copiedMode === 'excerpt' ? t(lang, 'copiedBtn') : t(lang, 'copyExcerptBtn')}
                </span>
              </button>
              <button
                type="button"
                className="btn-ghost btn-xs"
                onClick={() => handleCopyText('markdown')}
              >
                {copiedMode === 'markdown' ? <Check size={12} /> : <FileCode size={12} />}
                <span>
                  {copiedMode === 'markdown' ? t(lang, 'copiedBtn') : t(lang, 'copyMarkdownBtn')}
                </span>
              </button>
            </div>
          </section>
        )}

        {/* Causal Timeline */}
        <section className="dossier-section">
          <h2 className="dossier-h2">{t(lang, 'timelineTitle', scenario.horizon || pack?.manifest?.horizon)}</h2>
          <div className="timeline-list">
            {scenario.timeline.map((step, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-marker" />
                <div className="timeline-period">{pickText(step.period, lang)}</div>
                <h3 className="timeline-headline">{pickText(step.headline, lang)}</h3>
                <p className="timeline-detail">{pickText(step.detail, lang)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quantitative & Physical Constraints */}
        <section className="dossier-section">
          <h2 className="dossier-h2">
            <Gauge size={15} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            {t(lang, 'constraintsTitle')}
          </h2>
          <div className="constraint-grid">
            {scenario.constraints.map((c, idx) => (
              <div key={idx} className="constraint-card">
                <div className="constraint-label">{pickText(c.label, lang)}</div>
                <div className="constraint-value">{pickText(c.value, lang)}</div>
                <div className="constraint-imp">{pickText(c.implication, lang)}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Linked 2027-2028 Empirical Sensors */}
        {linkedSensors.length > 0 && (
          <section className="dossier-section">
            <h2 className="dossier-h2">{t(lang, 'linkedSensorsTitle')}</h2>
            <div className="indicator-list">
              {linkedSensors.map((sensor) => {
                const st = evidenceStates[sensor.id] || 'pending';
                return (
                  <div
                    key={sensor.id}
                    className={`indicator-item ${
                      st === 'confirmed' ? 'is-confirm' : st === 'falsified' ? 'is-falsify' : ''
                    }`}
                  >
                    <div className="indicator-top">
                      <span className="code-tag">
                        {sensor.code} · {sensor.window}
                      </span>
                      <div className="sensor-btn-group">
                        <button
                          type="button"
                          className={`sensor-btn ${st === 'pending' ? 'active' : ''}`}
                          onClick={() => onSetEvidence(sensor.id, 'pending')}
                        >
                          {t(lang, 'sensorPending')}
                        </button>
                        <button
                          type="button"
                          className={`sensor-btn ${st === 'confirmed' ? 'active-confirm' : ''}`}
                          onClick={() => onSetEvidence(sensor.id, 'confirmed')}
                        >
                          {t(lang, 'sensorConfirm')}
                        </button>
                        <button
                          type="button"
                          className={`sensor-btn ${st === 'falsified' ? 'active-falsify' : ''}`}
                          onClick={() => onSetEvidence(sensor.id, 'falsified')}
                        >
                          {t(lang, 'sensorFalsify')}
                        </button>
                      </div>
                    </div>
                    <div className="indicator-signal">{pickText(sensor.title, lang)}</div>
                    <div className="indicator-threshold">
                      {t(lang, 'criterionPrefix')} {pickText(sensor.criterion, lang)}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 2027-2028 Falsifiable Early Indicators */}
        <section className="dossier-section">
          <h2 className="dossier-h2">{t(lang, 'earlyIndicatorsTitle')}</h2>
          <div className="indicator-list">
            {scenario.earlyIndicators.map((ind, idx) => {
              const isConfirm = ind.direction === 'confirm';
              return (
                <div key={idx} className={`indicator-item ${isConfirm ? 'is-confirm' : 'is-falsify'}`}>
                  <div className="indicator-top">
                    <span className={`indicator-dir ${isConfirm ? 'confirm' : 'falsify'}`}>
                      {isConfirm ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                      {isConfirm ? t(lang, 'confirmUp') : t(lang, 'falsifyDown')}
                    </span>
                    <span className="indicator-window">{ind.window}</span>
                  </div>
                  <div className="indicator-signal">{pickText(ind.signal, lang)}</div>
                  <div className="indicator-threshold">
                    {t(lang, 'thresholdPrefix')} {pickText(ind.threshold, lang)}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Linked Real-World Actors */}
        <div className="story-cast-row">
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {t(lang, 'linkedActorsLabel')}
          </span>
          {scenario.actors.map((aid) => {
            const actor = actorMap[aid];
            if (!actor) return null;
            return (
              <button
                key={aid}
                type="button"
                className="cast-chip"
                onClick={() => onJumpActor(aid)}
              >
                <Building2 size={13} />
                <span>{pickText(actor.shortName, lang)}</span>
              </button>
            );
          })}
        </div>

        {/* Counterfactual Jumps */}
        <div className="cf-section">
          <h3>
            <GitFork size={15} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            {t(lang, 'cfTitle')}
          </h3>
          <div className="cf-grid">
            {scenario.counterfactuals.map((cf, index) => {
              const targetWorld = multiverse.allWorlds.find((w) => w.id === cf.targetWorldId);
              return (
                <button
                  key={index}
                  type="button"
                  className="cf-card"
                  onClick={() => onApplyCounterfactual(cf)}
                >
                  <div className="cf-label">
                    <span>{pickText(cf.label, lang)}</span>
                    <ArrowRight size={14} />
                  </div>
                  <div className="cf-desc">
                    {pickText(cf.description, lang)}
                    {targetWorld && (
                      <div
                        style={{
                          marginTop: 6,
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.73rem',
                          color: 'var(--accent-market)',
                        }}
                      >
                        → {t(lang, 'cfJumpPrefix')} {targetWorld.code} {pickText(targetWorld.title, lang)} (
                        {(targetWorld.probability * 100).toFixed(1)}%)
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </article>
    </div>
  );
}
