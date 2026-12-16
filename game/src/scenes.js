// The four NEON TWIN hunts, in campaign order.

import { harbor } from './scene-harbor.js';
import { market } from './scene-market.js';
import { garden } from './scene-garden.js';
import { rooftops } from './scene-rooftops.js';

export const LEVELS = [harbor, market, garden, rooftops];

export function totalDifferences() {
  return LEVELS.reduce((sum, level) => sum + level.diffs.length, 0);
}
