import React from 'react';
import { PACKS } from '../packs/index.js';
import { pickText } from '../i18n/ui.js';

export default function PackBar({
  lang,
  activePackId,
  onSelectPack,
  presets = [],
  locks = {},
  whatIfTargets = {},
  multiverse,
  onApplyPreset,
  showPresets = true,
}) {
  return (
    <div className="category-strip-wrap">
      <div className="pack-bar" aria-label="Category & Scenario Filters">
        <div className="pack-pills" role="tablist">
          {PACKS.map((pack) => {
            const isActive = pack.manifest.id === activePackId;
            return (
              <button
                key={pack.manifest.id}
                type="button"
                role="tab"
                aria-selected={isActive}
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

        {showPresets && presets.length > 0 && (
          <div className="pack-bar-right">
            {presets.map((preset) => {
              const sameLocks =
                Object.keys(locks).length === Object.keys(preset.locks || {}).length &&
                Object.entries(preset.locks || {}).every(([k, v]) => locks[k] === v);
              const sameTargets =
                preset.id === 'baseline'
                  ? Object.keys(whatIfTargets).length === 0 && sameLocks
                  : sameLocks &&
                    Object.entries(preset.probs).every(
                      ([k, v]) => Math.abs((multiverse?.inputs?.[k] ?? 0) - v) < 0.015
                    );

              return (
                <button
                  key={preset.id}
                  type="button"
                  className={`preset-chip ${sameTargets ? 'active' : ''}`}
                  onClick={() => onApplyPreset(preset)}
                  title={pickText(preset.subtitle, lang)}
                >
                  {pickText(preset.name, lang)}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
