import { describe, expect, it } from "vitest";

describe("testovací prostředí", () => {
  it("běží v jsdom a má localStorage", () => {
    localStorage.setItem("konicek", "íhaha");
    expect(localStorage.getItem("konicek")).toBe("íhaha");
    localStorage.clear();
  });
});
