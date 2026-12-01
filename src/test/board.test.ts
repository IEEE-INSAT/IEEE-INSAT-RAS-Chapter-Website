import { describe, expect, it } from "vitest";

import { currentBoard, pastBoard } from "@/content/pages";

// The bureau is the chapter's own record of who holds which seat. If a name or position
// changes here, the About page changes with it — so the pair is asserted, not the count.
describe("Current executive bureau", () => {
  const expected: Record<string, string> = {
    "Mohamed Baccouche": "RAS SBC Chair",
    "Yasmin Loukil": "RAS SBC VCTA",
    "Tasnim Daly": "RAS SBC VCMA",
    "Senda Derouiche": "RAS Secretary",
    "Fatma Messai": "RAS SBC CTreso",
    "Loua Klai": "RAS SBC Logistics Manager",
    "Belkis Ghedir": "RAS SBC Media",
  };

  it("lists every member with the exact position the chapter supplied, in order", () => {
    expect(currentBoard.members.map((m) => [m.name, m.role])).toEqual(Object.entries(expected));
  });

  it("keeps the previous website's board separate from the current one", () => {
    expect(pastBoard.mandate).toBe("2021–2022");
    const current = currentBoard.members.map((m) => m.name);
    for (const m of pastBoard.members) expect(current).not.toContain(m.name);
  });

  it("pairs each member with the portrait the chapter identified", () => {
    const portraits = Object.fromEntries(currentBoard.members.map((m) => [m.name, m.portrait]));
    expect(portraits).toEqual({
      "Mohamed Baccouche": 6, "Yasmin Loukil": 7, "Tasnim Daly": 4, "Senda Derouiche": 2,
      "Fatma Messai": 5, "Loua Klai": 3, "Belkis Ghedir": 1,
    });
  });

  it("publishes no personal contact details for members", () => {
    for (const m of currentBoard.members) {
      expect(JSON.stringify(m)).not.toMatch(/@|\+?\d[\d\s]{6,}/);
    }
  });
});
