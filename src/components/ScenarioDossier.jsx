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
} from 'lucide-react';
import { SCENARIOS } from '../packs/civilization-2026-2033/scenarios.js';
import { ACTORS } from '../packs/civilization-2026-2033/actors.js';
import { pickText, t } from '../i18n/ui.js';

const WORLD_SENSOR_LINKS = {
  W1: ['E05', 'E06', 'E01'],
  W2: ['E09', 'E07', 'E11'],
  W3: ['E01', 'E04', 'E12'],
  W4: ['E07', 'E08', 'E09'],
  W5: ['E10', 'E02', 'E01'],
  W6: ['E11', 'E02', 'E04'],
  W0: ['E03'],
};

export default function ScenarioDossier({
  lang,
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

  const world =
    multiverse.allWorlds.find((w) => w.id === selectedWorldId) || multiverse.mainstreamWorld;
  const scenario = SCENARIOS[world.id];
  const actorMap = Object.fromEntries(ACTORS.map((a) => [a.id, a]));
  const orderedWorlds = [...multiverse.sortedLivingWorlds, multiverse.collapsedWorld];
  const linkedSensorIds = WORLD_SENSOR_LINKS[world.id] || [];
  const linkedSensors = evidenceItems.filter((item) => linkedSensorIds.includes(item.id));

  return (
    <div className="reader-layout">
      <aside className="reader-sidebar" aria-label={t(lang, 'dossierSidebar')}>
        <div className="sidebar-heading">{t(lang, 'dossierSidebar')}</div>
        {orderedWorlds.map((w) => {
          const sc = SCENARIOS[w.id];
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

        {/* Causal Timeline */}
        <section className="dossier-section">
          <h2 className="dossier-h2">{t(lang, 'timelineTitle')}</h2>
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
