import React from 'react';
import { Sparkles, Zap } from 'lucide-react';
import { pickText } from '../i18n/ui.js';

function getBaselineParadox(pack, multiverse, lang) {
  const id = pack?.manifest?.id;
  const lead = multiverse.mainstreamWorld;
  const leadPct = (lead.probability * 100).toFixed(1);
  const runner = multiverse.sortedLivingWorlds[1];
  const runnerPct = runner ? (runner.probability * 100).toFixed(1) : '0.0';

  if (id === 'civilization-2026-2033') {
    const m1Pct = ((multiverse.inputs.M1_AGI_DISCOVERY ?? 0.55) * 100).toFixed(0);
    if (lang === 'zh') {
      return {
        badge: '分岔悖论 · BIFURCATION PARADOX',
        text: `预测市场认为 AI 自主科研闭环（M1）有 ${m1Pct}% 胜算——但 ${lead.code}「${pickText(
          lead.title,
          'zh'
        )}」(${leadPct}%) 依然力压所有突破分支成为第一大单一未来（次席 ${runner?.code} ${runnerPct}%）。因为技术停滞会把概率浓缩进 2 条退路，而一旦突破则会被电网、星舰与税制撕裂成 4 个平行战场（W1–W4）。点击右侧 M1 → YES 或追问按钮，亲眼看寒冬坍缩。`,
      };
    }
    return {
      badge: 'THE BIFURCATION PARADOX',
      text: `Markets give Autonomous AI R&D (M1) a ${m1Pct}% edge—yet ${lead.code} "${pickText(
        lead.title,
        'en'
      )}" (${leadPct}%) still beats every breakthrough world (runner-up ${runner?.code} at ${runnerPct}%). Why? Stagnation concentrates mass into 2 outcomes, whereas an AI breakthrough fractures across 4 physical & political choke points (W1–W4). Click M1 → YES on the right to watch the winter collapse.`,
    };
  }

  if (id === 'us-macro-2028-2032') {
    const p1Pct = ((multiverse.inputs.P1_AI_LABOR ?? 0.48) * 100).toFixed(0);
    const p2Pct = ((multiverse.inputs.P2_TARIFF_INFLATION ?? 0.52) * 100).toFixed(0);
    if (lang === 'zh') {
      return {
        badge: '宏观三岔悖论 · MACRO TRIAGE',
        text: `当 ${p1Pct}% 的 AI 白领替代风险撞上 ${p2Pct}% 的粘性关税通胀，华盛顿无法同时保住就业、物价与美债信用：${lead.code}「${pickText(
          lead.title,
          'zh'
        )}」(${leadPct}%) 与 ${runner?.code}「${pickText(
          runner?.title,
          'zh'
        )}」(${runnerPct}%) 形成胶着对峙。锁定右侧 P3 → YES 即可模拟债市义警逼宫美联储。`,
      };
    }
    return {
      badge: 'THE MACRO TRIAGE PARADOX',
      text: `When ${p1Pct}% white-collar AI displacement collides with ${p2Pct}% sticky tariff inflation, Washington cannot save jobs, 2% CPI, and Treasury auctions at once—leaving ${lead.code} "${pickText(
        lead.title,
        'en'
      )}" (${leadPct}%) neck-and-neck with ${runner?.code} "${pickText(
        runner?.title,
        'en'
      )}" (${runnerPct}%). Lock P3 → YES to trigger a bond-vigilante shock.`,
    };
  }

  const s1NoPct = ((1 - (multiverse.inputs.S1_STRAIT_CRISIS ?? 0.14)) * 100).toFixed(0);
  const r2Pct = ((multiverse.regimes.find((r) => r.id === 'R2')?.probability ?? 0.51) * 100).toFixed(1);
  if (lang === 'zh') {
    return {
      badge: '无战事冷战悖论 · SILICON COLD WAR',
      text: `市场押注台海有 ${s1NoPct}% 概率避免急性热战（¬S1），但这并未换来温和缓和——设备禁运与关键矿产反制仍将全球推入高达 ${r2Pct}% 的硅基消耗冷战（R2），当前第一大单一分支为 ${lead.code}「${pickText(
        lead.title,
        'zh'
      )}」(${leadPct}%)。`,
    };
  }
  return {
    badge: 'THE PEACEFUL COLD-WAR PARADOX',
    text: `Markets price an ${s1NoPct}% peaceful Taiwan Strait (¬S1)—yet peace fails to buy détente: export lockouts and mineral retaliation still drive a ${r2Pct}% Silicon Cold War regime (R2), led by ${lead.code} "${pickText(
      lead.title,
      'en'
    )}" (${leadPct}%).`,
  };
}

