import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('GuideArticle removes unverified reviewedBy and Medically reviewed claims', () => {
  const txt = fs.readFileSync(path.join(ROOT, 'components/GuideArticle.tsx'), 'utf8');
  assert.equal(/reviewedBy|Medically reviewed/i.test(txt), false, 'GuideArticle must not emit unverified reviewedBy or Medically reviewed');
});

test('chiropractic-utica-mi title is <=60 chars and uses absolute title', () => {
  const txt = fs.readFileSync(path.join(ROOT, 'app/chiropractic-utica-mi/page.tsx'), 'utf8');
  const m = txt.match(/title:\s*\{\s*absolute:\s*['"]([^'"]+)['"]\s*\}/);
  assert.ok(m, 'Missing absolute title in app/chiropractic-utica-mi/page.tsx');
  assert.ok(m[1].length >= 30 && m[1].length <= 60, `Utica title length ${m[1].length} out of bounds`);
});

test('8 non-frozen target pages have 125-155c meta descriptions', () => {
  const pages = [
    'app/about/page.tsx',
    'app/leave-a-review/page.tsx',
    'app/chiropractic-care-shelby-township-mi/page.tsx',
    'app/scoliosis-treatment-shelby-township-mi/page.tsx',
    'app/arm-leg-pain-shelby-township-mi/page.tsx',
    'app/softwave-therapy-clinton-township-mi/page.tsx',
    'app/softwave-therapy-sterling-heights-mi/page.tsx',
    'app/chiropractor-rochester-hills-mi/page.tsx',
  ];
  for (const rel of pages) {
    const txt = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const head = txt.slice(0, 2200);
    const m = head.match(/(?:const\s+DESCRIPTION\s*=\s*|description:\s*\n?\s*)(?:"([^"]{80,200})"|'([^']{80,200})')/);
    assert.ok(m, `Missing description in ${rel}`);
    const desc = m[1] || m[2];
    assert.ok(desc.length >= 125 && desc.length <= 155, `${rel} description length ${desc.length} outside 125-155: ${desc}`);
  }
});

test('4 non-frozen pages include BreadcrumbSchema', () => {
  for (const rel of ['app/about/page.tsx', 'app/new-patients/page.tsx', 'app/testimonials/page.tsx', 'app/new-patient-paperwork/page.tsx']) {
    const txt = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.ok(txt.includes('<BreadcrumbSchema'), `${rel} missing BreadcrumbSchema`);
  }
});

test('2 non-frozen guides pass faq prop to GuideArticle', () => {
  for (const rel of ['app/guides/massage-types-shelby-township-mi/page.tsx', 'app/guides/choosing-a-chiropractor-shelby-township-mi/page.tsx']) {
    const txt = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.ok(txt.includes('faq={['), `${rel} missing faq prop`);
  }
});
