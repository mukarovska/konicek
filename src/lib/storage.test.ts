import { beforeEach, describe, expect, it } from "vitest";
import { loadState, saveState, STORAGE_KEY } from "./storage";
import { emptyState, type SwipeState } from "./swipe";

beforeEach(() => {
  localStorage.clear();
});

describe("loadState / saveState", () => {
  it("prázdná paměť znamená čistý start", () => {
    expect(loadState()).toEqual(emptyState());
  });

  it("uložené rozhodnutí a shody přežijí obnovení stránky", () => {
    const state: SwipeState = {
      decisions: { bara: "like", pepik: "nope" },
      matchIds: ["bara"],
    };
    saveState(state);
    expect(loadState()).toEqual(state);
  });

  it("rozbitý JSON appku neshodí", () => {
    localStorage.setItem(STORAGE_KEY, "{tohle není seno");
    expect(loadState()).toEqual(emptyState());
  });

  it.each([
    ["null", null],
    ["pole", []],
    ["chybějící shody", { decisions: {} }],
    ["neznámé rozhodnutí", { decisions: { bara: "možná" }, matchIds: [] }],
    ["shody nejsou texty", { decisions: {}, matchIds: [42] }],
  ])("data ve špatném tvaru (%s) zahodí", (_, value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    expect(loadState()).toEqual(emptyState());
  });
});
