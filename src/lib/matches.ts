import type { Horse } from "../data/horses";

/**
 * Records a ♥ for a horse. It's a match only when the horse likes you back;
 * returns the (possibly unchanged) list of matched horse ids.
 */
export function addLike(matchIds: string[], horse: Horse): string[] {
  if (!horse.likesYou || matchIds.includes(horse.id)) return matchIds;
  return [...matchIds, horse.id];
}
