import React from 'react';
import { ArrowRight } from 'lucide-react';
import { pickText, t } from '../i18n/ui.js';

export default function ActorTrajectories({
  lang,
  pack,
  multiverse,
  selectedActorId,
  onSelectActor,
  onOpenDossier,
}) {
  const actors = pack?.actors || [];
  const scenarios = pack?.scenarios || {};
  const activeActor = actors.find((a) => a.id === selectedActorId) || actors[0];
  const worldMap = Object.fromEntries(multiverse.allWorlds.map((w) => [w.id, w]));

  if (!activeActor) return null;

  return (
    <section className="char-shell" aria-label={t(lang, 'actorsTitle')}>
      <div className="stage-header">
        <div>
          <h1 className="stage-title">{t(lang, 'actorsTitle')}</h1>
          <p className="stage-desc">
            {t(lang, 'actorsDesc', actors.length, pickText(pack?.manifest?.shortTitle, lang))}
          </p>
        </div>
      </div>

      {/* 6 Real-World Actor Tabs (3x2 grid) */}
      <div className="actor-selector">
        {actors.map((actor) => (
          <button
            key={actor.id}
            type="button"
            className={`char-tab ${actor.id === activeActor.id ? 'active' : ''}`}
            onClick={() => onSelectActor(actor.id)}
          >
            <div className="char-tab-name">{pickText(actor.name, lang)}</div>
            <div className="char-tab-role">{actor.entities}</div>
          </button>
        ))}
      </div>

      {/* 2026 Reality Baseline Dossier */}
      <div className="char-dossier">
        <div className="dossier-block">
          <h4>{t(lang, 'baseline2026')}</h4>
          <p>{pickText(activeActor.baseline2026, lang)}</p>
        </div>
        <div className="dossier-block">
          <h4>{t(lang, 'bottleneckLabel')}</h4>
          <p>{pickText(activeActor.bottleneck, lang)}</p>
        </div>
        <div className="dossier-block">
          <h4>{t(lang, 'leverageLabel')}</h4>
          <p>{pickText(activeActor.leverage, lang)}</p>
        </div>
      </div>

      {/* Parallel World Trajectories */}
      <div className="echo-grid">
        {activeActor.trajectories.map((traj) => {
          const world = worldMap[traj.worldId];
          const scenario = scenarios[traj.worldId];
          if (!world || !scenario) return null;

          return (
            <div
              key={traj.worldId}
              className={`echo-card ${world.isMainstream ? 'is-mainstream' : ''} ${
                world.collapsed ? 'is-collapsed' : ''
              }`}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span className={`badge badge-${world.tier}`}>
                    {world.code} · {pickText(world.title, lang)}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 700 }}>
                    {(world.probability * 100).toFixed(1)}%
                  </span>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {t(lang, 'trajShift')}
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: 2, lineHeight: 1.45 }}>
                    {pickText(traj.regimeShift, lang)}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {t(lang, 'trajMech')}
                  </div>
                  <div style={{ fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--text-secondary)', marginTop: 2 }}>
                    {pickText(traj.mechanism, lang)}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {t(lang, 'trajOutcome')}
                  </div>
                  <div style={{ fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--text-primary)', marginTop: 2 }}>
                    {pickText(traj.winnerOrLoser, lang)}
                  </div>
                </div>

                <blockquote className="echo-quote">
                  {t(lang, 'trajMetric')} {pickText(traj.keyMetric, lang)}
                </blockquote>
              </div>

              <button
                type="button"
                className="btn-ghost"
                style={{ justifyContent: 'center', padding: '9px 12px' }}
                onClick={() => onOpenDossier(traj.worldId)}
              >
                <span>{t(lang, 'viewDossierBtn', world.code)}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
