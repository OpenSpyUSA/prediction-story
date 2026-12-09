import React from 'react';
import { Layers, Swords } from 'lucide-react';
import { PACKS } from '../packs/index.js';
import { pickText } from '../i18n/ui.js';

export default function PackBar({
  lang,
  activePackId,
  onSelectPack,
  onOpenDuel,
}) {
  return (
    <div className="pack-bar" aria-label="Story Pack Switcher">
      <div className="pack-pills">
        <span className="pack-bar-label">
          <Layers size={13} />
          <span>{lang === 'zh' ? '推演主题' : 'Story Packs'}</span>
        </span>

        {PACKS.map((pack) => {
          const isActive = pack.manifest.id === activePackId;
          return (
            <button
              key={pack.manifest.id}
              type="button"
              className={`pack-pill ${isActive ? 'active' : ''}`}
              onClick={() => onSelectPack(pack.manifest.id)}
              title={pickText(pack.manifest.description, lang)}
            >
              <span className="pack-pill-title">{pickText(pack.manifest.shortTitle, lang)}</span>
              <span className="pack-pill-horizon">{pack.manifest.horizon}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="btn-duel"
        onClick={onOpenDuel}
        title={
          lang === 'zh'
            ? '60 秒回答 6 个关键问题，生成你与预测市场的 KL 散度对决战报'
            : 'Take a 60-second calibration test to duel prediction markets & export your comparison card'
        }
      >
        <Swords size={14} />
        <span>{lang === 'zh' ? '对决市场 · You vs. Market' : 'You vs. Market'}</span>
      </button>
    </div>
  );
}
