import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { matchRoutes } from "react-router";
import { describe, expect, it } from "vitest";

import { nav } from "@/content/site";
import { legacyRedirects, routes } from "@/routes";

/** True when the path opens a page rather than the catch-all "not found" route. */
function opensPage(path: string) {
  const route = matchRoutes(routes, path)?.at(-1)?.route;
  return route !== undefined && route.path !== "*";
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return f === "test" ? [] : sourceFiles(p);
    return /\.tsx?$/.test(p) ? [p] : [];
  });
}

const sources = sourceFiles("src").map((f) => readFileSync(f, "utf8"));
const allSource = sources.join("\n");

/** Every internal link written in the code: `to="/…"` props and the targets of legacy redirects. */
const internalLinks = [
  ...new Set([
    ...[...allSource.matchAll(/\bto="(\/[^"]*)"/g)].map((m) => m[1]!),
    ...nav.map((n) => n.to),
    ...Object.values(legacyRedirects),
  ]),
];

// Match routes without rendering: jsdom never loads the stylesheets or media the pages use.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    expect(matchRoutes(routes, "/")?.at(-1)?.route.index).toBe(true);
    expect(opensPage("/this-page-does-not-exist")).toBe(false);
  });

  it.each(internalLinks)("internal link %s opens a page", (link) => {
    expect(opensPage(link.split("#")[0]!)).toBe(true);
  });

  it.each(internalLinks.filter((l) => l.includes("#")))(
    "internal link %s points at an existing section",
    (link) => {
      expect(allSource).toContain(`id="${link.split("#")[1]}"`);
    },
  );

  it.each(Object.keys(legacyRedirects))("old site address /%s is redirected, not a 404", (path) => {
    const sample = path.replace(":slug", "some-activity");
    expect(opensPage(`/${sample}`)).toBe(true);
  });
});
