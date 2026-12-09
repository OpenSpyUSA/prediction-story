import React, { useMemo, useState } from 'react';
import { Copy, Check, Download, Share2, X } from 'lucide-react';
import { renderForecastCardDataUrl } from '../utils/shareCard.js';
import { buildShareUrl } from '../utils/urlState.js';
import { pickText, t } from '../i18n/ui.js';

export default function ShareModal({
  lang,
  pack,
  activeTab,
  selectedWorldId,
  locks,
  whatIfTargets,
  evidenceStates,
  customCpt = {},
  multiverse,
  onClose,
}) {
  const [copied, setCopied] = useState(false);

  const shareUrl = useMemo(
    () =>
      buildShareUrl({
        packId: pack?.manifest?.id,
        lang,
        activeTab,
        selectedWorldId,
        locks,
        whatIfTargets,
        evidenceStates,
        customCpt,
      }),
    [pack, lang, activeTab, selectedWorldId, locks, whatIfTargets, evidenceStates, customCpt]
  );

  const cardDataUrl = useMemo(
    () =>
      renderForecastCardDataUrl({
        lang,
        pack,
        multiverse,
        scenarios: pack?.scenarios || {},
        locks,
        evidenceStates,
        shareUrl,
      }),
    [lang, pack, multiverse, locks, evidenceStates, shareUrl]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = cardDataUrl;
    a.download = `prediction-story-${multiverse.mainstreamWorld.code.toLowerCase()}-${lang}.png`;
    a.click();
  };

  const lead = multiverse.mainstreamWorld;
  const tweetText =
    lang === 'zh'
      ? `预测市场给出孤立赔率，Prediction Story 用 64 态因果贝叶斯网络推演联合未来。当前主世界线：${lead.code} ${pickText(
          lead.title,
          lang
        )} (${(lead.probability * 100).toFixed(1)}%) 👇`
      : `Prediction markets give you isolated odds. Prediction Story computes the 64-state Bayesian future. My lead world-line: ${lead.code} ${pickText(
          lead.title,
          lang
        )} (${(lead.probability * 100).toFixed(1)}%) 👇`;

  const xIntentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    tweetText
  )}&url=${encodeURIComponent(shareUrl)}`;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t(lang, 'shareModalTitle')}>
      <div className="modal-card">
        <div className="modal-head">
          <div>
            <h2 style={{ margin: 0, fontSize: '1.12rem' }}>{t(lang, 'shareModalTitle')}</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              {t(lang, 'shareModalDesc')}
            </p>
          </div>
          <button type="button" className="btn-ghost" onClick={onClose} aria-label={t(lang, 'closeBtn')}>
            <X size={15} />
          </button>
        </div>

        <div className="share-preview-wrap">
          <img
            src={cardDataUrl}
            alt="1200x630 Forecast Share Card"
            className="share-preview-img"
          />
        </div>

        <div className="share-url-row">
          <input
            type="text"
            readOnly
            value={shareUrl}
            className="share-url-input"
            aria-label="Permalink URL"
            onFocus={(e) => e.target.select()}
          />
          <button type="button" className="btn-primary" onClick={handleCopy}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? t(lang, 'copiedUrlBtn') : t(lang, 'copyUrlBtn')}</span>
          </button>
        </div>

        <div className="share-actions-row">
          <button type="button" className="btn-ghost" onClick={handleDownload}>
            <Download size={14} />
            <span>{t(lang, 'downloadPngBtn')}</span>
          </button>
          <a href={xIntentUrl} target="_blank" rel="noreferrer" className="btn-primary">
            <Share2 size={14} />
            <span>{t(lang, 'postXBtn')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
