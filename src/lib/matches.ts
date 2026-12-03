import type { Horse } from "../data/horses";

/**
 * Records a ♥ for a horse. It's a match only when the horse likes you back;
 * returns the (possibly unchanged) list of matched horse ids.
 */
/**
 * Matched horses in the order the matches happened. Ids of horses that are
 * no longer in the stable are skipped.
 */
export function matchedHorses(horses: Horse[], matchIds: string[]): Horse[] {
  const byId = new Map(horses.map((horse) => [horse.id, horse]));
  return matchIds.flatMap((id) => byId.get(id) ?? []);
}

export function addLike(matchIds: string[], horse: Horse): string[] {
  if (!horse.likesYou || matchIds.includes(horse.id)) return matchIds;
  return [...matchIds, horse.id];
}
