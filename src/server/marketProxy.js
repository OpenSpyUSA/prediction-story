import fs from 'node:fs/promises';
import path from 'node:path';

const TIMEOUT_MS = 5000;

export function clampProbability(value) {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0 || num >= 1) return null;
  return Number(num.toFixed(4));
}

export function applyInversion(prob, invert = false) {
  if (prob === null) return null;
  const adjusted = invert ? 1 - prob : prob;
  return clampProbability(adjusted);
}

export function parsePolymarketPrice(payload) {
  const market = Array.isArray(payload) ? payload[0] : payload;
  if (!market) return null;
  let prices = market.outcomePrices;
  if (typeof prices === 'string') {
    try {
      prices = JSON.parse(prices);
    } catch {
      return null;
    }
  }
  if (!Array.isArray(prices) || prices.length === 0) return null;
  return clampProbability(prices[0]);
}

function parseMetaculusDateCdf(question, dateCutoff) {
  if (!dateCutoff) return null;
  const aggs = question.aggregations || {};
  const latest =
    aggs.recency_weighted?.latest ||
    aggs.unweighted?.latest ||
    aggs.metaculus_prediction?.latest;

  const forecastValues = latest?.forecast_values;
  const scaling = question.scaling || {};
  const rangeMin = Number(scaling.range_min);
  const rangeMax = Number(scaling.range_max);

  if (!Array.isArray(forecastValues) || forecastValues.length < 2) return null;
  if (!Number.isFinite(rangeMin) || !Number.isFinite(rangeMax) || rangeMax <= rangeMin) {
    return null;
  }

  const cutoffSeconds = Date.parse(dateCutoff) / 1000;
  if (!Number.isFinite(cutoffSeconds)) return null;

  const normPos = Math.min(1, Math.max(0, (cutoffSeconds - rangeMin) / (rangeMax - rangeMin)));
  const scaledIdx = normPos * (forecastValues.length - 1);
  const lo = Math.floor(scaledIdx);
  const hi = Math.min(forecastValues.length - 1, lo + 1);
  const frac = scaledIdx - lo;
  const cdfVal = forecastValues[lo] * (1 - frac) + forecastValues[hi] * frac;
  return clampProbability(cdfVal);
}

export function parseMetaculusProbability(payload, marketConfig = {}) {
  const q = payload?.question;
  if (!q) return null;

  if (q.type === 'binary') {
    const aggs = q.aggregations || {};
    const centers =
      aggs.recency_weighted?.latest?.centers ||
      aggs.unweighted?.latest?.centers ||
      aggs.metaculus_prediction?.latest?.centers;
    if (!Array.isArray(centers) || centers.length === 0) return null;
    return clampProbability(centers[0]);
  }

  if (q.type === 'date' && marketConfig.dateCutoff) {
    return parseMetaculusDateCdf(q, marketConfig.dateCutoff);
  }

  return null;
}

function parseManifoldProbability(payload) {
  return clampProbability(payload?.probability);
}

export function selectBestManifoldMarket(marketsList, searchConfig = {}) {
  if (!Array.isArray(marketsList) || marketsList.length === 0) return null;
  const minBettors = searchConfig.minBettors ?? 15;
  const mustRe = searchConfig.mustMatch ? new RegExp(searchConfig.mustMatch, 'i') : null;
  const excludeRe = searchConfig.excludeMatch ? new RegExp(searchConfig.excludeMatch, 'i') : null;

  const candidates = marketsList.filter((m) => {
    if (!m || m.isResolved) return false;
    if (m.outcomeType !== 'BINARY') return false;
    if ((m.uniqueBettorCount || 0) < minBettors) return false;
    const p = Number(m.probability);
    if (!Number.isFinite(p) || p <= 0.01 || p >= 0.99) return false;

    const text = `${m.question || ''} ${m.slug || ''}`;
    if (mustRe && !mustRe.test(text)) return false;
    if (excludeRe && excludeRe.test(text)) return false;
    return true;
  });

  if (candidates.length === 0) return null;

  candidates.sort((a, b) => (b.uniqueBettorCount || 0) - (a.uniqueBettorCount || 0));
  const best = candidates[0];
  const prob = applyInversion(clampProbability(best.probability), Boolean(searchConfig.searchInvert));
  if (prob === null) return null;

  return {
    prob,
    matchedQuestion: best.question,
    matchedUrl: best.url || (best.slug ? `https://manifold.markets/${best.slug}` : null),
    bettors: best.uniqueBettorCount || 0,
  };
}

async function fetchJsonWithTimeout(url, headers = {}) {
  const res = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'PredictionStory/0.2',
      ...headers,
    },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

