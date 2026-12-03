import { describe, expect, it } from "vitest";
import type { Horse } from "../data/horses";
import { addLike, matchedHorses } from "./matches";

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

describe("addLike", () => {
  it("koně, který tě má rád, přidá do shod", () => {
    expect(addLike([], horse("bara", true))).toEqual(["bara"]);
  });

  it("neopětovaná láska shodu nedělá", () => {
    const matches = ["bara"];
    expect(addLike(matches, horse("pepik", false))).toBe(matches);
  });

  it("stejného koně nepřidá dvakrát", () => {
    const matches = ["bara"];
    expect(addLike(matches, horse("bara", true))).toBe(matches);
  });
});

describe("matchedHorses", () => {
  const bara = horse("bara", true);
  const trojan = horse("trojan", true);
  const doubek = horse("doubek", true);
  const stable = [bara, trojan, doubek];

  it("bez shod vrátí prázdnou ohradu", () => {
    expect(matchedHorses(stable, [])).toEqual([]);
  });

  it("vrátí koně v pořadí, v jakém shody vznikly", () => {
    expect(matchedHorses(stable, ["doubek", "bara"])).toEqual([doubek, bara]);
  });

  it("koně, který už ve stáji není, přeskočí", () => {
    expect(matchedHorses(stable, ["bara", "utekl"])).toEqual([bara]);
  });
});
