const assert = require("assert");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const resultsHtml = fs.readFileSync(path.join(root, "results.html"), "utf8");
const contactHtml = fs.readFileSync(path.join(root, "contact.html"), "utf8");
const chromeJs = fs.readFileSync(path.join(root, "js/chrome.js"), "utf8");
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
const bundle = [
  resultsHtml,
  contactHtml,
  chromeJs,
  fs.readFileSync(path.join(root, "index.html"), "utf8"),
  fs.readFileSync(path.join(root, "about.html"), "utf8"),
  fs.readFileSync(path.join(root, "privacy.html"), "utf8"),
  fs.readFileSync(path.join(root, "test.html"), "utf8"),
  fs.readFileSync(path.join(root, "js/results.js"), "utf8"),
  readme
].join("\n");

const debriefWhatsApp =
  "https://wa.me/60163684188?text=Hi%20Dr%20Elijah%2C%20I%20just%20completed%20my%20profile%20on%20types.drelijah.org%20and%20would%20like%20to%20book%20a%20Big%20Five%20Leadership%20Debrief%20(from%20RM1%2C200).";
const careerWhatsApp =
  "https://wa.me/60163684188?text=Hi%20Dr%20Elijah%2C%20I%20just%20completed%20my%20profile%20on%20types.drelijah.org%20and%20would%20like%20to%20book%20a%20Career%20Direction%20consultation.";

const readingAt = resultsHtml.indexOf("What does this reading suggest?");
const paidAt = resultsHtml.indexOf('id="paid-next"');
const bigFiveAt = resultsHtml.indexOf("The fuller picture is the Big Five");
assert.ok(readingAt !== -1);
assert.ok(paidAt > readingAt);
assert.ok(bigFiveAt > paidAt);

assert.ok(resultsHtml.includes("<h3>Big Five Leadership Debrief</h3>"));
assert.ok(resultsHtml.includes("A one-to-one debrief of your Big Five results from big5.drelijah.org, for leaders."));
assert.ok(resultsHtml.includes("Book a Big Five Leadership Debrief (from RM1,200)"));
assert.ok(resultsHtml.includes("Book Career Direction (Student RM650 · Adult RM1,800)"));
assert.ok(resultsHtml.includes('href="' + debriefWhatsApp + '"'));
assert.ok(resultsHtml.includes('href="' + careerWhatsApp + '"'));
assert.ok(resultsHtml.includes('href="https://drelijah.org/big-five-debrief?from=types-result"'));
assert.ok(!resultsHtml.includes("WPB5"));
assert.ok(!resultsHtml.includes("WorkPlace Big Five"));
assert.ok(!resultsHtml.includes("workplace-big-five"));
assert.ok(resultsHtml.includes('href="https://drelijah.org/career-direct?from=types-result"'));
assert.ok(resultsHtml.includes(">Full details</a>"));
assert.ok(resultsHtml.includes("Take the Big Five assessment"));
assert.ok(resultsHtml.includes(">Book a session</a>"));
assert.ok(!resultsHtml.includes("Book a scoping call"));

const paidButtons = [...resultsHtml.matchAll(/<a class="btn btn-navy" href="([^"]+)">Book /g)].map(
  (match) => match[1]
);
assert.strictEqual(paidButtons.length, 2);
paidButtons.forEach(function (href) {
  assert.ok(href.startsWith("https://wa.me/60163684188?text="));
});

assert.ok(contactHtml.includes("Earned Leadership™ 30-Day Executive Decision Sprint"));
assert.ok(contactHtml.includes("RM2,500"));
assert.ok(contactHtml.includes("Monthly 1:1 Coaching Retainer"));
assert.ok(contactHtml.includes("RM1,800/mo"));
assert.ok(contactHtml.includes("Big Five Leadership Debrief"));
assert.ok(contactHtml.includes("From RM1,200"));
assert.ok(contactHtml.includes("Working Adult Career Direction"));
assert.ok(contactHtml.includes("RM1,800"));
assert.ok(contactHtml.includes("Student / Young Adult Career Direction"));
assert.ok(contactHtml.includes("RM650"));
assert.ok(contactHtml.includes("<h1>Book a session</h1>"));
assert.ok(!contactHtml.includes("Book a scoping call"));

const contactPaid = [...contactHtml.matchAll(/<a class="btn btn-navy" href="([^"]+)">Book on WhatsApp<\/a>/g)].map(
  (match) => match[1]
);
assert.strictEqual(contactPaid.length, 5);
contactPaid.forEach(function (href) {
  assert.ok(href.startsWith("https://wa.me/60163684188?text="));
  assert.ok(decodeURIComponent(href.split("text=")[1]).startsWith("Hi Dr Elijah,"));
});

assert.ok(chromeJs.includes('href="contact.html">Book a session</a>'));
assert.ok(chromeJs.includes("an Executive Doctorate in Learning &amp; Development"));
assert.ok(chromeJs.includes("<h2>Dr Elijah Ting</h2>"));
assert.ok(chromeJs.includes("<em>Executive Doctorate in Learning &amp; Development</em>"));
assert.ok(chromeJs.includes("mailto:elijah@drelijah.org"));
assert.ok(resultsHtml.includes("Dr Elijah Ting (Executive Doctorate in Learning &amp; Development)"));
assert.ok(contactHtml.includes("Dr Elijah Ting (Executive Doctorate in Learning &amp; Development)"));
assert.ok(!/ED\s*[–-]\s*L&(amp;)?D/.test(bundle));
assert.ok(!/Executive Doctorate in L&(amp;)?D/.test(bundle));
assert.ok(!/professional doctorate/i.test(bundle));
assert.ok(!/scoping call/i.test(bundle));
assert.ok(!/RightPath/i.test(bundle));
assert.ok(!/\bPhD\b/.test(bundle));
assert.ok(!/\bINTI\b/.test(bundle));
assert.ok(!/Dr\.\s*Elijah/.test(bundle));
assert.ok(!/Elijah@drelijah\.org/.test(bundle));
assert.ok(!/Drelijah\.org/.test(bundle));
assert.ok(!/accredited/i.test(bundle));
assert.ok(!/recognised/i.test(bundle));
assert.ok(!/recognized/i.test(bundle));
assert.ok(!/PhD-equivalent/i.test(bundle));
assert.ok(!/candidacy/i.test(bundle));

console.log("All Phase 1 fixtures passed.");
