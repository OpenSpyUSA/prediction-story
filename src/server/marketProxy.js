import fs from 'node:fs/promises';
import path from 'node:path';

const TIMEOUT_MS = 4000;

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
    snapshotProbability: market.snapshotProbability,
    liveProbability: null,
    effectiveProbability: market.snapshotProbability,
    status: 'snapshot',
    sourceUsed: 'local-snapshot',
    note: '使用本地 2026-12-08 校准快照',
  };

  if (market.resolved) {
    return {
      ...baseResult,
      note: `合约已趋近结算（${market.resolved}），归档为已坍缩事件`,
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
        if (prob === null) throw new Error('未返回有效盘口价格');
        return prob;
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
            env.METACULUS_API_TOKEN
              ? '暂不支持该题型或无聚合概率'
              : 'Metaculus 匿名请求未返回社区概率（CP），回退快照'
          );
        }
        return prob;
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
        if (prob === null) throw new Error('未返回有效概率');
        return prob;
      },
    });
  }

  if (attempts.length === 0) {
    return {
      ...baseResult,
      note: '工作台结构化先验节点，暂无公开单盘口，采用研究校准快照',
    };
  }

  const failures = [];
  for (const attempt of attempts) {
    try {
      const prob = await attempt.run();
      return {
        ...baseResult,
        liveProbability: prob,
        effectiveProbability: prob,
        status: 'live',
        sourceUsed: attempt.source,
        note: market.invert
          ? `已同步 ${attempt.source} 实时概率（已按 1-p 取反映射）`
          : `已同步 ${attempt.source} 实时概率`,
      };
    } catch (err) {
      const reason =
        err?.name === 'TimeoutError' || err?.name === 'AbortError'
          ? '连接超时'
          : err?.message || '请求失败';
      failures.push(`${attempt.source}: ${reason}`);
    }
  }

  return {
    ...baseResult,
    note: `${failures.join('；')} → 已安全回退快照`,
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
