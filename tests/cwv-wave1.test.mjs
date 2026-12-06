import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

test("third-party analytics use interaction-first + 5000ms fallback and no inlineCss bloat", () => {
  for (const rel of ["components/GoogleAnalytics.tsx", "components/MetaPixel.tsx", "components/Clarity.tsx"]) {
    const txt = fs.readFileSync(path.join(root, rel), "utf8");
    assert.ok(!txt.includes('strategy="afterInteractive"'), `${rel} still has afterInteractive`);
    assert.ok(!txt.includes('strategy="lazyOnload"'), `${rel} still has lazyOnload`);
    assert.ok(txt.includes("pointerdown"));
    assert.ok(txt.includes("5000"));
  }
  const cfg = fs.readFileSync(path.join(root, "next.config.ts"), "utf8");
  assert.ok(!cfg.includes("inlineCss: true"));
});

test("hero-clinic.webp preloaded in layout head and og:image intact", () => {
  const layout = fs.readFileSync(path.join(root, "app/layout.tsx"), "utf8");
  assert.ok(layout.includes('rel="preload" as="image" href="/images/hero-clinic.webp"'));
  assert.ok(layout.includes('url: "/images/hero-clinic.webp"'));
});
test('hero section has zero ScrollReveal opacity:0 wrappers and Navigation logo has fetchPriority=high', () => {
  const page = fs.readFileSync(path.join(process.cwd(), 'app/page.tsx'), 'utf8');
  const hero = page.match(/<section\b[\s\S]*?<\/section>/)?.[0] || '';
  assert.ok(hero.length > 100 && !hero.includes('ScrollReveal'), 'Hero must not use ScrollReveal (opacity:0)');
  const nav = fs.readFileSync(path.join(process.cwd(), 'components/Navigation.tsx'), 'utf8');
  assert.ok(nav.includes('fetchPriority="high"'), 'Navigation logo must have fetchPriority="high"');
});
