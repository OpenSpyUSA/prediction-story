import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchAllLiveMarkets } from '../src/server/marketProxy.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SNAPSHOT_PATH = path.resolve(__dirname, '../src/packs/civilization-2026-2033/markets.json');
const PUBLIC_LIVE_PATH = path.resolve(__dirname, '../public/markets-live.json');

async function main() {
  const report = await fetchAllLiveMarkets(SNAPSHOT_PATH, process.env);

  for (const item of report.markets) {
    const badge = item.status === 'live' ? 'LIVE' : 'SNAPSHOT';
    const pct = `${(item.effectiveProbability * 100).toFixed(1)}%`;
    console.log(`[${badge}] ${item.code} ${pct.padStart(6)} | ${item.note}`);
  }

  // Keep calibrated baseline snapshotProbability in markets.json intact as fallback;
  // write live proxy matches + timestamps to public/markets-live.json for GitHub Pages.
  await fs.mkdir(path.dirname(PUBLIC_LIVE_PATH), { recursive: true });
  await fs.writeFile(PUBLIC_LIVE_PATH, JSON.stringify(report, null, 2) + '\n', 'utf-8');
  console.log(`\nWrote ${report.liveCount}/${report.totalCount} LIVE feeds to ${PUBLIC_LIVE_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
