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
  // write multi-pack live proxy matches + timestamps to public/markets-live.json for GitHub Pages.
  await fs.mkdir(path.dirname(PUBLIC_LIVE_PATH), { recursive: true });
  await fs.writeFile(PUBLIC_LIVE_PATH, JSON.stringify(report, null, 2) + '\n', 'utf-8');
  console.log(`\nWrote ${report.liveCount}/${report.totalCount} LIVE feeds across ${Object.keys(report.packs).length} packs to ${PUBLIC_LIVE_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
