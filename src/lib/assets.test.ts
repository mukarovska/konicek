import { describe, expect, it } from "vitest";
import { publicUrl } from "./assets";

describe("publicUrl", () => {
  it("v kořeni nechá cestu, jak je", () => {
    expect(publicUrl("/kone/bara.svg", "/")).toBe("/kone/bara.svg");
  });

  it("na podadrese přidá prefix", () => {
    expect(publicUrl("/kone/bara.svg", "/konicek/")).toBe(
      "/konicek/kone/bara.svg",
    );
  });

  it("zvládne cestu bez lomítka i base bez koncového lomítka", () => {
    expect(publicUrl("kone/bara.svg", "/konicek")).toBe(
      "/konicek/kone/bara.svg",
    );
  });

  it("bez base použije tu z Vite", () => {
    expect(publicUrl("/kone/bara.svg")).toBe(
      `${import.meta.env.BASE_URL}kone/bara.svg`,
    );
  });
});
