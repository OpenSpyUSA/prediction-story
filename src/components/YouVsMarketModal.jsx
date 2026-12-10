import React, { useMemo, useState } from 'react';
import { Swords, Users, X, Download, Copy, Check, ArrowRight, Share2 } from 'lucide-react';
import {
  computeMultiverse,
  computeForecastComparison,
  computeThreeWayComparison,
  getPackDefaultProbs,
} from '../engine/probability.js';
import { renderComparisonCardDataUrl, renderThreeWayCardDataUrl } from '../utils/shareCard.js';
import { buildChallengeUrl, buildShareUrl } from '../utils/urlState.js';
import { pickText } from '../i18n/ui.js';

const QUICK_STEPS = [0.15, 0.30, 0.50, 0.70, 0.85];

export default function YouVsMarketModal({
  lang,
  pack,
  baselineProbs,
  incomingChallenge = null,
  onApplyMyModel,
  onClose,
}) {
  const marketBaseline = useMemo(
    () => baselineProbs || getPackDefaultProbs(pack),
    [pack, baselineProbs]
  );
  const [myTargets, setMyTargets] = useState(() => ({ ...marketBaseline }));
  const [step, setStep] = useState('calibrate'); // 'calibrate' | 'result'
  const [copied, setCopied] = useState(false);
  const [chCopied, setChCopied] = useState(false);
  const [challengerName, setChallengerName] = useState(lang === 'zh' ? '二白' : 'Alex');

  const marketMultiverse = useMemo(
    () => computeMultiverse({}, marketBaseline, { pack }),
    [marketBaseline, pack]
  );

  const userMultiverse = useMemo(
    () => computeMultiverse(myTargets, marketBaseline, { pack }),
    [myTargets, marketBaseline, pack]
  );

  const comparison = useMemo(
    () => computeForecastComparison(userMultiverse, marketMultiverse, pack),
    [userMultiverse, marketMultiverse, pack]
  );

  const friendMultiverse = useMemo(() => {
    if (!incomingChallenge) return null;
    return computeMultiverse(incomingChallenge.targets, marketBaseline, { pack });
  }, [incomingChallenge, marketBaseline, pack]);

  const threeWay = useMemo(() => {
    if (!friendMultiverse) return null;
    return computeThreeWayComparison(userMultiverse, friendMultiverse, marketMultiverse, pack);
  }, [userMultiverse, friendMultiverse, marketMultiverse, pack]);

  const shareUrl = useMemo(
    () =>
      buildShareUrl({
        packId: pack.manifest.id,
        lang,
        activeTab: 'map',
        selectedWorldId: userMultiverse.mainstreamWorld.id,
        locks: {},
        whatIfTargets: myTargets,
        evidenceStates: {},
      }),
    [pack, lang, userMultiverse.mainstreamWorld.id, myTargets]
  );

  const challengeUrl = useMemo(
    () =>
      buildChallengeUrl({
        packId: pack.manifest.id,
        lang,
        challengerName,
        targets: myTargets,
      }),
    [pack.manifest.id, lang, challengerName, myTargets]
  );

  const cardUrl = useMemo(() => {
    if (step !== 'result') return '';
    if (threeWay && friendMultiverse && incomingChallenge) {
      return renderThreeWayCardDataUrl({
        lang,
        pack,
        friendName: incomingChallenge.name,
        userMultiverse,
        friendMultiverse,
        marketMultiverse,
        threeWay,
        shareUrl: challengeUrl,
      });
    }
    return renderComparisonCardDataUrl({
      lang,
      pack,
      userMultiverse,
      marketMultiverse,
      comparison,
      shareUrl,
    });
  }, [
    step,
    threeWay,
    friendMultiverse,
    incomingChallenge,
    lang,
    pack,
    userMultiverse,
    marketMultiverse,
    comparison,
    shareUrl,
    challengeUrl,
  ]);

  const handleCopy = async (text, mode) => {
    try {
      await navigator.clipboard.writeText(text);
      if (mode === 'challenge') {
        setChCopied(true);
        setTimeout(() => setChCopied(false), 2000);
      } else {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // ignore
    }
  };

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = cardUrl;
    a.download = `prediction-story-${incomingChallenge ? '3way-' : 'duel-'}${pack.manifest.id}-${lang}.png`;
    a.click();
  };

  const tweetText = threeWay && incomingChallenge
    ? lang === 'zh'
      ? `我接受了 ${incomingChallenge.name} 的 Prediction Story 平行世界盲测挑战！我的主线是 ${userMultiverse.mainstreamWorld.code}「${pickText(
          userMultiverse.mainstreamWorld.title,
          'zh'
        )}」(${(userMultiverse.mainstreamWorld.probability * 100).toFixed(1)}%)，两人分歧 KL=${threeWay.klUserFriend.toFixed(
          2
        )} bits（${pickText(threeWay.headToHeadArchetype, 'zh')}）👇 来挑战我的预测：`
      : `I accepted ${incomingChallenge.name}'s Prediction Story multiverse challenge! My #1 world is ${userMultiverse.mainstreamWorld.code} "${pickText(
          userMultiverse.mainstreamWorld.title,
          'en'
        )}" (${(userMultiverse.mainstreamWorld.probability * 100).toFixed(1)}%), 1v1 KL divergence = ${threeWay.klUserFriend.toFixed(
          2
        )} bits. Try beating our odds 👇`
    : lang === 'zh'
    ? `我在 Prediction Story 上做了一次“对决市场”推演（${pickText(pack.manifest.shortTitle, 'zh')}）：我的主线是 ${userMultiverse.mainstreamWorld.code}「${pickText(
        userMultiverse.mainstreamWorld.title,
        'zh'
      )}」(${(userMultiverse.mainstreamWorld.probability * 100).toFixed(1)}%)，与市场共识分歧 KL=${comparison.klBits.toFixed(
        2
      )} bits（${pickText(comparison.archetype.label, 'zh')}）👇`
    : `I dueled the prediction market on Prediction Story (${pickText(
        pack.manifest.shortTitle,
        'en'
      )}): My #1 world is ${userMultiverse.mainstreamWorld.code} "${pickText(
        userMultiverse.mainstreamWorld.title,
        'en'
      )}" (${(userMultiverse.mainstreamWorld.probability * 100).toFixed(1)}%) · KL Divergence = ${comparison.klBits.toFixed(
        2
      )} bits (${pickText(comparison.archetype.label, 'en')}) 👇`;

  const xIntentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    tweetText
  )}&url=${encodeURIComponent(challengeUrl)}`;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="You vs. Market Duel">
      <div className="modal-card duel-modal-card">
        <div className="modal-head">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Swords size={18} color="var(--poly-blue)" />
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>
                {incomingChallenge
                  ? lang === 'zh'
                    ? `好友盲测对决 · 你 vs ${incomingChallenge.name} vs 市场`
                    : `Blind Challenge · You vs. ${incomingChallenge.name} vs. Market`
                  : lang === 'zh'
                  ? '对决预测市场 · You vs. Market'
                  : 'You vs. Prediction Market Duel'}
              </h2>
            </div>
            <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              {incomingChallenge
                ? lang === 'zh'
                  ? `主题：${pickText(pack.manifest.title, 'zh')} —— 先独立提交你的 6 项概率判断，提交后揭晓 ${incomingChallenge.name} 与市场的三方分歧。`
                  : `Pack: ${pickText(pack.manifest.title, 'en')} — Enter your 6 priors blind; ${incomingChallenge.name}'s picks reveal alongside market consensus on submit.`
                : lang === 'zh'
                ? `主题：${pickText(pack.manifest.title, 'zh')} —— 给出你的 6 项概率判断，测测你与市场共识的分歧有多深。`
                : `Pack: ${pickText(pack.manifest.title, 'en')} — Set your 6 priors to compute your KL divergence against market consensus.`}
            </p>
          </div>
          <button type="button" className="btn-ghost" onClick={onClose} aria-label="Close">
            <X size={15} />
          </button>
        </div>

        {step === 'calibrate' ? (
          <>
            {incomingChallenge && (
              <div className="challenge-blind-banner">
                <Users size={15} color="var(--poly-blue)" />
                <span>
                  {lang === 'zh'
                    ? `${incomingChallenge.name} 向你发起了平行世界盲测挑战！TA 的 6 项概率已在后台锁定加密隐藏，提交你的答案即可生成「你 vs ${incomingChallenge.name} vs 市场」三方战报。`
                    : `${incomingChallenge.name} sent you a blind worldview challenge! Their 6 priors stay hidden until you click Compute Verdict for the 3-way reveal.`}
                </span>
              </div>
            )}

            <div className="duel-questions-grid">
              {pack.marketsSnapshot.markets.map((m) => {
                const val = myTargets[m.id] ?? m.snapshotProbability;
                const mkt = marketMultiverse.inputs[m.id] ?? m.snapshotProbability;
                return (
                  <div key={m.id} className="duel-q-card">
                    <div className="duel-q-top">
                      <span className="code-tag">{m.code}</span>
                      <span className="duel-q-title">{pickText(m.shortName, lang)}</span>
                      <span className="duel-q-nums">
                        {!incomingChallenge && (
                          <small style={{ color: 'var(--text-muted)', marginRight: 6 }}>
                            {lang === 'zh' ? '市场' : 'Mkt'} {(mkt * 100).toFixed(0)}%
                          </small>
                        )}
                        <strong style={{ color: 'var(--accent-market)' }}>{(val * 100).toFixed(0)}%</strong>
                      </span>
                    </div>

                    <p className="duel-q-text">{pickText(m.question, lang)}</p>

                    <input
                      type="range"
                      min="0.05"
                      max="0.95"
                      step="0.01"
                      value={val}
                      className="range-input"
                      onChange={(e) =>
                        setMyTargets((prev) => ({ ...prev, [m.id]: parseFloat(e.target.value) }))
                      }
                    />

                    <div className="duel-quick-btns">
                      {QUICK_STEPS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          className={`quick-pct-btn ${Math.abs(val - q) < 0.02 ? 'active' : ''}`}
                          onClick={() => setMyTargets((prev) => ({ ...prev, [m.id]: q }))}
                        >
                          {(q * 100).toFixed(0)}%
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="share-actions-row">
              <button
                type="button"
                className="btn-ghost"
                onClick={() => setMyTargets({ ...marketBaseline })}
              >
                {lang === 'zh' ? '恢复市场赔率' : 'Match Market'}
              </button>
              <button type="button" className="btn-duel" onClick={() => setStep('result')}>
                <Swords size={14} />
                <span>
                  {incomingChallenge
                    ? lang === 'zh'
                      ? `揭晓三方战报 (vs ${incomingChallenge.name})`
                      : `Reveal 3-Way Verdict (vs ${incomingChallenge.name})`
                    : lang === 'zh'
                    ? '生成我的对决战报'
                    : 'Compute Duel Verdict'}
                </span>
                <ArrowRight size={14} />
              </button>
            </div>
          </>
        ) : (
          <>
            {threeWay && incomingChallenge ? (
              <div className="duel-verdict-banner duel-verdict-3way">
                <div className="duel-side">
                  <span className="duel-side-tag" style={{ color: 'var(--poly-blue)' }}>
                    {lang === 'zh' ? '你的 #1 主世界线' : 'YOUR #1 WORLD'}
                  </span>
                  <strong>
                    {userMultiverse.mainstreamWorld.code} · {pickText(userMultiverse.mainstreamWorld.title, lang)} (
                    {(userMultiverse.mainstreamWorld.probability * 100).toFixed(1)}%)
                  </strong>
                </div>

                <div className="duel-kl-center">
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {lang === 'zh' ? `你 vs ${incomingChallenge.name} 分歧` : `KL(YOU || ${incomingChallenge.name.toUpperCase()})`}
                  </span>
                  <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', color: 'var(--poly-blue)' }}>
                    {threeWay.klUserFriend.toFixed(2)} bits
                  </strong>
                  <span className="badge badge-whatif">{pickText(threeWay.headToHeadArchetype, lang)}</span>
                </div>

                <div className="duel-side">
                  <span className="duel-side-tag" style={{ color: '#7C3AED' }}>
                    {incomingChallenge.name} #1
                  </span>
                  <strong>
                    {friendMultiverse.mainstreamWorld.code} · {pickText(friendMultiverse.mainstreamWorld.title, lang)} (
                    {(friendMultiverse.mainstreamWorld.probability * 100).toFixed(1)}%)
                  </strong>
                </div>

                <div className="duel-side" style={{ textAlign: 'right' }}>
                  <span className="duel-side-tag" style={{ color: 'var(--text-muted)' }}>
                    {lang === 'zh' ? '市场共识 #1' : 'MARKET #1'}
                  </span>
                  <strong>
                    {marketMultiverse.mainstreamWorld.code} · {pickText(marketMultiverse.mainstreamWorld.title, lang)} (
                    {(marketMultiverse.mainstreamWorld.probability * 100).toFixed(1)}%)
                  </strong>
                </div>
              </div>
            ) : (
              <div className="duel-verdict-banner">
                <div className="duel-side">
                  <span className="duel-side-tag" style={{ color: 'var(--poly-blue)' }}>
                    {lang === 'zh' ? '你的 #1 主世界线' : 'YOUR #1 WORLD'}
                  </span>
                  <strong>
                    {userMultiverse.mainstreamWorld.code} · {pickText(userMultiverse.mainstreamWorld.title, lang)} (
                    {(userMultiverse.mainstreamWorld.probability * 100).toFixed(1)}%)
                  </strong>
                </div>

                <div className="duel-kl-center">
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {lang === 'zh' ? 'KL 分歧度' : 'KL DIVERGENCE'}
                  </span>
                  <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '1.15rem', color: 'var(--poly-blue)' }}>
                    {comparison.klBits.toFixed(2)} bits
                  </strong>
                  <span className="badge badge-whatif">{pickText(comparison.archetype.label, lang)}</span>
                </div>

                <div className="duel-side" style={{ textAlign: 'right' }}>
                  <span className="duel-side-tag" style={{ color: 'var(--text-muted)' }}>
                    {lang === 'zh' ? '市场共识 #1' : 'MARKET CONSENSUS #1'}
                  </span>
                  <strong>
                    {marketMultiverse.mainstreamWorld.code} · {pickText(marketMultiverse.mainstreamWorld.title, lang)} (
                    {(marketMultiverse.mainstreamWorld.probability * 100).toFixed(1)}%)
                  </strong>
                </div>
              </div>
            )}

            <div className="duel-insights-row">
              {(threeWay?.friendGap || comparison.biggestDriverGap) && (
                <div className="duel-insight-pill">
                  <span>
                    {threeWay && incomingChallenge
                      ? lang === 'zh'
                        ? `与 ${incomingChallenge.name} 最大分歧：`
                        : `Biggest Gap vs ${incomingChallenge.name}: `
                      : lang === 'zh'
                      ? '最大分歧筹码：'
                      : 'Biggest Bet Gap: '}
                  </span>
                  <strong>
                    {(threeWay?.friendGap || comparison.biggestDriverGap).code}{' '}
                    {pickText((threeWay?.friendGap || comparison.biggestDriverGap).name, lang)} (
                    {(threeWay?.friendGap || comparison.biggestDriverGap).delta >= 0 ? '+' : ''}
                    {((threeWay?.friendGap || comparison.biggestDriverGap).delta * 100).toFixed(0)}%)
                  </strong>
                </div>
              )}
              {comparison.maxWorldShift && (
                <div className="duel-insight-pill">
                  <span>{lang === 'zh' ? '最大世界线偏移：' : 'Biggest World Shift: '}</span>
                  <strong>
                    {comparison.maxWorldShift.world.code} {pickText(comparison.maxWorldShift.world.title, lang)} (
                    {comparison.maxWorldShift.delta >= 0 ? '+' : ''}
                    {(comparison.maxWorldShift.delta * 100).toFixed(1)}%)
                  </strong>
                </div>
              )}
            </div>

            <div className="share-preview-wrap">
              <img src={cardUrl} alt="You vs Market 1200x630 Card" className="share-preview-img" />
            </div>

            {/* Viral Friend Blind-Challenge Generator Bar */}
            <div className="challenge-invite-bar">
              <div className="challenge-invite-label">
                <Users size={14} color="var(--poly-blue)" />
                <span>
                  {lang === 'zh'
                    ? '向好友发起同题盲测挑战（隐去你的赔率直到对方交卷）'
                    : 'Challenge a Friend (Blind Link — hides your bets until they submit)'}
                </span>
              </div>
              <div className="challenge-invite-controls">
                <input
                  type="text"
                  maxLength={20}
                  value={challengerName}
                  onChange={(e) => setChallengerName(e.target.value)}
                  aria-label="Your nickname for challenge link"
                  placeholder={lang === 'zh' ? '你的署名' : 'Your name'}
                  className="challenge-name-input"
                />
                <input
                  type="text"
                  readOnly
                  value={challengeUrl}
                  className="share-url-input"
                  onFocus={(e) => e.target.select()}
                />
                <button
                  type="button"
                  className="btn-duel"
                  onClick={() => handleCopy(challengeUrl, 'challenge')}
                >
                  {chCopied ? <Check size={13} /> : <Copy size={13} />}
                  <span>
                    {chCopied
                      ? lang === 'zh'
                        ? '挑战链接已复制'
                        : 'Challenge Copied!'
                      : lang === 'zh'
                      ? '复制挑战链接'
                      : 'Copy Challenge Link'}
                  </span>
                </button>
              </div>
            </div>

            <div className="share-url-row">
              <input
                type="text"
                readOnly
                value={shareUrl}
                className="share-url-input"
                onFocus={(e) => e.target.select()}
              />
              <button type="button" className="btn-ghost" onClick={() => handleCopy(shareUrl, 'share')}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? (lang === 'zh' ? '已复制' : 'Copied') : lang === 'zh' ? '复制直链' : 'Copy Link'}</span>
              </button>
            </div>

            <div className="share-actions-row">
              <button type="button" className="btn-ghost" onClick={() => setStep('calibrate')}>
                {lang === 'zh' ? '返回微调' : 'Edit Priors'}
              </button>
              <button type="button" className="btn-ghost" onClick={handleDownload}>
                <Download size={14} />
                <span>{lang === 'zh' ? '下载对比卡 PNG' : 'Download 1200×630 PNG'}</span>
              </button>
              <a href={xIntentUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                <Share2 size={14} />
                <span>{lang === 'zh' ? '发战报到 X' : 'Challenge on X'}</span>
              </a>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  onApplyMyModel(myTargets, userMultiverse.mainstreamWorld.id);
                  onClose();
                }}
              >
                <span>{lang === 'zh' ? '应用到平行世界盘口' : 'Apply to Markets & Map'}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
