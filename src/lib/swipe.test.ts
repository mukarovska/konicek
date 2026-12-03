import { describe, expect, it } from "vitest";
import type { Horse } from "../data/horses";
import {
  decide,
  emptyState,
  remainingHorses,
  restart,
  swipeDecision,
} from "./swipe";

const horse = (id: string, likesYou: boolean): Horse => ({
  id,
  name: id,
  age: 5,
  breed: "Hafling",
  distanceKm: 1,
  likesYou,
  bio: "",
  interests: [],
  photo: "",
});

const bara = horse("bara", true);
const pepik = horse("pepik", false);
const trojan = horse("trojan", true);
const stable = [bara, pepik, trojan];

describe("decide", () => {
  it("♥ koni, který tě má rád, je shoda", () => {
    const { state, isMatch } = decide(emptyState(), bara, "like");
    expect(isMatch).toBe(true);
    expect(state.matchIds).toEqual(["bara"]);
    expect(state.decisions).toEqual({ bara: "like" });
  });

  it("♥ neopětované lásce shodu nedělá, ale koně si zapamatuje", () => {
    const { state, isMatch } = decide(emptyState(), pepik, "like");
    expect(isMatch).toBe(false);
    expect(state.matchIds).toEqual([]);
    expect(state.decisions).toEqual({ pepik: "like" });
  });

  it("✕ shodu nedělá ani u koně, který tě má rád", () => {
    const { state, isMatch } = decide(emptyState(), bara, "nope");
    expect(isMatch).toBe(false);
    expect(state.matchIds).toEqual([]);
    expect(state.decisions).toEqual({ bara: "nope" });
  });

  it("podruhé o stejném koni rozhodnout nejde", () => {
    const first = decide(emptyState(), bara, "nope").state;
    const second = decide(first, bara, "like");
    expect(second.state).toBe(first);
    expect(second.isMatch).toBe(false);
  });

  it("původní stav nemění", () => {
    const before = emptyState();
    decide(before, bara, "like");
    expect(before).toEqual(emptyState());
  });
});

describe("remainingHorses", () => {
  it("na začátku jsou ve stáji všichni koně v původním pořadí", () => {
    expect(remainingHorses(stable, emptyState())).toEqual(stable);
  });

  it("vynechá koně, o kterých už je rozhodnuto", () => {
    const state = decide(emptyState(), pepik, "nope").state;
    expect(remainingHorses(stable, state)).toEqual([bara, trojan]);
  });

  it("když je rozhodnuto o všech, koně došli", () => {
    const state = stable.reduce(
      (acc, h) => decide(acc, h, "like").state,
      emptyState(),
    );
    expect(remainingHorses(stable, state)).toEqual([]);
  });
});

describe("swipeDecision", () => {
  it("dlouhé tažení doprava je ♥, doleva ✕", () => {
    expect(swipeDecision(150, 0)).toBe("like");
    expect(swipeDecision(-150, 0)).toBe("nope");
  });

  it("krátké pomalé tažení kartu vrátí", () => {
    expect(swipeDecision(60, 100)).toBeNull();
    expect(swipeDecision(-60, -100)).toBeNull();
  });

  it("rychlý švih stačí i na kratší vzdálenost", () => {
    expect(swipeDecision(60, 900)).toBe("like");
    expect(swipeDecision(-60, -900)).toBe("nope");
  });

  it("rychlé cuknutí o pár pixelů se nepočítá", () => {
    expect(swipeDecision(30, 2000)).toBeNull();
  });

  it("švih proti směru tažení se nepočítá", () => {
    expect(swipeDecision(60, -900)).toBeNull();
  });
});

describe("restart", () => {
  it("zapomene rozhodnutí, ale shody nechá", () => {
    const state = decide(emptyState(), bara, "like").state;
    const fresh = restart(state);
    expect(fresh.decisions).toEqual({});
    expect(fresh.matchIds).toEqual(["bara"]);
    expect(remainingHorses(stable, fresh)).toEqual(stable);
  });

  it("opakovaný ♥ po restartu shodu nezdvojí ani znovu neohlásí", () => {
    const state = restart(decide(emptyState(), bara, "like").state);
    const again = decide(state, bara, "like");
    expect(again.isMatch).toBe(false);
    expect(again.state.matchIds).toEqual(["bara"]);
  });
});
