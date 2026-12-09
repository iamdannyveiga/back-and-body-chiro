// Run: npm test  (node --experimental-strip-types --test lib/*.test.ts)
// P0 regression guard (2026-12-09): whenever a <section> renders an `absolute inset-0`
// backdrop/gradient overlay, the sibling `.container` content wrapper must establish
// a higher stacking context (`relative` + `z-*`, e.g. `container relative z-10`) so
// headings, CTAs, and forms never paint behind the overlay.
import assert from "node:assert/strict";
import test from "node:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOTS = ["app", "components"];

function walkTsx(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walkTsx(p, out);
    else if (p.endsWith(".tsx")) out.push(p);
  }
  return out;
}

test("homepage #hero-form container paints above the absolute hero backdrop overlay", () => {
  const src = readFileSync("app/page.tsx", "utf8");
  const heroMatch = src.match(/<section[^>]*id="hero-form"[^>]*>([\s\S]*?)<\/section>/);
  assert.ok(heroMatch, 'Expected <section id="hero-form"> in app/page.tsx');
  const heroBody = heroMatch[1];
  const overlayIdx = heroBody.indexOf("absolute inset-0");
  assert.ok(overlayIdx >= 0, "Expected absolute inset-0 gradient overlay in #hero-form");
  const afterOverlay = heroBody.slice(overlayIdx);
  const containerMatch = afterOverlay.match(/<div\s+className=\{?["'`]([^"'`]*\bcontainer\b[^"'`]*)["'`]/);
  assert.ok(containerMatch, "Expected .container wrapper inside #hero-form after overlay");
  const classes = containerMatch[1].split(/\s+/);
  assert.ok(
    classes.includes("relative") && classes.some((c) => /^z-(10|20|30|40|50|\[.+\])$/.test(c)),
    `#hero-form .container must include 'relative' and 'z-10+' to stay above the absolute overlay; got: "${containerMatch[1]}"`
  );
});

test("every container immediately following an absolute inset-0 overlay has relative + z-index", () => {
  const failures: string[] = [];
  for (const root of ROOTS) {
    for (const file of walkTsx(root)) {
      const lines = readFileSync(file, "utf8").split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        if (!lines[i].includes("absolute inset-0")) continue;
        // Look ahead up to 5 lines for a sibling container div
        for (let j = i + 1; j <= Math.min(i + 5, lines.length - 1); j++) {
          const m = lines[j].match(/className=.*\bcontainer\b/);
          if (!m) continue;
          const line = lines[j];
          const hasRel = /\brelative\b/.test(line);
          const hasZ = /\bz-(10|20|30|40|50|\[[^\]]+\])\b/.test(line);
          if (!hasRel || !hasZ) {
            failures.push(`${file}:${j + 1}: ${line.trim()}`);
          }
          break;
        }
      }
    }
  }
  assert.deepEqual(
    failures,
    [],
    `Found .container after absolute inset-0 overlay missing relative + z-index:\n${failures.join("\n")}`
  );
});
