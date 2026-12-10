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

function drawRoundedRect(ctx, x, y, w, h, r, fill, stroke, lineWidth = 1.5) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function drawPolymarketHeader(ctx, title, subtitle, pillText, pillBg = '#EEF3FF', pillBorder = '#C7D7FE', pillColor = '#1652F0') {
  ctx.fillStyle = '#F5F7FA';
  ctx.fillRect(0, 0, 1200, 630);

  // Subtle architectural dot grid
  ctx.fillStyle = '#E2E8F0';
  for (let gx = 36; gx < 1180; gx += 24) {
    for (let gy = 36; gy < 600; gy += 24) {
      ctx.beginPath();
      ctx.arc(gx, gy, 1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // PS Blue Brand Mark
  drawRoundedRect(ctx, 48, 42, 42, 42, 10, '#1652F0', null);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 18px "Inter", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PS', 69, 69);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 24px "Inter", "PingFang SC", sans-serif';
  ctx.fillText(title, 104, 64);

  ctx.fillStyle = '#64748B';
  ctx.font = '500 15px "Inter", "PingFang SC", sans-serif';
  ctx.fillText(subtitle, 104, 88);

  if (pillText) {
    drawRoundedRect(ctx, 842, 44, 310, 40, 20, pillBg, pillBorder);
    ctx.fillStyle = pillColor;
    ctx.font = '700 13.5px "Inter", "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(pillText, 997, 69);
    ctx.textAlign = 'left';
  }
}

function drawFooter(ctx, shareUrl) {
  ctx.fillStyle = '#64748B';
  ctx.font = '600 13.5px "JetBrains Mono", monospace';
  ctx.fillText(shareUrl.replace(/^https?:\/\//, '').slice(0, 74), 52, 594);
  ctx.textAlign = 'right';
  ctx.fillText('Prediction Story · github.com/OpenSpyUSA/prediction-story', 1148, 594);
  ctx.textAlign = 'left';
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

  const lockCount = Object.values(locks).filter((v) => v === 0 || v === 1).length;
  const evCount = Object.values(evidenceStates).filter((s) => s === 'confirmed' || s === 'falsified').length;
  const statusLabel =
    lockCount > 0 || evCount > 0
      ? lang === 'zh'
        ? `已锁定 ${lockCount} 项盘口 · ${evCount} 项实证`
        : `${lockCount} Locked · ${evCount} Sensors`
      : lang === 'zh'
      ? '实时预测市场联合推演'
      : 'LIVE PARALLEL WORLD ODDS';

  drawPolymarketHeader(
    ctx,
    `Prediction Story · ${pickText(pack.manifest.shortTitle, lang)}`,
    lang === 'zh'
      ? '预测市场给出孤立数字 · 我们推演平行世界'
      : 'Prediction markets give isolated numbers. We compute parallel worlds.',
    statusLabel
  );

  const lead = multiverse.mainstreamWorld;
  const leadScenario = scenarios[lead.id];
  drawRoundedRect(ctx, 48, 114, 588, 444, 16, '#FFFFFF', '#DCE3EE', 1.5);

  drawRoundedRect(ctx, 76, 142, 168, 28, 7, '#EEF3FF', null);
  ctx.fillStyle = '#1652F0';
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillText(lang === 'zh' ? `#1 头号世界 · ${lead.code}` : `#1 LEAD WORLD · ${lead.code}`, 88, 161);

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 34px "Inter", "PingFang SC", sans-serif';
  ctx.fillText(pickText(lead.title, lang), 76, 214);

  ctx.fillStyle = '#1652F0';
  ctx.font = '800 72px "Inter", sans-serif';
  ctx.fillText(`${(lead.probability * 100).toFixed(1)}%`, 76, 294);

  if (Math.abs(lead.delta || 0) >= 0.005) {
    const isPos = lead.delta >= 0;
    drawRoundedRect(ctx, 315, 252, 116, 34, 8, isPos ? '#E7F8EE' : '#FDECEC', null);
    ctx.fillStyle = isPos ? '#009938' : '#DC2626';
    ctx.font = '700 16px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${isPos ? '+' : ''}${(lead.delta * 100).toFixed(1)}%`, 373, 275);
    ctx.textAlign = 'left';
  }

  ctx.fillStyle = '#475569';
  ctx.font = '500 18px "Inter", "PingFang SC", sans-serif';
  wrapCanvasText(ctx, pickText(leadScenario.coreThesis, lang), 76, 346, 530, 28, 4);

  const activeLockEntries = Object.entries(locks).filter(([, v]) => v === 0 || v === 1);
  if (activeLockEntries.length > 0) {
    const chipsText = activeLockEntries
      .map(([id, v]) => `${pack.shortCodes[id]} = ${v === 1 ? 'YES' : 'NO'}`)
      .join('  ·  ');
    drawRoundedRect(ctx, 76, 496, 530, 36, 8, '#E7F8EE', '#B8EACB');
    ctx.fillStyle = '#009938';
    ctx.font = '700 13.5px "JetBrains Mono", monospace';
    ctx.fillText(`Locked: ${chipsText}`, 90, 519);
  } else {
    const topDriver = multiverse.sensitivity?.[0];
    if (topDriver) {
      drawRoundedRect(ctx, 76, 496, 530, 36, 8, '#F8FAFC', '#E2E8F0');
      ctx.fillStyle = '#334155';
      ctx.font = '600 13.5px "Inter", "PingFang SC", sans-serif';
      const driverMsg =
        lang === 'zh'
          ? `最关键盘口变量: ${topDriver.code} ${pickText(topDriver.name, lang)} (${topDriver.mutualInfoBits.toFixed(2)} bits)`
          : `Top Market Driver: ${topDriver.code} ${pickText(topDriver.name, lang)} (${topDriver.mutualInfoBits.toFixed(2)} bits)`;
      ctx.fillText(driverMsg, 90, 519);
    }
  }

  // Right card: 6-World Leaderboard
  drawRoundedRect(ctx, 656, 114, 496, 444, 16, '#FFFFFF', '#DCE3EE', 1.5);

  ctx.fillStyle = '#64748B';
  ctx.font = '700 13.5px "Inter", "PingFang SC", sans-serif';
  ctx.fillText(
    lang === 'zh' ? '六大平行世界赔率分布 (100%)' : 'PARALLEL WORLD ODDS (100%)',
    684,
    152
  );

  let rowY = 194;
  for (const w of multiverse.sortedLivingWorlds) {
    const pct = (w.probability * 100).toFixed(1);
    const barColor = w.dynamicallyCollapsed
      ? '#CBD5E1'
      : w.isMainstream
      ? '#1652F0'
      : w.probability < 0.12
      ? '#E53935'
      : '#0284C7';

    ctx.fillStyle = '#0F172A';
    ctx.font = w.isMainstream ? '700 15.5px "Inter", "PingFang SC", sans-serif' : '600 15px "Inter", "PingFang SC", sans-serif';
    ctx.fillText(`${w.code}  ${pickText(w.title, lang)}`, 684, rowY);

    ctx.textAlign = 'right';
    ctx.fillStyle = barColor;
    ctx.font = '800 15.5px "Inter", sans-serif';
    ctx.fillText(`${pct}%`, 1124, rowY);
    ctx.textAlign = 'left';

    drawRoundedRect(ctx, 684, rowY + 9, 440, 9, 4.5, '#EEF2F6', null);
    if (w.probability > 0.005) {
      drawRoundedRect(ctx, 684, rowY + 9, Math.max(8, 440 * w.probability), 9, 4.5, barColor, null);
    }
    rowY += 52;
  }

  ctx.fillStyle = '#64748B';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillText(
    `Entropy H(W) = ${multiverse.entropyBits.toFixed(2)} / ${multiverse.maxEntropyBits.toFixed(2)} bits`,
    684,
    532
  );

  drawFooter(ctx, shareUrl);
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

  drawPolymarketHeader(
    ctx,
    'You vs. Prediction Market',
    pickText(pack.manifest.title, lang),
    `${pickText(comparison.archetype.label, lang)} · KL ${comparison.klBits.toFixed(2)} bits`
  );

  drawRoundedRect(ctx, 48, 114, 524, 444, 16, '#FFFFFF', '#DCE3EE', 1.5);

  ctx.fillStyle = '#1652F0';
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillText(lang === 'zh' ? '你的 #1 世界线' : 'YOUR #1 WORLD', 76, 154);

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 30px "Inter", "PingFang SC", sans-serif';
  ctx.fillText(
    `${userMultiverse.mainstreamWorld.code} · ${pickText(userMultiverse.mainstreamWorld.title, lang)}`,
    76,
    196
  );

  ctx.fillStyle = '#1652F0';
  ctx.font = '800 56px "Inter", sans-serif';
  ctx.fillText(`${(userMultiverse.mainstreamWorld.probability * 100).toFixed(1)}%`, 76, 260);

  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(76, 288, 468, 1);

  ctx.fillStyle = '#64748B';
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillText(lang === 'zh' ? '市场共识 #1' : 'MARKET CONSENSUS #1', 76, 324);

  ctx.fillStyle = '#334155';
  ctx.font = '700 22px "Inter", "PingFang SC", sans-serif';
  ctx.fillText(
    `${marketMultiverse.mainstreamWorld.code} · ${pickText(marketMultiverse.mainstreamWorld.title, lang)} (${(
      marketMultiverse.mainstreamWorld.probability * 100
    ).toFixed(1)}%)`,
    76,
    360
  );

  if (comparison.biggestDriverGap) {
    drawRoundedRect(ctx, 76, 412, 468, 76, 10, '#F8FAFC', '#E2E8F0');
    ctx.fillStyle = '#0F172A';
    ctx.font = '600 15px "Inter", "PingFang SC", sans-serif';
    const gapText =
      lang === 'zh'
        ? `最大分歧盘口：${comparison.biggestDriverGap.code} ${pickText(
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
    wrapCanvasText(ctx, gapText, 92, 444, 436, 22, 2);
  }

  drawRoundedRect(ctx, 592, 114, 560, 444, 16, '#FFFFFF', '#DCE3EE', 1.5);

  ctx.fillStyle = '#64748B';
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillText(
    lang === 'zh' ? '蓝色 = 你的预测   ·   灰色 = 市场共识' : 'BLUE = YOU   ·   SLATE = MARKET',
    622,
    152
  );

  let ry = 194;
  for (const w of userMultiverse.sortedLivingWorlds) {
    const mProb = marketMultiverse.livingWorlds.find((mw) => mw.id === w.id)?.probability ?? 0;

    ctx.fillStyle = '#0F172A';
    ctx.font = '600 15px "Inter", "PingFang SC", sans-serif';
    ctx.fillText(`${w.code} ${pickText(w.title, lang)}`, 622, ry);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#1652F0';
    ctx.font = '800 14px "Inter", sans-serif';
    ctx.fillText(`${(w.probability * 100).toFixed(1)}%`, 1054, ry);

    ctx.fillStyle = '#64748B';
    ctx.font = '600 13px "Inter", sans-serif';
    ctx.fillText(`/ ${(mProb * 100).toFixed(1)}%`, 1122, ry);
    ctx.textAlign = 'left';

    drawRoundedRect(ctx, 622, ry + 8, 500, 6, 3, '#EEF2F6', null);
    drawRoundedRect(ctx, 622, ry + 8, Math.max(6, 500 * w.probability), 6, 3, '#1652F0', null);
    drawRoundedRect(ctx, 622, ry + 17, Math.max(6, 500 * mProb), 5, 2.5, '#94A3B8', null);
    ry += 56;
  }

  drawFooter(ctx, shareUrl);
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

  drawPolymarketHeader(
    ctx,
    `You vs. ${friendName} vs. Market`,
    pickText(pack.manifest.title, lang),
    `${pickText(threeWay.headToHeadArchetype, lang)} · KL ${threeWay.klUserFriend.toFixed(2)} bits`,
    '#F3EEFF',
    '#D8B4FE',
    '#7C3AED'
  );

  drawRoundedRect(ctx, 48, 114, 524, 444, 16, '#FFFFFF', '#DCE3EE', 1.5);

  ctx.fillStyle = '#1652F0';
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillText(lang === 'zh' ? '你的首选' : 'YOUR #1 WORLD', 76, 152);
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 23px "Inter", "PingFang SC", sans-serif';
  ctx.fillText(
    `${userMultiverse.mainstreamWorld.code} ${pickText(userMultiverse.mainstreamWorld.title, lang)} · ${(
      userMultiverse.mainstreamWorld.probability * 100
    ).toFixed(1)}%`,
    76,
    186
  );

  ctx.fillStyle = '#7C3AED';
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillText(`${friendName} #1`, 76, 234);
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 22px "Inter", "PingFang SC", sans-serif';
  ctx.fillText(
    `${friendMultiverse.mainstreamWorld.code} ${pickText(friendMultiverse.mainstreamWorld.title, lang)} · ${(
      friendMultiverse.mainstreamWorld.probability * 100
    ).toFixed(1)}%`,
    76,
    266
  );

  ctx.fillStyle = '#64748B';
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillText(lang === 'zh' ? '市场共识 #1' : 'MARKET CONSENSUS #1', 76, 314);
  ctx.fillStyle = '#334155';
  ctx.font = '700 19px "Inter", "PingFang SC", sans-serif';
  ctx.fillText(
    `${marketMultiverse.mainstreamWorld.code} ${pickText(marketMultiverse.mainstreamWorld.title, lang)} · ${(
      marketMultiverse.mainstreamWorld.probability * 100
    ).toFixed(1)}%`,
    76,
    344
  );

  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(76, 372, 468, 1);

  if (threeWay.friendGap) {
    ctx.fillStyle = '#0F172A';
    ctx.font = '600 15px "Inter", "PingFang SC", sans-serif';
    const gapMsg =
      lang === 'zh'
        ? `最大分歧：${threeWay.friendGap.code} ${pickText(threeWay.friendGap.name, 'zh')} (${
            threeWay.friendGap.delta >= 0 ? '+' : ''
          }${(threeWay.friendGap.delta * 100).toFixed(0)}%)`
        : `Biggest Split vs ${friendName}: ${threeWay.friendGap.code} ${pickText(
            threeWay.friendGap.name,
            'en'
          )} (${threeWay.friendGap.delta >= 0 ? '+' : ''}${(threeWay.friendGap.delta * 100).toFixed(0)}%)`;
    wrapCanvasText(ctx, gapMsg, 76, 408, 468, 22, 2);
  }

  ctx.fillStyle = '#009938';
  ctx.font = '700 13.5px "JetBrains Mono", monospace';
  const closerMsg =
    threeWay.closerToMarket === 'user'
      ? lang === 'zh'
        ? `市场贴近度：你更接近市场 (KL ${threeWay.userVsMarket.klBits.toFixed(2)} vs ${threeWay.friendVsMarket.klBits.toFixed(2)})`
        : `Closer to Market: You (KL ${threeWay.userVsMarket.klBits.toFixed(2)} vs ${threeWay.friendVsMarket.klBits.toFixed(2)})`
      : lang === 'zh'
      ? `市场贴近度：${friendName} 更接近市场 (KL ${threeWay.friendVsMarket.klBits.toFixed(2)} vs ${threeWay.userVsMarket.klBits.toFixed(2)})`
      : `Closer to Market: ${friendName} (KL ${threeWay.friendVsMarket.klBits.toFixed(2)} vs ${threeWay.userVsMarket.klBits.toFixed(2)})`;
  ctx.fillText(closerMsg, 76, 514);

  drawRoundedRect(ctx, 592, 114, 560, 444, 16, '#FFFFFF', '#DCE3EE', 1.5);

  ctx.fillStyle = '#64748B';
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillText(
    lang === 'zh'
      ? `蓝=你 · 紫=${friendName} · 灰=市场`
      : `BLUE=YOU · VIOLET=${friendName.toUpperCase()} · SLATE=MKT`,
    622,
    152
  );

  let ry = 192;
  for (const w of userMultiverse.sortedLivingWorlds) {
    const fProb = friendMultiverse.livingWorlds.find((fw) => fw.id === w.id)?.probability ?? 0;
    const mProb = marketMultiverse.livingWorlds.find((mw) => mw.id === w.id)?.probability ?? 0;

    ctx.fillStyle = '#0F172A';
    ctx.font = '600 14.5px "Inter", "PingFang SC", sans-serif';
    ctx.fillText(`${w.code} ${pickText(w.title, lang)}`, 622, ry);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#1652F0';
    ctx.font = '800 13px "Inter", sans-serif';
    ctx.fillText(`${(w.probability * 100).toFixed(0)}%`, 992, ry);

    ctx.fillStyle = '#7C3AED';
    ctx.fillText(`/ ${(fProb * 100).toFixed(0)}%`, 1058, ry);

    ctx.fillStyle = '#64748B';
    ctx.fillText(`/ ${(mProb * 100).toFixed(0)}%`, 1122, ry);
    ctx.textAlign = 'left';

    drawRoundedRect(ctx, 622, ry + 7, 500, 5, 2.5, '#EEF2F6', null);
    drawRoundedRect(ctx, 622, ry + 7, Math.max(5, 500 * w.probability), 5, 2.5, '#1652F0', null);
    drawRoundedRect(ctx, 622, ry + 14, Math.max(5, 500 * fProb), 5, 2.5, '#7C3AED', null);
    drawRoundedRect(ctx, 622, ry + 21, Math.max(5, 500 * mProb), 4, 2, '#94A3B8', null);
    ry += 56;
  }

  drawFooter(ctx, shareUrl);
  return canvas.toDataURL('image/png');
}
