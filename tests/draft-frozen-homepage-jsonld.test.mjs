import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('lib/schema.ts unifies #organization + #physician @graph, removes Weight Loss Program, and reconciles verified socials', () => {
  const txt = fs.readFileSync(path.join(ROOT, 'lib/schema.ts'), 'utf8');
  assert.equal(txt.includes('Weight Loss Program'), false, 'Stale Weight Loss Program must be removed');
  assert.ok(txt.includes('"@graph"') || txt.includes("'@graph'"), 'localBusinessSchema must emit unified @graph');
  assert.ok(txt.includes('#physician'), 'localBusinessSchema must include #physician node');
  assert.ok(txt.includes('1548556160'), 'localBusinessSchema must include NPI 1548556160');
  assert.ok(txt.includes('https://www.facebook.com/backandbodychiropraticcenter'), 'canonical clinic FB missing');
  assert.ok(txt.includes('https://www.youtube.com/user/backandbodydoc/'), 'verified YouTube missing');
  assert.ok(txt.includes('https://x.com/BackandBodyCC'), 'verified X/Twitter missing');
  assert.equal(txt.includes('1060292020490173'), false, 'numeric FB login-wall duplicate must be removed');
});

test('app/layout.tsx removes CfEntityRollout and app/page.tsx removes duplicate localBusinessSchema call', () => {
  const lay = fs.readFileSync(path.join(ROOT, 'app/layout.tsx'), 'utf8');
  assert.equal(lay.includes('CfEntityRollout'), false, 'layout must not render colliding CfEntityRollout');
  assert.ok(lay.includes('localBusinessSchema()'), 'layout must render single unified localBusinessSchema');
  const pg = fs.readFileSync(path.join(ROOT, 'app/page.tsx'), 'utf8');
  assert.equal(pg.includes('localBusinessSchema('), false, 'page.tsx must not emit duplicate localBusinessSchema');
});

test('Footer stages canonical clinic FB, YouTube, and X links (Draft only)', () => {
  const ft = fs.readFileSync(path.join(ROOT, 'components/Footer.tsx'), 'utf8');
  assert.ok(ft.includes('https://www.facebook.com/backandbodychiropraticcenter'), 'Footer missing canonical FB');
  assert.ok(ft.includes('https://www.youtube.com/user/backandbodydoc/'), 'Footer missing YouTube');
  assert.ok(ft.includes('https://x.com/BackandBodyCC'), 'Footer missing X');
});

test('frozen sciatica clinton-twp meta 125-155c + frozen contact/schedule-appointment breadcrumbs', () => {
  const sc = fs.readFileSync(path.join(ROOT, 'app/sciatica-treatment-clinton-township-mi/page.tsx'), 'utf8');
  const m = sc.slice(0, 2200).match(/(?:const\s+DESCRIPTION\s*=\s*|description:\s*\n?\s*)(?:"([^"]{80,220})"|'([^']{80,220})')/);
  assert.ok(m, 'Missing sciatica clinton-twp description');
  const d = m[1] || m[2];
  assert.ok(d.length >= 125 && d.length <= 155, `sciatica desc len ${d.length}`);
  assert.ok(d.includes('$67'), 'Must preserve $67 offer wording verbatim');
  for (const rel of ['app/contact/page.tsx', 'app/schedule-appointment/page.tsx']) {
    const t = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.ok(t.includes('<BreadcrumbSchema'), `${rel} missing BreadcrumbSchema`);
  }
});
