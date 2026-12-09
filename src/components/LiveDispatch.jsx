import React from 'react';
import { Sparkles } from 'lucide-react';
import { pickText } from '../i18n/ui.js';

export default function LiveDispatch({
  lang,
  pack,
  multiverse,
  locks,
  evidenceStates,
  hasCustomCpt,
}) {
  const lead = multiverse.mainstreamWorld;
  const leadPct = (lead.probability * 100).toFixed(1);
  const deltaPct = (lead.delta * 100).toFixed(1);
  const runnerUp = multiverse.sortedLivingWorlds[1];
  const topDriver = multiverse.sensitivity?.[0];

  const excludedWorlds = multiverse.livingWorlds.filter((w) => w.dynamicallyCollapsed);
  const lockedCount = Object.values(locks || {}).filter((v) => v === 0 || v === 1).length;
  const sensorCount = Object.values(evidenceStates || {}).filter(
    (s) => s === 'confirmed' || s === 'falsified'
  ).length;

  let narrative;
  if (lang === 'zh') {
    const modeTag =
      lockedCount > 0 || sensorCount > 0 || hasCustomCpt
        ? `在当前条件推演下（已锁定 ${lockedCount} 项事实 · ${sensorCount} 项实证${
            hasCustomCpt ? ' · 自定义 CPT' : ''
          }），`
        : `基于「${pickText(pack.manifest.shortTitle, 'zh')}」当前 64 态贝叶斯后验，`;

    const leadDeltaText =
      Math.abs(lead.delta) >= 0.005
        ? `（较市场基准 ${lead.delta >= 0 ? '上调 +' : '回落 '}${deltaPct}%）`
        : '';

    const runnerText =
      runnerUp && !runnerUp.dynamicallyCollapsed
        ? `紧随其后的是 ${runnerUp.code} ${pickText(runnerUp.title, 'zh')}（${(
            runnerUp.probability * 100
          ).toFixed(1)}%）。`
        : '';

    const excludedText =
      excludedWorlds.length > 0
        ? `由于前提冲突，${excludedWorlds.map((w) => `${w.code} ${pickText(w.title, 'zh')}`).join('、')} 已被现实路径排除（0.0%）。`
        : '';

    const driverText =
      topDriver && !topDriver.isLocked
        ? `此刻最能打破均衡的关键变量是 ${topDriver.code}「${pickText(topDriver.name, 'zh')}」（互信息 ${topDriver.mutualInfoBits.toFixed(
            2
          )} bits，单独解释 ${(topDriver.shareOfEntropy * 100).toFixed(0)}% 未来不确定性）。`
        : '';

    narrative = `${modeTag}${lead.code}「${pickText(
      lead.title,
      'zh'
    )}」以 ${leadPct}% 成为主导世界线${leadDeltaText}。${runnerText}${excludedText}${driverText}`;
  } else {
    const modeTag =
      lockedCount > 0 || sensorCount > 0 || hasCustomCpt
        ? `Under your conditioned state (${lockedCount} locked · ${sensorCount} sensors${
            hasCustomCpt ? ' · custom CPT' : ''
          }), `
        : `Across the 64-state Bayesian posterior for ${pickText(pack.manifest.shortTitle, 'en')}, `;

    const leadDeltaText =
      Math.abs(lead.delta) >= 0.005
        ? ` (${lead.delta >= 0 ? '+' : ''}${deltaPct}% vs. baseline)`
        : '';

    const runnerText =
      runnerUp && !runnerUp.dynamicallyCollapsed
        ? ` Runner-up is ${runnerUp.code} ${pickText(runnerUp.title, 'en')} (${(
            runnerUp.probability * 100
          ).toFixed(1)}%).`
        : '';

    const excludedText =
      excludedWorlds.length > 0
        ? ` Hard constraints dynamically rule out ${excludedWorlds
            .map((w) => `${w.code} (${pickText(w.title, 'en')})`)
            .join(', ')} at 0.0%.`
        : '';

    const driverText =
      topDriver && !topDriver.isLocked
        ? ` Highest-leverage fork right now: ${topDriver.code} ${pickText(
            topDriver.name,
            'en'
          )} (I = ${topDriver.mutualInfoBits.toFixed(2)} bits, resolving ${(
            topDriver.shareOfEntropy * 100
          ).toFixed(0)}% of world-line entropy).`
        : '';

    narrative = `${modeTag}${lead.code} "${pickText(
      lead.title,
      'en'
    )}" leads at ${leadPct}%${leadDeltaText}.${runnerText}${excludedText}${driverText}`;
  }

  return (
    <div className="live-dispatch" role="status" aria-live="polite">
      <span className="dispatch-badge">
        <Sparkles size={12} />
        <span>{lang === 'zh' ? '实时推演简报' : 'LIVE DISPATCH'}</span>
      </span>
      <p className="dispatch-text">{narrative}</p>
    </div>
  );
}
