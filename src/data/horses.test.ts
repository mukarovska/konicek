import { describe, expect, it } from "vitest";
import { horses } from "./horses";

// Contents of every image in public/kone/, keyed by path ("/public/kone/bara.svg").
const images = import.meta.glob<string>("/public/kone/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});

describe("stáj", () => {
  it("každý kůň má unikátní id", () => {
    const ids = horses.map((horse) => horse.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  describe.each(horses)("$name", (horse) => {
    it("id je bez diakritiky, mezer a velkých písmen", () => {
      expect(horse.id).toMatch(/^[a-z0-9-]+$/);
    });

    it("bio má nejvýš 90 znaků", () => {
      expect(horse.bio.length).toBeLessThanOrEqual(90);
    });

    it("má přesně 3 zájmy", () => {
      expect(horse.interests).toHaveLength(3);
    });

    it("fotka leží v public/kone/ a má rozměr 600×800", () => {
      expect(horse.photo).toBe(`/kone/${horse.id}.svg`);
      const svg = images[`/public${horse.photo}`];
      expect(svg, `chybí public${horse.photo}`).toBeDefined();
      expect(svg).toContain('viewBox="0 0 600 800"');
    });
  });
});
