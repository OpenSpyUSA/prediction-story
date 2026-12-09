import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchMultiPackLiveMarkets } from '../src/server/marketProxy.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PACK_SNAPSHOTS = {
  'civilization-2026-2033': path.resolve(__dirname, '../src/packs/civilization-2026-2033/markets.json'),
  'us-macro-2028-2032': path.resolve(__dirname, '../src/packs/us-macro-2028-2032/markets.json'),
  'silicon-strait-2027-2031': path.resolve(__dirname, '../src/packs/silicon-strait-2027-2031/markets.json'),
};
const PUBLIC_LIVE_PATH = path.resolve(__dirname, '../public/markets-live.json');
const PUBLIC_HISTORY_PATH = path.resolve(__dirname, '../public/markets-history.json');

async function updateHistoryFile(report) {
  let history = { updatedAt: report.fetchedAt, packs: {} };
  try {
    const raw = await fs.readFile(PUBLIC_HISTORY_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && parsed.packs) {
      history = parsed;
    }
  } catch {
    // Initialize fresh history archive
  }

  const today = new Date(report.fetchedAt).toISOString().slice(0, 10);
  history.updatedAt = report.fetchedAt;

  for (const [packId, packReport] of Object.entries(report.packs)) {
    const marginals = {};
    for (const item of packReport.markets) {
      const applyMode = item.liveApplyMode || 'direct';
      marginals[item.id] =
        item.status === 'live' && typeof item.liveProbability === 'number' && applyMode === 'direct'
          ? Number(item.liveProbability.toFixed(4))
          : Number(item.snapshotProbability.toFixed(4));
    }

    const existingList = Array.isArray(history.packs[packId]) ? history.packs[packId] : [];
    const filtered = existingList.filter((entry) => entry && entry.date !== today);
    filtered.push({
      date: today,
      liveCount: packReport.liveCount,
      marginals,
    });
    filtered.sort((a, b) => a.date.localeCompare(b.date));
    history.packs[packId] = filtered.slice(-365);
  }

  await fs.writeFile(PUBLIC_HISTORY_PATH, JSON.stringify(history, null, 2) + '\n', 'utf-8');
  return today;
}

async function main() {
  const report = await fetchMultiPackLiveMarkets(PACK_SNAPSHOTS, process.env);

  for (const [packId, packReport] of Object.entries(report.packs)) {
    console.log(`\n=== Pack: ${packId} (${packReport.liveCount}/${packReport.totalCount} LIVE) ===`);
    for (const item of packReport.markets) {
      const badge = item.status === 'live' ? (item.liveApplyMode === 'reference' ? 'LIVE REF' : 'LIVE') : 'SNAPSHOT';
      const pct = `${(item.effectiveProbability * 100).toFixed(1)}%`;
      console.log(`[${badge}] ${item.code} ${pct.padStart(6)} | ${item.note}`);
    }
  }

  // Keep calibrated baseline snapshotProbability in markets.json intact as fallback;
  // write multi-pack live proxy matches + daily trend archive to public/ for GitHub Pages.
  await fs.mkdir(path.dirname(PUBLIC_LIVE_PATH), { recursive: true });
  await fs.writeFile(PUBLIC_LIVE_PATH, JSON.stringify(report, null, 2) + '\n', 'utf-8');
  const today = await updateHistoryFile(report);
  console.log(`\nWrote ${report.liveCount}/${report.totalCount} LIVE feeds across ${Object.keys(report.packs).length} packs to ${PUBLIC_LIVE_PATH}`);
  console.log(`Updated daily historical archive (${today}) at ${PUBLIC_HISTORY_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
