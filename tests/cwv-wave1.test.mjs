import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

test("third-party analytics use lazyOnload and tracking IDs stay intact", () => {
  for (const rel of ["components/GoogleAnalytics.tsx", "components/MetaPixel.tsx", "components/Clarity.tsx"]) {
    const txt = fs.readFileSync(path.join(root, rel), "utf8");
    assert.ok(!txt.includes('strategy="afterInteractive"'), `${rel} still has afterInteractive`);
    assert.ok(txt.includes('strategy="lazyOnload"'), `${rel} missing lazyOnload`);
  }
  const mp = fs.readFileSync(path.join(root, "components/MetaPixel.tsx"), "utf8");
  assert.ok(mp.includes("626382299024649"));
});

test("hero-clinic.webp preloaded in layout head and og:image intact", () => {
  const layout = fs.readFileSync(path.join(root, "app/layout.tsx"), "utf8");
  assert.ok(layout.includes('rel="preload" as="image" href="/images/hero-clinic.webp"'));
  assert.ok(layout.includes('url: "/images/hero-clinic.webp"'));
});
