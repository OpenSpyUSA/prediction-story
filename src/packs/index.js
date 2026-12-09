import { CIVILIZATION_PACK } from './civilization-2026-2033/index.js';
import { US_MACRO_PACK } from './us-macro-2028-2032/index.js';
import { SILICON_STRAIT_PACK } from './silicon-strait-2027-2031/index.js';

export const PACKS = [CIVILIZATION_PACK, US_MACRO_PACK, SILICON_STRAIT_PACK];
export const PACK_MAP = Object.fromEntries(PACKS.map((p) => [p.manifest.id, p]));
export const DEFAULT_PACK = CIVILIZATION_PACK;
