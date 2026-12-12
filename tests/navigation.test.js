const assert = require("assert");
const fs = require("fs");
const path = require("path");

const readPage = (route) => fs.readFileSync(path.join("dist", route, "index.html"), "utf8");
const home = readPage("");
const links = [
  ["/explore", "Places to See"],
  ["/visit/do", "Activities"],
  ["/visit", "Plan Your Visit"],
  ["/stories", "Stories & Poems"],
  ["/ask-graig", "Ask Graig"],
];
for (const [url, title] of links) {
  assert.ok(home.includes(`href="${url}"`), `Missing navigation link: ${url}`);
  assert.ok(home.includes(title), `Missing navigation label: ${title}`);
}
assert.match(home, /<a href="\/visit\/do"[^>]*>\s*Activities\s*<\/a>/, "Activities should link to the top of its directory");

const stories = readPage("stories");
assert.ok(stories.includes('href="/thedesertedvillage"'));
assert.ok(stories.includes('href="/ioncewaslostnowimfound"'));
assert.ok(readPage("explore").includes('href="/pegwashingtonslane"'));

const visit = readPage("visit");
for (const [id, title] of [
  ["stay", "Where to stay"],
  ["eat", "Where to eat"],
  ["drink", "Where to drink"],
  ["do", "What to do"],
  ["nearby", "Nearby"],
]) {
  const section = visit.match(new RegExp(`<section id="${id}"[\\s\\S]*?</section>`));
  assert.ok(section, `Missing ${id} preview`);
  assert.strictEqual((section[0].match(/<li\b/g) || []).length, 3, `${id} preview should contain three cards`);
  assert.ok(section[0].includes(`href="/visit/${id}"`));
  const directory = readPage(`visit/${id}`);
  assert.ok(directory.includes("Back to Visit Graig"));
  assert.ok(directory.includes(title));
  assert.ok(directory.includes('class="visit-directory-list"'));
}

const stayPreview = visit.match(/<section id="stay"[\s\S]*?<\/section>/)[0];
const pageHeading = stayPreview.match(/<h1\b[\s\S]*?<\/h1>/);
assert.ok(pageHeading && pageHeading[0].includes("Visit Graig") && pageHeading[0].includes("Where to stay"));
assert.strictEqual((visit.match(/<h1\b/g) || []).length, 1, "Visit overview should have one page heading");
assert.strictEqual((stayPreview.split("<ul")[0].match(/<p\b/g) || []).length, 1, "The first section should have one introduction");
const stayDirectory = readPage("visit/stay");
for (const page of [stayPreview, stayDirectory]) {
  const entries = page.match(/<li\b[\s\S]*?<\/li>/g);
  for (const [index, name, url] of [
    [0, "Knockbodly Heights", "https://www.airbnb.ie/rooms/38808033"],
    [1, "The Stables", "https://www.airbnb.ie/rooms/1655824233565640999"],
  ]) {
    assert.ok(entries[index].includes(`href="${url}"`), `Missing or misplaced accommodation: ${name}`);
    assert.ok(entries[index].includes(name), `Missing accommodation name: ${name}`);
  }
}
const weavers = stayDirectory.match(/<li\b[\s\S]*?<\/li>/g).find((entry) => entry.includes("The Weavers Cottage"));
assert.ok(weavers && weavers.includes('href="https://www.airbnb.ie/rooms/16075510"'));

function assertContactIcon(page, url, label) {
  const anchor = page.split(`<a href="${url}"`)[1]?.split("</a>")[0];
  assert.ok(anchor, `Missing contact link: ${url}`);
  assert.match(anchor, /<svg\b[^>]*aria-hidden="true"/, `Missing decorative icon: ${url}`);
  assert.ok(anchor.includes(`aria-label="${label}"`), `Missing accessible contact label: ${label}`);
  assert.ok(!anchor.includes("<span"), `Unexpected visible contact label: ${label}`);
}

for (const page of [visit, readPage("visit/stay")]) {
  assertContactIcon(page, "https://www.facebook.com/profile.php?id=61578089245553", "Facebook");
  assertContactIcon(page, "https://www.instagram.com/poachers_rest_graiguenamangh/", "Instagram");
  assertContactIcon(page, "mailto:restingpoacher@gmail.com", "Email");
}
assertContactIcon(readPage("visit/do"), "https://www.facebook.com/kilkennylibrary/", "Kilkenny Libraries on Facebook");
assertContactIcon(readPage("visit/do"), "https://www.instagram.com/kilkennylibrary/", "Kilkenny Libraries on Instagram");

const lane = readPage("pegwashingtonslane");
assert.ok(lane.includes("Peg Washington"));
assert.ok(lane.includes("David Burtchaell"));
for (const image of ["header.jpg", "story-plaque-thumb.jpg", "stream-thumb.jpg", "entrance-plaque-thumb.jpg"]) {
  assert.ok(lane.includes(`/images/peg-washingtons-lane/${image}`));
  assert.ok(fs.existsSync(path.join("dist/images/peg-washingtons-lane", image)));
}

for (const [uid, title] of [
  ["tinnahinch-castle-from-above", "Tinnahinch Castle from Above"],
  ["graignamanagh-bridge-at-night", "Graignamanagh Bridge at Night"],
]) {
  const product = readPage(`product/${uid}`);
  assert.ok(product.includes(title));
  assert.ok(!product.includes("prismic.io"));
}
assert.ok(!lane.includes("prismic.io"));
const sitemap = fs.readFileSync("dist/sitemap.xml", "utf8");
assert.ok(sitemap.includes("/pegwashingtonslane/"));
assert.ok(!sitemap.includes("/product/tinnahinch-castle-from-above/"));
assert.ok(!sitemap.includes("/product/graignamanagh-bridge-at-night/"));
console.log("Navigation and local content checks passed.");