export default function LiveDispatch({
  lang,
  pack,
  multiverse,
  locks = {},
  whatIfTargets = {},
  evidenceStates = {},
  hasCustomCpt = false,
}) {
  const lead = multiverse.mainstreamWorld;
  const leadPct = (lead.probability * 100).toFixed(1);
  const deltaPct = (lead.delta * 100).toFixed(1);
  const runnerUp = multiverse.sortedLivingWorlds[1];

  const lockedEntries = Object.entries(locks || {}).filter(([, v]) => v === 0 || v === 1);
  const sensorCount = Object.values(evidenceStates || {}).filter(
    (s) => s === 'confirmed' || s === 'falsified'
  ).length;
  const sliderCount = Object.keys(whatIfTargets || {}).length;
  const isTimelineShift =
    multiverse.timelineMode === 'history' || multiverse.timelineMode === 'future-sim';

  const isConditioned =
    lockedEntries.length > 0 || sensorCount > 0 || sliderCount > 0 || hasCustomCpt || isTimelineShift;

  if (!isConditioned) {
    const paradox = getBaselineParadox(pack, multiverse, lang);
    return (
      <div className="live-dispatch is-paradox" role="status" aria-live="polite">
        <span className="dispatch-badge is-amber">
          <Sparkles size={12} />
          <span>{paradox.badge}</span>
        </span>
        <p className="dispatch-text">{paradox.text}</p>
      </div>
    );
  }

  // Find biggest induced causal shift on an UNLOCKED, UN-TARGETED variable (highlights Forward/Backward Bayes!)
  let biggestInduced = null;
  for (const varId of pack.variableOrder || []) {
    if (locks[varId] === 0 || locks[varId] === 1) continue;
    if (Object.prototype.hasOwnProperty.call(whatIfTargets, varId)) continue;
    const nowP = multiverse.inputs?.[varId];
    const baseP = multiverse.baselineMarginals?.[varId];
    if (!Number.isFinite(nowP) || !Number.isFinite(baseP)) continue;
    const diff = nowP - baseP;
    if (Math.abs(diff) >= 0.015 && (!biggestInduced || Math.abs(diff) > Math.abs(biggestInduced.diff))) {
      biggestInduced = {
        varId,
        code: pack.shortCodes[varId],
        name: pack.causalCpt[varId]?.name,
        baseP,
        nowP,
        diff,
        isRoot: !pack.causalCpt[varId]?.parents?.length,
      };
    }
  }

  const excludedWorlds = multiverse.livingWorlds.filter((w) => w.dynamicallyCollapsed);
  const lockTag = lockedEntries
    .map(([id, bit]) => `${pack.shortCodes[id]}=${bit === 1 ? 'YES' : 'NO'}`)
    .join(', ');

  let narrative;
  if (lang === 'zh') {
    const prefix =
      multiverse.timelineMode === 'history'
        ? `历史回溯（${multiverse.timelineLabel}）：`
        : multiverse.timelineMode === 'future-sim'
        ? `到期结算推演（${multiverse.timelineLabel}）：`
        : lockTag
        ? `锁定 [${lockTag}] 后：`
        : '在当前自定义条件下：';

    const leadDeltaText =
      Math.abs(lead.delta) >= 0.005
        ? `（较基准 ${lead.delta >= 0 ? '+' : ''}${deltaPct}%）`
        : '';

    const inducedText = biggestInduced
      ? `${biggestInduced.isRoot ? '反向贝叶斯推断' : '前向因果传导'}将未锁定的 ${
          biggestInduced.code
        }「${pickText(biggestInduced.name, 'zh')}」从 ${(biggestInduced.baseP * 100).toFixed(
          0
        )}% 拉动至 ${(biggestInduced.nowP * 100).toFixed(0)}%（${
          biggestInduced.diff >= 0 ? '+' : ''
        }${(biggestInduced.diff * 100).toFixed(0)}%）。`
      : '';

    const excludedText =
      excludedWorlds.length > 0
        ? `${excludedWorlds.map((w) => w.code).join('/')} 因前提冲突直接归零（0.0%）。`
        : runnerUp
        ? `次席为 ${runnerUp.code} ${pickText(runnerUp.title, 'zh')}（${(
            runnerUp.probability * 100
          ).toFixed(1)}%）。`
        : '';

    narrative = `${prefix}${lead.code}「${pickText(
      lead.title,
      'zh'
    )}」跃居第一主线（${leadPct}%）${leadDeltaText}。${inducedText}${excludedText}`;
  } else {
    const prefix =
      multiverse.timelineMode === 'history'
        ? `Historical Replay (${multiverse.timelineLabel}): `
        : multiverse.timelineMode === 'future-sim'
        ? `Modal Gate (${multiverse.timelineLabel}): `
        : lockTag
        ? `Conditioned on [${lockTag}]: `
        : 'Under your active overrides: ';

    const leadDeltaText =
      Math.abs(lead.delta) >= 0.005
        ? ` (${lead.delta >= 0 ? '+' : ''}${deltaPct}% vs. baseline)`
        : '';

    const inducedText = biggestInduced
      ? ` ${biggestInduced.isRoot ? 'Backward Bayes' : 'Forward DAG propagation'} pulls unlocked ${
          biggestInduced.code
        } (${pickText(biggestInduced.name, 'en')}) from ${(biggestInduced.baseP * 100).toFixed(
          0
        )}% → ${(biggestInduced.nowP * 100).toFixed(0)}% (${
          biggestInduced.diff >= 0 ? '+' : ''
        }${(biggestInduced.diff * 100).toFixed(0)}%).`
      : '';

    const excludedText =
      excludedWorlds.length > 0
        ? ` Rules out ${excludedWorlds.map((w) => w.code).join(', ')} at 0.0%.`
        : runnerUp
        ? ` Runner-up: ${runnerUp.code} ${pickText(runnerUp.title, 'en')} (${(
            runnerUp.probability * 100
          ).toFixed(1)}%).`
        : '';

    narrative = `${prefix}${lead.code} "${pickText(
      lead.title,
      'en'
    )}" leads at ${leadPct}%${leadDeltaText}.${inducedText}${excludedText}`;
  }

  return (
    <div className="live-dispatch is-shockwave" role="status" aria-live="polite">
      <span className="dispatch-badge">
        <Zap size={12} />
        <span>{lang === 'zh' ? '因果冲击波' : 'CAUSAL SHOCKWAVE'}</span>
      </span>
      <p className="dispatch-text">{narrative}</p>
    </div>
  );
}
