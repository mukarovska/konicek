import { describe, expect, it } from "vitest";
import { formatDistance, formatNumber } from "./format";

// Intl uses non-breaking spaces as group separators; normalize them for readability.
const plain = (text: string) => text.replace(/\s/g, " ");

describe("formatNumber", () => {
  it("odděluje tisíce mezerou", () => {
    expect(plain(formatNumber(3200))).toBe("3 200");
  });

  it("používá desetinnou čárku", () => {
    expect(formatNumber(0.5)).toBe("0,5");
  });
});

describe("formatDistance", () => {
  it("vzdálenost pod kilometr ukáže v metrech", () => {
    expect(formatDistance(0.2)).toBe("200 m od tebe");
  });

  it("jinak v kilometrech", () => {
    expect(formatDistance(3)).toBe("3 km od tebe");
    expect(plain(formatDistance(1840))).toBe("1 840 km od tebe");
  });
});
