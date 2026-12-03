import { describe, expect, it } from "vitest";
import type { Horse } from "../data/horses";
import { addLike } from "./matches";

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
