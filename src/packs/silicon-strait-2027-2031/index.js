import marketsSnapshot from './markets.json';
import { ACTORS } from './actors.js';
import { ARTIFACTS } from './artifacts.js';
import { SCENARIOS } from './scenarios.js';
import { EVIDENCE_SENSORS } from './evidence.js';
import { PACK_MANIFEST } from './manifest.js';
import {
  VARIABLE_ORDER,
  SHORT_CODES,
  CAUSAL_CPT,
  classifyState,
  REGIME_META,
  WORLD_META,
  COLLAPSED_WORLD,
  WORLD_SENSOR_LINKS,
  JOINT_FORECAST_DEFS,
  PRESET_SCENARIOS,
} from './dag.js';

export const SILICON_STRAIT_PACK = {
  manifest: PACK_MANIFEST,
  marketsSnapshot,
  actors: ACTORS,
  artifacts: ARTIFACTS,
  scenarios: SCENARIOS,
  evidenceSensors: EVIDENCE_SENSORS,
  variableOrder: VARIABLE_ORDER,
  shortCodes: SHORT_CODES,
  causalCpt: CAUSAL_CPT,
  classifyState,
  regimes: REGIME_META,
  worlds: WORLD_META,
  collapsedWorld: COLLAPSED_WORLD,
  worldSensorLinks: WORLD_SENSOR_LINKS,
  jointForecastDefs: JOINT_FORECAST_DEFS,
  presets: PRESET_SCENARIOS,
};
