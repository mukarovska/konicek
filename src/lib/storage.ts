import { emptyState, type Decision, type SwipeState } from "./swipe";

export const STORAGE_KEY = "konicek:v1";

const isDecision = (value: unknown): value is Decision =>
  value === "like" || value === "nope";

function isSwipeState(value: unknown): value is SwipeState {
  if (typeof value !== "object" || value === null) return false;
  const { decisions, matchIds } = value as Record<string, unknown>;
  return (
    typeof decisions === "object" &&
    decisions !== null &&
    !Array.isArray(decisions) &&
    Object.values(decisions).every(isDecision) &&
    Array.isArray(matchIds) &&
    matchIds.every((id) => typeof id === "string")
  );
}

/** Loads saved decisions and matches. Anything broken means a fresh start. */
export function loadState(storage: Storage = localStorage): SwipeState {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw === null) return emptyState();
    const parsed: unknown = JSON.parse(raw);
    return isSwipeState(parsed) ? parsed : emptyState();
  } catch {
    return emptyState();
  }
}

export function saveState(
  state: SwipeState,
  storage: Storage = localStorage,
): void {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Full or blocked storage: the app keeps working, it just forgets.
  }
}
