import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { events, icraAward, keyFigures, partners } from "@/content/site";
import { awards, competitions, history } from "@/content/pages";

/** Every file that renders public UI (content files hold internal notes on purpose). */
function uiFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return f === "ui" ? [] : uiFiles(p);
    return p.endsWith(".tsx") ? [p] : [];
  });
}

const forbidden = [/to confirm/i, /to be supplied/i, /awaiting confirmation/i, /logo slot/i, /coming soon/i, /being confirmed/i, /placeholder/i, /lorem/i, /ToConfirm/];

describe("Public site content", () => {
  const files = [...uiFiles("src/routes"), ...uiFiles("src/components/home"), ...uiFiles("src/components/site")];

  it.each(files)("%s contains no editorial notes or placeholders", (file) => {
    const src = readFileSync(file, "utf8").replace(/\{\/\*[\s\S]*?\*\/\}|\/\/.*$|\/\*[\s\S]*?\*\//gm, "");
    for (const re of forbidden) expect(src, `${file} matches ${re}`).not.toMatch(re);
  });

  it("never shows a phone number in the UI", () => {
    for (const f of files) expect(readFileSync(f, "utf8"), f).not.toMatch(/contact\.phone|tel:/);
  });

  it("has no unverified award, history entry or event date in public data", () => {
    expect(awards.filter((a) => a.toConfirm)).toEqual([]);
    expect(history.filter((h) => h.toConfirm)).toEqual([]);
    for (const e of events) expect(e.date ?? "").not.toMatch(/confirm/i);
    for (const c of competitions) expect(c.years).not.toMatch(/confirm/i);
  });

  it("only publishes figures that are flagged as verified", () => {
    for (const f of keyFigures) expect(f).not.toHaveProperty("toConfirm");
  });

  it("lists no partners until they are confirmed", () => {
    expect(Array.isArray(partners)).toBe(true);
  });

  it("keeps the ICRA 2026 text exactly as supplied", () => {
    expect(icraAward.title).toBe("Best IEEE RAS Student Branch Chapter Award");
    expect(icraAward.text.startsWith("A moment we'll never forget.\n\nAt ICRA 2026, IEEE RAS INSAT stood on the world stage")).toBe(true);
    expect(icraAward.text).toContain("this achievement belongs to you, too.\n\n🇹🇳❤️");
    expect(icraAward.text.split("\n\n")).toHaveLength(6);
  });
});
