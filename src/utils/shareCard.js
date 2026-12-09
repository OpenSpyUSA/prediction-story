import { pickText } from '../i18n/ui.js';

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
  pack,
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

  const bgGrad = ctx.createLinearGradient(0, 0, 1200, 630);
  bgGrad.addColorStop(0, '#080B12');
  bgGrad.addColorStop(0.55, '#0D1322');
  bgGrad.addColorStop(1, '#090D16');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1200, 630);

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

  drawRoundedRect(ctx, 24, 24, 1152, 582, 18, null, 'rgba(148, 163, 184, 0.22)');

  ctx.fillStyle = '#EDE9DF';
  ctx.font = '700 26px "Inter", "PingFang SC", sans-serif';
  ctx.fillText(`PREDICTION STORY · ${pickText(pack.manifest.shortTitle, lang)}`, 56, 76);

  ctx.fillStyle = '#38BDF8';
  ctx.font = '500 16px "Inter", "PingFang SC", sans-serif';
  const slogan =
    lang === 'zh'
      ? '预测市场给出孤立赔率 · 我们用 64 态贝叶斯网络推演联合未来'
      : 'Prediction markets give you isolated odds. We compute the joint 64-state future.';
  ctx.fillText(slogan, 56, 106);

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

  const lead = multiverse.mainstreamWorld;
  const leadScenario = scenarios[lead.id];
  drawRoundedRect(ctx, 56, 138, 595, 394, 16, 'rgba(20, 28, 44, 0.85)', 'rgba(245, 183, 73, 0.42)');

  ctx.fillStyle = '#F5B749';
  ctx.font = '700 15px "JetBrains Mono", monospace';
  const leadTag = lang === 'zh' ? `#1 当前主世界线 · ${lead.code}` : `#1 LEAD WORLD-LINE · ${lead.code}`;
  ctx.fillText(leadTag, 84, 178);

  ctx.fillStyle = '#EDE9DF';
  ctx.font = '700 36px "Noto Serif SC", "Songti SC", Georgia, serif';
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

  const activeLockEntries = Object.entries(locks).filter(([, v]) => v === 0 || v === 1);
  if (activeLockEntries.length > 0) {
    const chipsText = activeLockEntries
      .map(([id, v]) => `${pack.shortCodes[id]}=${v === 1 ? 'YES' : 'NO'}`)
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
    ctx.font = '600 15px "Inter", "PingFang SC", sans-serif';
    ctx.fillText(`${w.code}  ${pickText(w.title, lang)}`, 700, rowY);

    ctx.textAlign = 'right';
    ctx.fillStyle = barColor;
    ctx.font = '700 15px "JetBrains Mono", monospace';
    ctx.fillText(`${pct}%`, 1118, rowY);
    ctx.textAlign = 'left';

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

  ctx.fillStyle = '#66738A';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText(shareUrl.replace(/^https?:\/\//, '').slice(0, 74), 56, 578);

  ctx.textAlign = 'right';
  ctx.fillText('github.com/OpenSpyUSA/prediction-story', 1144, 578);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
}

export function renderComparisonCardDataUrl({
  lang = 'en',
  pack,
  userMultiverse,
  marketMultiverse,
  comparison,
  shareUrl = 'https://openspyusa.github.io/prediction-story/',
}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d');

  const bgGrad = ctx.createLinearGradient(0, 0, 1200, 630);
  bgGrad.addColorStop(0, '#080B12');
  bgGrad.addColorStop(1, '#111829');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1200, 630);

  drawRoundedRect(ctx, 24, 24, 1152, 582, 18, null, 'rgba(56, 189, 248, 0.3)');

  ctx.fillStyle = '#F5B749';
  ctx.font = '700 22px "JetBrains Mono", monospace';
  ctx.fillText('YOU vs. PREDICTION MARKET', 56, 72);

  ctx.fillStyle = '#EDE9DF';
  ctx.font = '600 18px "Inter", "PingFang SC", sans-serif';
  ctx.fillText(pickText(pack.manifest.title, lang), 56, 102);

  // Archetype pill top right
  drawRoundedRect(ctx, 840, 48, 304, 48, 24, 'rgba(245, 183, 73, 0.14)', 'rgba(245, 183, 73, 0.5)');
  ctx.fillStyle = '#F5B749';
  ctx.font = '700 15px "Inter", "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    `${pickText(comparison.archetype.label, lang)} · KL ${comparison.klBits.toFixed(2)} bits`,
    992,
    78
  );
  ctx.textAlign = 'left';

  // Left card: Your #1 vs Market #1
  drawRoundedRect(ctx, 56, 134, 520, 396, 16, 'rgba(20, 28, 44, 0.88)', 'rgba(245, 183, 73, 0.4)');

  ctx.fillStyle = '#F5B749';
  ctx.font = '700 14px "JetBrains Mono", monospace';
  ctx.fillText(lang === 'zh' ? '你的首选未来' : 'YOUR #1 WORLD-LINE', 84, 174);

  ctx.fillStyle = '#EDE9DF';
  ctx.font = '700 32px "Noto Serif SC", Georgia, serif';
  ctx.fillText(
    `${userMultiverse.mainstreamWorld.code} · ${pickText(userMultiverse.mainstreamWorld.title, lang)}`,
    84,
    218
  );

  ctx.fillStyle = '#F5B749';
  ctx.font = '700 54px "JetBrains Mono", monospace';
  ctx.fillText(`${(userMultiverse.mainstreamWorld.probability * 100).toFixed(1)}%`, 84, 282);

  ctx.fillStyle = '#66738A';
  ctx.fillRect(84, 306, 464, 1);

  ctx.fillStyle = '#9AA5B8';
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillText(lang === 'zh' ? '市场共识首选' : 'MARKET CONSENSUS #1', 84, 340);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '600 22px "Inter", "PingFang SC", sans-serif';
  ctx.fillText(
    `${marketMultiverse.mainstreamWorld.code} · ${pickText(marketMultiverse.mainstreamWorld.title, lang)} (${(
      marketMultiverse.mainstreamWorld.probability * 100
    ).toFixed(1)}%)`,
    84,
    376
  );

  if (comparison.biggestDriverGap) {
    ctx.fillStyle = '#38BDF8';
    ctx.font = '600 15px "Inter", "PingFang SC", sans-serif';
    const gapText =
      lang === 'zh'
        ? `最大分歧押注：${comparison.biggestDriverGap.code} ${pickText(
            comparison.biggestDriverGap.name,
            'zh'
          )} (${comparison.biggestDriverGap.delta >= 0 ? '+' : ''}${(
            comparison.biggestDriverGap.delta * 100
          ).toFixed(0)}%)`
        : `Biggest Bet Gap: ${comparison.biggestDriverGap.code} ${pickText(
            comparison.biggestDriverGap.name,
            'en'
          )} (${comparison.biggestDriverGap.delta >= 0 ? '+' : ''}${(
            comparison.biggestDriverGap.delta * 100
          ).toFixed(0)}%)`;
    wrapCanvasText(ctx, gapText, 84, 434, 464, 24, 2);
  }

  // Right card: Side-by-side 6-world comparison bars (Amber=You, Slate=Market)
  drawRoundedRect(ctx, 602, 134, 542, 396, 16, 'rgba(14, 19, 31, 0.9)', 'rgba(148, 163, 184, 0.22)');

  ctx.fillStyle = '#9AA5B8';
  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillText(
    lang === 'zh' ? '琥珀 = 你的预测   ·   灰蓝 = 市场共识' : 'AMBER = YOU   ·   SLATE = MARKET',
    630,
    172
  );

  let ry = 212;
  for (const w of userMultiverse.sortedLivingWorlds) {
    const mProb = marketMultiverse.livingWorlds.find((mw) => mw.id === w.id)?.probability ?? 0;

    ctx.fillStyle = '#EDE9DF';
    ctx.font = '600 15px "Inter", "PingFang SC", sans-serif';
    ctx.fillText(`${w.code} ${pickText(w.title, lang)}`, 630, ry);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#F5B749';
    ctx.font = '700 14px "JetBrains Mono", monospace';
    ctx.fillText(`${(w.probability * 100).toFixed(1)}%`, 1052, ry);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText(`/ ${(mProb * 100).toFixed(1)}%`, 1116, ry);
    ctx.textAlign = 'left';

    // Two thin bars
    drawRoundedRect(ctx, 630, ry + 7, 486, 6, 3, 'rgba(255,255,255,0.05)', null);
    drawRoundedRect(ctx, 630, ry + 7, Math.max(6, 486 * w.probability), 6, 3, '#F5B749', null);
    drawRoundedRect(ctx, 630, ry + 16, Math.max(6, 486 * mProb), 5, 2.5, '#64748B', null);
    ry += 50;
  }

  ctx.fillStyle = '#66738A';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText(shareUrl.replace(/^https?:\/\//, '').slice(0, 74), 56, 578);
  ctx.textAlign = 'right';
  ctx.fillText('github.com/OpenSpyUSA/prediction-story', 1144, 578);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
}

export function renderThreeWayCardDataUrl({
  lang = 'en',
  pack,
  friendName = 'Friend',
  userMultiverse,
  friendMultiverse,
  marketMultiverse,
  threeWay,
  shareUrl = 'https://openspyusa.github.io/prediction-story/',
}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d');

  const bgGrad = ctx.createLinearGradient(0, 0, 1200, 630);
  bgGrad.addColorStop(0, '#080B12');
  bgGrad.addColorStop(1, '#12182B');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1200, 630);

  drawRoundedRect(ctx, 24, 24, 1152, 582, 18, null, 'rgba(167, 139, 250, 0.35)');

  ctx.fillStyle = '#F5B749';
  ctx.font = '700 21px "JetBrains Mono", monospace';
  ctx.fillText(`YOU vs. ${friendName.toUpperCase()} vs. MARKET`, 56, 72);

  ctx.fillStyle = '#EDE9DF';
  ctx.font = '600 17px "Inter", "PingFang SC", sans-serif';
  ctx.fillText(pickText(pack.manifest.title, lang), 56, 102);

  drawRoundedRect(ctx, 818, 48, 326, 48, 24, 'rgba(167, 139, 250, 0.14)', 'rgba(167, 139, 250, 0.5)');
  ctx.fillStyle = '#C4B5FD';
  ctx.font = '700 14px "Inter", "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    `${pickText(threeWay.headToHeadArchetype, lang)} · KL ${threeWay.klUserFriend.toFixed(2)} bits`,
    981,
    77
  );
  ctx.textAlign = 'left';

  // Left box: 3 Lead Cards
  drawRoundedRect(ctx, 56, 134, 520, 396, 16, 'rgba(20, 28, 44, 0.88)', 'rgba(245, 183, 73, 0.35)');

  ctx.fillStyle = '#F5B749';
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillText(lang === 'zh' ? '你的首选' : 'YOUR #1 WORLD', 82, 170);
  ctx.fillStyle = '#EDE9DF';
  ctx.font = '700 24px "Noto Serif SC", Georgia, serif';
  ctx.fillText(
    `${userMultiverse.mainstreamWorld.code} ${pickText(userMultiverse.mainstreamWorld.title, lang)} · ${(
      userMultiverse.mainstreamWorld.probability * 100
    ).toFixed(1)}%`,
    82,
    204
  );

  ctx.fillStyle = '#A78BFA';
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillText(`${friendName} #1`, 82, 248);
  ctx.fillStyle = '#E2D9F3';
  ctx.font = '700 22px "Noto Serif SC", Georgia, serif';
  ctx.fillText(
    `${friendMultiverse.mainstreamWorld.code} ${pickText(friendMultiverse.mainstreamWorld.title, lang)} · ${(
      friendMultiverse.mainstreamWorld.probability * 100
    ).toFixed(1)}%`,
    82,
    280
  );

  ctx.fillStyle = '#94A3B8';
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillText(lang === 'zh' ? '市场共识 #1' : 'MARKET CONSENSUS #1', 82, 324);
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '600 19px "Inter", "PingFang SC", sans-serif';
  ctx.fillText(
    `${marketMultiverse.mainstreamWorld.code} ${pickText(marketMultiverse.mainstreamWorld.title, lang)} · ${(
      marketMultiverse.mainstreamWorld.probability * 100
    ).toFixed(1)}%`,
    82,
    354
  );

  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fillRect(82, 382, 468, 1);

  if (threeWay.friendGap) {
    ctx.fillStyle = '#38BDF8';
    ctx.font = '600 15px "Inter", "PingFang SC", sans-serif';
    const gapMsg =
      lang === 'zh'
        ? `你们分歧最大分叉：${threeWay.friendGap.code} ${pickText(threeWay.friendGap.name, 'zh')} (${
            threeWay.friendGap.delta >= 0 ? '+' : ''
          }${(threeWay.friendGap.delta * 100).toFixed(0)}%)`
        : `Biggest Split vs ${friendName}: ${threeWay.friendGap.code} ${pickText(
            threeWay.friendGap.name,
            'en'
          )} (${threeWay.friendGap.delta >= 0 ? '+' : ''}${(threeWay.friendGap.delta * 100).toFixed(0)}%)`;
    wrapCanvasText(ctx, gapMsg, 82, 416, 468, 22, 2);
  }

  ctx.fillStyle = '#34D399';
  ctx.font = '600 14px "JetBrains Mono", monospace';
  const closerMsg =
    threeWay.closerToMarket === 'user'
      ? lang === 'zh'
        ? `市场一致性：你更贴近市场 (KL ${threeWay.userVsMarket.klBits.toFixed(2)} vs ${threeWay.friendVsMarket.klBits.toFixed(2)})`
        : `Market Proximity: You are closer (KL ${threeWay.userVsMarket.klBits.toFixed(2)} vs ${threeWay.friendVsMarket.klBits.toFixed(2)})`
      : lang === 'zh'
      ? `市场一致性：${friendName} 更贴近市场 (KL ${threeWay.friendVsMarket.klBits.toFixed(2)} vs ${threeWay.userVsMarket.klBits.toFixed(2)})`
      : `Market Proximity: ${friendName} is closer (KL ${threeWay.friendVsMarket.klBits.toFixed(2)} vs ${threeWay.userVsMarket.klBits.toFixed(2)})`;
  ctx.fillText(closerMsg, 82, 496);

  // Right card: 3-bar comparison
  drawRoundedRect(ctx, 602, 134, 542, 396, 16, 'rgba(14, 19, 31, 0.9)', 'rgba(148, 163, 184, 0.22)');

  ctx.fillStyle = '#9AA5B8';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillText(
    lang === 'zh'
      ? `琥珀=你 · 紫=${friendName} · 灰=市场`
      : `AMBER=YOU · VIOLET=${friendName.toUpperCase()} · SLATE=MKT`,
    628,
    170
  );

  let ry = 208;
  for (const w of userMultiverse.sortedLivingWorlds) {
    const fProb = friendMultiverse.livingWorlds.find((fw) => fw.id === w.id)?.probability ?? 0;
    const mProb = marketMultiverse.livingWorlds.find((mw) => mw.id === w.id)?.probability ?? 0;

    ctx.fillStyle = '#EDE9DF';
    ctx.font = '600 14px "Inter", "PingFang SC", sans-serif';
    ctx.fillText(`${w.code} ${pickText(w.title, lang)}`, 628, ry);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#F5B749';
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText(`${(w.probability * 100).toFixed(0)}%`, 988, ry);

    ctx.fillStyle = '#A78BFA';
    ctx.fillText(`/ ${(fProb * 100).toFixed(0)}%`, 1054, ry);

    ctx.fillStyle = '#94A3B8';
    ctx.fillText(`/ ${(mProb * 100).toFixed(0)}%`, 1118, ry);
    ctx.textAlign = 'left';

    drawRoundedRect(ctx, 628, ry + 6, 488, 5, 2.5, 'rgba(255,255,255,0.05)', null);
    drawRoundedRect(ctx, 628, ry + 6, Math.max(5, 488 * w.probability), 5, 2.5, '#F5B749', null);
    drawRoundedRect(ctx, 628, ry + 13, Math.max(5, 488 * fProb), 5, 2.5, '#A78BFA', null);
    drawRoundedRect(ctx, 628, ry + 20, Math.max(5, 488 * mProb), 4, 2, '#64748B', null);
    ry += 52;
  }

  ctx.fillStyle = '#66738A';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText(shareUrl.replace(/^https?:\/\//, '').slice(0, 74), 56, 578);
  ctx.textAlign = 'right';
  ctx.fillText('github.com/OpenSpyUSA/prediction-story', 1144, 578);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
}
