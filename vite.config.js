import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchAllLiveMarkets } from './src/server/marketProxy.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SNAPSHOT_PATH = path.join(__dirname, 'src/packs/civilization-2026-2033/markets.json');

function attachMarketProxy(server) {
  server.middlewares.use('/api/markets/live', async (_req, res) => {
    try {
      const payload = await fetchAllLiveMarkets(SNAPSHOT_PATH, process.env);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.end(JSON.stringify(payload));
    } catch (error) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(
        JSON.stringify({
          error: 'Market proxy error; falling back to local snapshot',
          detail: error?.message || String(error),
        })
      );
    }
  });
}

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'predictionstory-market-proxy',
      configureServer(server) {
        attachMarketProxy(server);
      },
      configurePreviewServer(server) {
        attachMarketProxy(server);
      },
    },
  ],
});
