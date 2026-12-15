// levels.js — the five pictures in hunting order. Each scene module owns its
// painting and its difference list; this file only puts them on the map and
// says how the hunt tightens as you go: more differences, smaller targets,
// a clock that gives a little less per find.
import { harborScene } from './scenes/harbor.js';
import { marketScene } from './scenes/market.js';
import { gardenScene } from './scenes/garden.js';
import { nightfairScene } from './scenes/nightfair.js';
import { teahouseScene } from './scenes/teahouse.js';

export const LEVELS = [harborScene, marketScene, gardenScene, nightfairScene, teahouseScene];

export const TOTAL_DIFFERENCES = LEVELS.reduce((sum, level) => sum + level.differences.length, 0);

// Click tolerance shrinks a touch in the later pictures: the marked radius
// in each scene is the visual size of the change, and a fair click lands
// within it plus this much grace.
export function clickGrace(levelIndex) {
  return Math.max(6, 14 - levelIndex * 2);
}

// Star rating for a cleared picture: three stars wants time to spare,
// no hearts lost and no hints spent; two forgives one of those.
export function starsFor({ timeLeft, timeLimit, mistakes, hintsUsed }) {
  let stars = 1;
  if (timeLeft >= timeLimit * 0.22) stars += 1;
  if (mistakes === 0 && hintsUsed === 0) stars += 1;
  else if (mistakes <= 1 && hintsUsed <= 1 && timeLeft >= timeLimit * 0.4) stars += 1;
  return Math.min(3, stars);
}

export function rankTitle(totalStars, maxStars) {
  const share = maxStars === 0 ? 0 : totalStars / maxStars;
  if (share >= 0.93) return 'Eagle of Twinlight';
  if (share >= 0.73) return 'Harbour Detective';
  if (share >= 0.53) return 'Sharp-Eyed Wanderer';
  if (share >= 0.33) return 'Casual Glancer';
  return 'Happy Squinter';
}
