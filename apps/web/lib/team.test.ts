import { describe, expect, it } from "vitest";

import { TEAM } from "./team";

describe("TEAM", () => {
  it("is alphabetical and excludes former members", () => {
    const names = TEAM.map((member) => member.name);
    expect(names).toEqual([
      "Agus",
      "Daniel",
      "Joaquín",
      "Juan David",
      "Juan Pablo",
      "Pedro",
      "Rocío",
    ]);
    expect(names).not.toContain("Emiliano");
    expect(names).not.toContain("Juan Manuel");
  });

  it("keeps Daniel and Rocío without roles", () => {
    expect(
      TEAM.find((member) => member.name === "Daniel")?.role,
    ).toBeUndefined();
    expect(
      TEAM.find((member) => member.name === "Rocío")?.role,
    ).toBeUndefined();
    expect(TEAM.find((member) => member.name === "Agus")?.role).toMatch(/PM/);
  });
});
