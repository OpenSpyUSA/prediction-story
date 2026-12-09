import { pickText } from '../i18n/ui.js';
import { MARKET_SHORT_CODES } from '../engine/bayesian.js';

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 4) {
  const isCjk = /[\u4e00-\u9fff]/.test(text);
  const tokens = isCjk ? Array.from(text) : text.split(' ');
  const sep = isCjk ? '' : ' ';

  let line = '';
  let currentY = y;
  let lineCount = 0;

  for (let i = 0; i < tokens.length; i += 1) {
    const testLine = line ? `${line}${sep}${tokens[i]}` : tokens[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lineCount += 1;
      if (lineCount >= maxLines) {
        ctx.fillText(`${line}…`, x, currentY);
        return currentY + lineHeight;
      }
      ctx.fillText(line, x, currentY);
      line = tokens[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function drawRoundedRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

export function renderForecastCardDataUrl({
  lang = 'en',
  multiverse,
  scenarios,
  locks = {},
  evidenceStates = {},
  shareUrl = 'https://openspyusa.github.io/prediction-story/',
}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d');

  // Deep space background
  const bgGrad = ctx.createLinearGradient(0, 0, 1200, 630);
  bgGrad.addColorStop(0, '#080B12');
  bgGrad.addColorStop(0.55, '#0D1322');
  bgGrad.addColorStop(1, '#090D16');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1200, 630);

  // Subtle ambient glow
  const glow1 = ctx.createRadialGradient(260, 180, 10, 260, 180, 420);
  glow1.addColorStop(0, 'rgba(245, 183, 73, 0.14)');
  glow1.addColorStop(1, 'rgba(245, 183, 73, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, 1200, 630);

  const glow2 = ctx.createRadialGradient(950, 420, 10, 950, 420, 380);
  glow2.addColorStop(0, 'rgba(56, 189, 248, 0.12)');
  glow2.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, 1200, 630);

  // Outer card frame
  drawRoundedRect(ctx, 24, 24, 1152, 582, 18, null, 'rgba(148, 163, 184, 0.22)');

  // Header
  ctx.fillStyle = '#EDE9DF';
  ctx.font = '700 26px "Inter", "PingFang SC", sans-serif';
  ctx.fillText('PREDICTION STORY', 56, 76);

  ctx.fillStyle = '#38BDF8';
  ctx.font = '500 16px "Inter", "PingFang SC", sans-serif';
  const slogan =
    lang === 'zh'
      ? '预测市场给出孤立赔率 · 我们用 64 态贝叶斯网络推演联合未来'
      : 'Prediction markets give you isolated odds. We compute the joint 64-state future.';
  ctx.fillText(slogan, 56, 106);

  // Badges on top right
  const lockCount = Object.values(locks).filter((v) => v === 0 || v === 1).length;
  const evCount = Object.values(evidenceStates).filter((s) => s === 'confirmed' || s === 'falsified').length;
  const statusLabel =
    lockCount > 0 || evCount > 0
      ? lang === 'zh'
        ? `已锁定 ${lockCount} 项事实 · ${evCount} 项实证`
        : `${lockCount} Locked · ${evCount} Sensors`
      : lang === 'zh'
      ? '2026-12 贝叶斯基准'
      : 'DEC 2026 BAYESIAN BASELINE';
  drawRoundedRect(ctx, 854, 52, 290, 38, 19, 'rgba(56, 189, 248, 0.12)', 'rgba(56, 189, 248, 0.4)');
  ctx.fillStyle = '#7DD3FC';
  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(statusLabel, 999, 76);
  ctx.textAlign = 'left';

  // Left Feature Panel (Lead World)
  const lead = multiverse.mainstreamWorld;
  const leadScenario = scenarios[lead.id];
  drawRoundedRect(ctx, 56, 138, 595, 394, 16, 'rgba(20, 28, 44, 0.85)', 'rgba(245, 183, 73, 0.42)');

  ctx.fillStyle = '#F5B749';
  ctx.font = '700 15px "JetBrains Mono", monospace';
  const leadTag = lang === 'zh' ? `#1 当前主世界线 · ${lead.code}` : `#1 LEAD WORLD-LINE · ${lead.code}`;
  ctx.fillText(leadTag, 84, 178);

  ctx.fillStyle = '#EDE9DF';
  ctx.font = '700 38px "Noto Serif SC", "Songti SC", Georgia, serif';
  ctx.fillText(pickText(lead.title, lang), 84, 228);

  ctx.fillStyle = '#F5B749';
  ctx.font = '700 66px "JetBrains Mono", monospace';
  ctx.fillText(`${(lead.probability * 100).toFixed(1)}%`, 84, 308);

  ctx.fillStyle = '#9AA5B8';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText(lead.equationNote, 84, 338);

  ctx.fillStyle = '#D6DFED';
  ctx.font = '400 18px "Inter", "PingFang SC", sans-serif';
  wrapCanvasText(ctx, pickText(leadScenario.coreThesis, lang), 84, 378, 535, 28, 4);

  // Conditioned chips at bottom of left panel
  const activeLockEntries = Object.entries(locks).filter(([, v]) => v === 0 || v === 1);
  if (activeLockEntries.length > 0) {
    const chipsText = activeLockEntries
      .map(([id, v]) => `${MARKET_SHORT_CODES[id]}=${v === 1 ? 'YES' : 'NO'}`)
      .join('  ·  ');
    ctx.fillStyle = '#34D399';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText(`Conditioned on: ${chipsText}`, 84, 510);
  } else {
    const topDriver = multiverse.sensitivity?.[0];
    if (topDriver) {
      ctx.fillStyle = '#38BDF8';
      ctx.font = '500 14px "JetBrains Mono", monospace';
      const driverMsg =
        lang === 'zh'
          ? `最关键分叉杠杆: ${topDriver.code} ${pickText(topDriver.name, lang)} (I=${topDriver.mutualInfoBits.toFixed(2)} bits)`
          : `Key Fork Driver: ${topDriver.code} ${pickText(topDriver.name, lang)} (I=${topDriver.mutualInfoBits.toFixed(2)} bits)`;
      ctx.fillText(driverMsg, 84, 510);
    }
  }

  // Right Panel: All 6 World Weights
  drawRoundedRect(ctx, 675, 138, 469, 394, 16, 'rgba(14, 19, 31, 0.9)', 'rgba(148, 163, 184, 0.2)');

  ctx.fillStyle = '#9AA5B8';
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText(
    lang === 'zh' ? '六大平行世界后验分布 (Σ=100%)' : '6-WORLD POSTERIOR DISTRIBUTION (Σ=100%)',
    700,
    176
  );

  let rowY = 216;
  for (const w of multiverse.sortedLivingWorlds) {
    const pct = (w.probability * 100).toFixed(1);
    const barColor = w.dynamicallyCollapsed
      ? '#475569'
      : w.isMainstream
      ? '#F5B749'
      : w.probability < 0.12
      ? '#FB7185'
      : '#38BDF8';

    ctx.fillStyle = w.isMainstream ? '#F5B749' : '#EDE9DF';
    ctx.font = '600 16px "Inter", "PingFang SC", sans-serif';
    ctx.fillText(`${w.code}  ${pickText(w.title, lang)}`, 700, rowY);

    ctx.textAlign = 'right';
    ctx.fillStyle = barColor;
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillText(`${pct}%`, 1118, rowY);
    ctx.textAlign = 'left';

    // Bar track
    drawRoundedRect(ctx, 700, rowY + 9, 418, 10, 5, 'rgba(255,255,255,0.06)', null);
    if (w.probability > 0.005) {
      drawRoundedRect(ctx, 700, rowY + 9, Math.max(8, 418 * w.probability), 10, 5, barColor, null);
    }
    rowY += 46;
  }

  ctx.fillStyle = '#9AA5B8';
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText(
    lang === 'zh'
      ? `未来不确定性熵 H(W) = ${multiverse.entropyBits.toFixed(2)} / ${multiverse.maxEntropyBits.toFixed(2)} bits`
      : `Future Entropy H(W) = ${multiverse.entropyBits.toFixed(2)} / ${multiverse.maxEntropyBits.toFixed(2)} bits`,
    700,
    510
  );

  // Footer
  ctx.fillStyle = '#66738A';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  const cleanUrl = shareUrl.replace(/^https?:\/\//, '');
  ctx.fillText(cleanUrl.slice(0, 74), 56, 578);

  ctx.textAlign = 'right';
  ctx.fillText('github.com/OpenSpyUSA/prediction-story', 1144, 578);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
}