export async function probeMarketLive(market, env = process.env) {
  const baseResult = {
    id: market.id,
    code: market.code,
    liveApplyMode: market.liveApplyMode || 'direct',
    snapshotProbability: market.snapshotProbability,
    liveProbability: null,
    effectiveProbability: market.snapshotProbability,
    status: 'snapshot',
    sourceUsed: 'local-snapshot',
    matchedQuestion: null,
    matchedUrl: null,
    bettors: null,
    note: 'Calibrated 2026-12-08 snapshot',
  };

  if (market.resolved) {
    return {
      ...baseResult,
      note: `Resolved ${market.resolved} (archived collapsed branch)`,
    };
  }

  const attempts = [];

  if (market.polymarketSlug) {
    attempts.push({
      source: 'Polymarket Gamma',
      run: async () => {
        const url = `https://gamma-api.polymarket.com/markets?slug=${encodeURIComponent(market.polymarketSlug)}`;
        const json = await fetchJsonWithTimeout(url);
        const prob = applyInversion(parsePolymarketPrice(json), market.invert);
        if (prob === null) throw new Error('No active outcome price');
        const first = Array.isArray(json) ? json[0] : json;
        return {
          prob,
          matchedQuestion: first?.question || null,
          matchedUrl: first?.slug ? `https://polymarket.com/event/${first.slug}` : market.url,
          bettors: null,
        };
      },
    });
  }

  if (market.metaculusId) {
    attempts.push({
      source: 'Metaculus API',
      run: async () => {
        const url = `https://www.metaculus.com/api/posts/${market.metaculusId}/`;
        const headers = env.METACULUS_API_TOKEN
          ? { Authorization: `Token ${env.METACULUS_API_TOKEN}` }
          : {};
        const json = await fetchJsonWithTimeout(url, headers);
        const rawProb = parseMetaculusProbability(json, market);
        const prob = applyInversion(rawProb, market.invert);
        if (prob === null) {
          throw new Error(
            env.METACULUS_API_TOKEN ? 'Unsupported question type or no CP' : 'No anonymous CP'
          );
        }
        return {
          prob,
          matchedQuestion: json?.title || null,
          matchedUrl: market.url,
          bettors: json?.nr_forecasters || null,
        };
      },
    });
  }

  if (market.manifoldSlug) {
    attempts.push({
      source: 'Manifold API',
      run: async () => {
        const url = `https://api.manifold.markets/v0/slug/${encodeURIComponent(market.manifoldSlug)}`;
        const json = await fetchJsonWithTimeout(url);
        const prob = applyInversion(parseManifoldProbability(json), market.invert);
        if (prob === null) throw new Error('No valid probability');
        return {
          prob,
          matchedQuestion: json?.question || null,
          matchedUrl: json?.url || market.url,
          bettors: json?.uniqueBettorCount || null,
        };
      },
    });
  }

  if (market.manifoldSearch?.terms?.length) {
    attempts.push({
      source: 'Manifold Live Search',
      run: async () => {
        const aggregated = [];
        const settled = await Promise.allSettled(
          market.manifoldSearch.terms.map((term) => {
            const url = `https://api.manifold.markets/v0/search-markets?term=${encodeURIComponent(
              term
            )}&filter=open&contractType=BINARY&sort=liquidity&limit=10`;
            return fetchJsonWithTimeout(url);
          })
        );
        for (const r of settled) {
          if (r.status === 'fulfilled' && Array.isArray(r.value)) {
            aggregated.push(...r.value);
          }
        }
        if (aggregated.length === 0) {
          throw new Error('Manifold search unreachable or empty');
        }
        const picked = selectBestManifoldMarket(aggregated, market.manifoldSearch);
        if (!picked) {
          throw new Error('No matching open binary contract above bettor threshold');
        }
        return picked;
      },
    });
  }

  if (attempts.length === 0) {
    return {
      ...baseResult,
      note: 'Calibrated structural prior (snapshot)',
    };
  }

  const failures = [];
  for (const attempt of attempts) {
    try {
      const hit = await attempt.run();
      return {
        ...baseResult,
        liveProbability: hit.prob,
        effectiveProbability: hit.prob,
        status: 'live',
        sourceUsed: attempt.source,
        matchedQuestion: hit.matchedQuestion,
        matchedUrl: hit.matchedUrl,
        bettors: hit.bettors,
        note: `${attempt.source}${hit.bettors ? ` (${hit.bettors} traders)` : ''}: ${
          hit.matchedQuestion || 'Synced live odds'
        }`,
      };
    } catch (err) {
      const reason =
        err?.name === 'TimeoutError' || err?.name === 'AbortError'
          ? 'timeout'
          : err?.message || 'failed';
      failures.push(`${attempt.source}: ${reason}`);
    }
  }

  return {
    ...baseResult,
    note: `${failures.join('; ')} → snapshot fallback`,
  };
}

export async function fetchAllLiveMarkets(snapshotPath, env = process.env) {
  const resolvedPath = path.resolve(snapshotPath);
  const raw = await fs.readFile(resolvedPath, 'utf-8');
  const snapshot = JSON.parse(raw);

  const results = await Promise.all(
    snapshot.markets.map((market) => probeMarketLive(market, env))
  );

  const liveCount = results.filter((item) => item.status === 'live').length;

  return {
    fetchedAt: new Date().toISOString(),
    snapshotDate: snapshot.generatedAt,
    liveCount,
    totalCount: results.length,
    markets: results,
  };
}

export async function fetchMultiPackLiveMarkets(packSnapshotMap, env = process.env) {
  const entries = Object.entries(packSnapshotMap);
  const settled = await Promise.all(
    entries.map(async ([packId, snapshotPath]) => {
      const report = await fetchAllLiveMarkets(snapshotPath, env);
      return [packId, report];
    })
  );

  const packs = Object.fromEntries(settled);
  const firstPackId = entries[0]?.[0];
  const defaultReport = firstPackId ? packs[firstPackId] : { markets: [] };
  const liveCount = settled.reduce((acc, [, rep]) => acc + rep.liveCount, 0);
  const totalCount = settled.reduce((acc, [, rep]) => acc + rep.totalCount, 0);

  return {
    fetchedAt: new Date().toISOString(),
    packs,
    markets: defaultReport.markets,
    liveCount,
    totalCount,
  };
}
