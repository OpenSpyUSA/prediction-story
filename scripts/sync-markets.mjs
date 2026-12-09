import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchAllLiveMarkets } from '../src/server/marketProxy.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SNAPSHOT_PATH = path.resolve(__dirname, '../src/packs/civilization-2026-2033/markets.json');
const PUBLIC_LIVE_PATH = path.resolve(__dirname, '../public/markets-live.json');

async function main() {
  const report = await fetchAllLiveMarkets(SNAPSHOT_PATH, process.env);
  const raw = await fs.readFile(SNAPSHOT_PATH, 'utf-8');
  const snapshot = JSON.parse(raw);

  let updated = 0;
  for (const item of report.markets) {
    const target = snapshot.markets.find((m) => m.id === item.id);
    if (target && item.status === 'live' && item.liveProbability !== null) {
      if (Math.abs(target.snapshotProbability - item.liveProbability) > 1e-6) {
        updated += 1;
      }
      target.snapshotProbability = item.liveProbability;
      target.snapshotDate = report.fetchedAt.slice(0, 10);
    }
    const badge = item.status === 'live' ? 'LIVE' : 'SNAPSHOT';
    const pct = `${(item.effectiveProbability * 100).toFixed(1)}%`;
    console.log(`[${badge}] ${item.code} ${pct.padStart(6)} | ${item.note}`);
  }

  await fs.mkdir(path.dirname(PUBLIC_LIVE_PATH), { recursive: true });
  await fs.writeFile(PUBLIC_LIVE_PATH, JSON.stringify(report, null, 2) + '\n', 'utf-8');

  if (updated > 0) {
    snapshot.lastSyncedAt = report.fetchedAt;
    await fs.writeFile(SNAPSHOT_PATH, JSON.stringify(snapshot, null, 2) + '\n', 'utf-8');
    console.log(`\nUpdated ${updated} live probabilities into ${SNAPSHOT_PATH}`);
  } else {
    console.log('\nNo live probability delta; retained calibrated snapshot and refreshed public/markets-live.json.');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
