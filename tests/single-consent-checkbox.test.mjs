import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

const EXPECTED_COPY =
  "I consent to receive non-marketing text messages from Back and Body Chiropractic Center regarding service updates and appointment reminders. Message frequency may vary. Message & data rates may apply. Text HELP for assistance, reply STOP to opt out.";

test("BookingForm has exactly one optional, initially unchecked non-marketing SMS consent checkbox and Privacy Policy link", () => {
  const src = fs.readFileSync(path.join(root, "components/BookingForm.tsx"), "utf8");
  const checkboxMatches = src.match(/type=["']checkbox["']/g) ?? [];
  assert.equal(checkboxMatches.length, 1, `Expected 1 checkbox in BookingForm.tsx, found ${checkboxMatches.length}`);
  assert.match(src, /name=["']sms_consent["']/);
  assert.match(src, /data-consent=["']true["']/);
  assert.match(src, /useState\(\s*false\s*\)/);
  const tag = src.match(/<input\b[^>]*type=["']checkbox["'][^>]*>/s)?.[0] ?? "";
  assert.ok(tag, "Checkbox input missing in BookingForm.tsx");
  assert.ok(!/\brequired\b/.test(tag), "Checkbox must not be required");
  assert.ok(!/\bdefaultChecked\b/.test(tag), "Checkbox must not have defaultChecked");
  assert.ok(src.includes(EXPECTED_COPY), "BookingForm.tsx missing exact Back and Body Chiropractic Center SMS consent copy");
  assert.match(src, /sms_consent\s*:\s*Boolean\(/, "BookingForm.tsx must forward sms_consent: Boolean(...)");
  assert.match(src, /\/privacy-policy/, "BookingForm.tsx should link to existing /privacy-policy route");
});

test("/api/lead forwards sms_consent to CRM webhook payload", () => {
  const src = fs.readFileSync(path.join(root, "app/api/lead/route.ts"), "utf8");
  assert.match(src, /sms_consent/, "app/api/lead/route.ts must forward sms_consent");
});

test("No other owned native <form> in app/ or components/ is missing consent handling", () => {
  const formFiles = [];
  for (const dir of ["app", "components"]) {
    const walk = (p) => {
      for (const entry of fs.readdirSync(p, { withFileTypes: true })) {
        const full = path.join(p, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(tsx?|jsx?)$/.test(entry.name)) {
          if (/<form\b/i.test(fs.readFileSync(full, "utf8"))) {
            formFiles.push(path.relative(root, full));
          }
        }
      }
    };
    walk(path.join(root, dir));
  }
  assert.deepEqual(formFiles.sort(), ["components/BookingForm.tsx"]);
});
