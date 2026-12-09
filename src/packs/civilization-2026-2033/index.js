import marketsSnapshot from './markets.json';
import { ACTORS } from './actors.js';
import { SCENARIOS } from './scenarios.js';
import { EVIDENCE_SENSORS } from './evidence.js';
import { PACK_MANIFEST } from './manifest.js';

export const CIVILIZATION_PACK = {
  manifest: PACK_MANIFEST,
  marketsSnapshot,
  actors: ACTORS,
  scenarios: SCENARIOS,
  evidenceSensors: EVIDENCE_SENSORS,
};
