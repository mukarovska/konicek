import type { Horse } from "../data/horses";
import { addLike } from "./matches";

export type Decision = "like" | "nope";

export type SwipeState = {
  /** Every horse you've already decided about, keyed by horse id. */
  decisions: Record<string, Decision>;
  /** Ids of horses that are a match, in the order they happened. */
  matchIds: string[];
};

export function emptyState(): SwipeState {
  return { decisions: {}, matchIds: [] };
}

/**
 * Records a decision about a horse. `isMatch` is true only when this ♥
 * created a new match. Deciding twice about the same horse changes nothing.
 */
export function decide(
  state: SwipeState,
  horse: Horse,
  decision: Decision,
): { state: SwipeState; isMatch: boolean } {
  if (horse.id in state.decisions) return { state, isMatch: false };

  const matchIds =
    decision === "like" ? addLike(state.matchIds, horse) : state.matchIds;

  return {
    state: {
      decisions: { ...state.decisions, [horse.id]: decision },
      matchIds,
    },
    isMatch: matchIds !== state.matchIds,
  };
}

/** Horses still waiting for a decision, in deck order. Empty = out of horses. */
export function remainingHorses(horses: Horse[], state: SwipeState): Horse[] {
  return horses.filter((horse) => !(horse.id in state.decisions));
}

/** A drag this long (px) is a decision on its own. */
export const SWIPE_DISTANCE = 110;
/** A flick this fast (px/s) is a decision too, if it travelled at least FLICK_DISTANCE. */
export const SWIPE_VELOCITY = 500;
export const FLICK_DISTANCE = 40;

/** Turns the end of a sideways drag into a decision, or null to snap back. */
export function swipeDecision(
  offsetX: number,
  velocityX: number,
): Decision | null {
  const distance = Math.abs(offsetX);
  const isFlick =
    Math.abs(velocityX) > SWIPE_VELOCITY &&
    distance > FLICK_DISTANCE &&
    Math.sign(velocityX) === Math.sign(offsetX);
  if (distance <= SWIPE_DISTANCE && !isFlick) return null;
  return offsetX > 0 ? "like" : "nope";
}

/** Starts the deck over. Matches stay: a match is a match. */
export function restart(state: SwipeState): SwipeState {
  return { decisions: {}, matchIds: state.matchIds };
}
