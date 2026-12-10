import React from 'react';
import {
  GitBranch,
  FileText,
  Building2,
  ShieldCheck,
  RefreshCw,
  RotateCcw,
  Share2,
  Swords,
  Sun,
  Moon,
} from 'lucide-react';
import { t } from '../i18n/ui.js';

export default function Header({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  activeTab,
  onSelectTab,
  activeEvidenceCount,
  isModified,
  isSyncing,
  liveCount,
  onRefreshLive,
  onResetWhatIf,
  onOpenShare,
  onOpenDuel,
}) {
  const navItems = [
    { id: 'map', label: t(lang, 'navMap'), icon: GitBranch },
    { id: 'dossier', label: t(lang, 'navDossier'), icon: FileText },
    { id: 'actors', label: t(lang, 'navActors'), icon: Building2 },
    { id: 'audit', label: t(lang, 'navAudit'), icon: ShieldCheck },
  ];

  return (
    <header className="top-header">
      <div className="header-left">
        <button
          type="button"
          className="brand-group"
          onClick={() => onSelectTab('map')}
          aria-label="Prediction Story Home"
        >
          <span className="brand-logo-mark">PS</span>
          <span className="brand-title">{t(lang, 'brandTitle')}</span>
        </button>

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
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="live-status-pill"
          onClick={onRefreshLive}
          disabled={isSyncing}
          title={lang === 'zh' ? '点击同步实时预测市场赔率' : 'Refresh live market feeds'}
        >
          {isSyncing ? (
            <RefreshCw size={12} className="spin" />
          ) : (
            <span className="live-dot" />
          )}
          <span>
            {isSyncing
              ? t(lang, 'syncingBtn')
              : liveCount > 0
              ? `${liveCount} ${t(lang, 'liveLabel')}`
              : t(lang, 'syncBtn')}
          </span>
        </button>

        <button
          type="button"
          className="btn-duel"
          onClick={onOpenDuel}
          title={
            lang === 'zh'
              ? '60 秒回答 6 个关键问题，生成你与预测市场的对决战报'
              : 'Duel the prediction market in 60 seconds'
          }
        >
          <Swords size={13} />
          <span>{lang === 'zh' ? '对决市场' : 'You vs. Market'}</span>
        </button>

        {isModified && (
          <button type="button" className="btn-ghost btn-reset" onClick={onResetWhatIf}>
            <RotateCcw size={12} />
            <span>{t(lang, 'resetBtn')}</span>
          </button>
        )}

        <button type="button" className="btn-primary btn-compact" onClick={onOpenShare}>
          <Share2 size={13} />
          <span>{t(lang, 'shareBtn')}</span>
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          title={
            theme === 'dark'
              ? lang === 'zh'
                ? '切换清爽亮白模式'
                : 'Switch to Light Mode'
              : lang === 'zh'
              ? '切换暗色模式'
              : 'Switch to Dark Mode'
          }
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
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
