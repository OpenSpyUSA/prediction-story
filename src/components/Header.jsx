import React from 'react';
import {
  GitBranch,
  FileText,
  Building2,
  ShieldCheck,
  RefreshCw,
  RotateCcw,
  Share2,
} from 'lucide-react';
import { pickText, t } from '../i18n/ui.js';

export default function Header({
  lang,
  onToggleLang,
  activeTab,
  onSelectTab,
  mainstreamWorld,
  activeEvidenceCount,
  isModified,
  isSyncing,
  liveCount,
  onRefreshLive,
  onResetWhatIf,
  onOpenShare,
}) {
  const navItems = [
    { id: 'map', label: t(lang, 'navMap'), icon: GitBranch },
    { id: 'dossier', label: t(lang, 'navDossier'), icon: FileText },
    { id: 'actors', label: t(lang, 'navActors'), icon: Building2 },
    { id: 'audit', label: t(lang, 'navAudit'), icon: ShieldCheck },
  ];

  return (
    <header className="top-header">
      <div className="brand-group">
        <span className="brand-title">{t(lang, 'brandTitle')}</span>
        <span className="brand-sub">{t(lang, 'brandSub')}</span>
      </div>

      <nav className="nav-tabs" aria-label="Main Navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const showBadge = item.id === 'audit' && activeEvidenceCount > 0;
          return (
            <button
              key={item.id}
              type="button"
              className={`nav-tab ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => onSelectTab(item.id)}
            >
              <Icon size={14} />
              <span>{item.label}</span>
              {showBadge && <span className="nav-count">{activeEvidenceCount}</span>}
            </button>
          );
        })}
      </nav>

      <div className="header-actions">
        <div
          className="mainstream-pill"
          title={`${mainstreamWorld.code} ${pickText(mainstreamWorld.title, lang)} · ${(
            mainstreamWorld.probability * 100
          ).toFixed(1)}%`}
        >
          <span>{t(lang, 'mainstreamLabel')}</span>
          <strong>
            {mainstreamWorld.code} {pickText(mainstreamWorld.title, lang)} ·{' '}
            {(mainstreamWorld.probability * 100).toFixed(1)}%
          </strong>
        </div>

        <button
          type="button"
          className="btn-ghost"
          onClick={onRefreshLive}
          disabled={isSyncing}
        >
          <RefreshCw size={12} className={isSyncing ? 'spin' : ''} />
          <span>
            {isSyncing
              ? t(lang, 'syncingBtn')
              : liveCount > 0
              ? `${t(lang, 'liveLabel')} (${liveCount})`
              : t(lang, 'syncBtn')}
          </span>
        </button>

        {isModified && (
          <button type="button" className="btn-ghost btn-reset" onClick={onResetWhatIf}>
            <RotateCcw size={12} />
            <span>{t(lang, 'resetBtn')}</span>
          </button>
        )}

        <button type="button" className="btn-primary btn-compact" onClick={onOpenShare}>
          <Share2 size={12} />
          <span>{t(lang, 'shareBtn')}</span>
        </button>

        <div className="lang-switch" role="group" aria-label="Language Switcher">
          <button
            type="button"
            className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
            onClick={() => onToggleLang('en')}
          >
            EN
          </button>
          <button
            type="button"
            className={`lang-btn ${lang === 'zh' ? 'active' : ''}`}
            onClick={() => onToggleLang('zh')}
          >
            中文
          </button>
        </div>
      </div>
    </header>
  );
}
