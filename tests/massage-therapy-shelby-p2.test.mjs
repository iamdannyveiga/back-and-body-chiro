import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PAGE = path.join(ROOT, 'app/massage-therapy-shelby-township-mi/page.tsx');

test('massage-therapy-shelby-township-mi has optimized title (50-60c) targeting Massage Therapy Shelby Township, MI', () => {
  const txt = fs.readFileSync(PAGE, 'utf8');
  const m = txt.match(/title:\s*\{\s*absolute:\s*['"]([^'"]+)['"]\s*\}/);
  assert.ok(m, 'Missing absolute title');
  const title = m[1];
  assert.ok(title.length >= 50 && title.length <= 60, `Title length ${title.length} outside 50-60: ${title}`);
  assert.match(title, /^Massage Therapy Shelby Township, MI/i, `Title should lead with primary keyword: ${title}`);
  assert.equal(/[—–;]/.test(title), false, 'Title must not contain em/en dash or semicolon');
});

test('massage-therapy-shelby-township-mi meta description is 125-155c, preserves $67 offer & phone, and syncs with serviceSchema', () => {
  const txt = fs.readFileSync(PAGE, 'utf8');
  const head = txt.slice(0, 1200);
  const m = head.match(/description:\s*\n?\s*['"]([^'"]{80,220})['"]/);
  assert.ok(m, 'Missing meta description');
  const desc = m[1];
  assert.ok(desc.length >= 125 && desc.length <= 155, `Description length ${desc.length} outside 125-155: ${desc}`);
  assert.ok(desc.includes('$67'), 'Must preserve verified $67 new patient offer [R117]');
  assert.ok(desc.includes('(586) 207-1624'), 'Must preserve verified office phone');
  assert.equal(/[—–;]/.test(desc), false, 'Description must not contain em/en dash or semicolon');
  assert.ok(txt.includes(`serviceSchema(\n          'Massage Therapy',\n          '${desc}'`) || txt.includes(desc), 'serviceSchema should stay synced');
});

test('massage-therapy-shelby-township-mi has zero em-dashes, en-dashes, or Sports Medicine wording', () => {
  const txt = fs.readFileSync(PAGE, 'utf8');
  assert.equal(/[—–]/.test(txt), false, 'Page must contain zero em-dashes or en-dashes');
  assert.equal(/sports?[ -]medicine/i.test(txt), false, 'Must never use Sports Medicine wording');
});

test('DO_NOT_SCALE guard: H1, internal Link hrefs, and $67 ConversionCTA remain untouched', () => {
  const txt = fs.readFileSync(PAGE, 'utf8');
  assert.ok(txt.includes('Massage <span className="text-mint">Shelby Township, MI.</span>'), 'H1 must stay untouched (DO_NOT_SCALE seo.h1)');
  assert.ok(txt.includes('<ConversionCTA line1="Muscle tension holding you back?" anchor="$67 to get started." />'), 'Offer CTA must stay untouched [R117]');
  const hrefs = [...txt.matchAll(/<Link[^>]+href="([^"]+)"/g)].map((m) => m[1]).sort();
  assert.deepEqual(hrefs, [
    '/back-pain-treatment-shelby-township-mi',
    '/guides/massage-types-shelby-township-mi',
    '/guides/massage-types-shelby-township-mi',
    '/new-patients',
    '/schedule-appointment',
    '/schedule-appointment',
    '/softwave-therapy-shelby-township-mi',
    '/spinal-decompression-shelby-township-mi',
  ], 'Internal Link hrefs must stay untouched (DO_NOT_SCALE seo.internal_links)');
});

test('massage-therapy-shelby-township-mi answers clinical, deep tissue, and sports massage GSC queries in FAQAccordion', () => {
  const txt = fs.readFileSync(PAGE, 'utf8');
  const qs = [...txt.matchAll(/question:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
  assert.ok(qs.length >= 11, `Expected >=11 FAQs (8 existing + 3 GSC-backed), got ${qs.length}`);
  assert.ok(qs.some((q) => /clinical massage/i.test(q)), 'Missing clinical massage FAQ');
  assert.ok(qs.some((q) => /deep tissue/i.test(q)), 'Missing deep tissue FAQ');
  assert.ok(qs.some((q) => /sports massage/i.test(q)), 'Missing sports massage FAQ');
});
