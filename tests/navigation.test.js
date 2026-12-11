const assert = require("assert");
const fs = require("fs");
const path = require("path");

const readPage = (route) => fs.readFileSync(path.join("dist", route, "index.html"), "utf8");
const home = readPage("");
const links = [
  ["/explore", "Places to See"],
  ["/visit#do", "Things to Do"],
  ["/visit", "Plan Your Visit"],
  ["/stories", "Stories & Poems"],
  ["/ask-graig", "Ask Graig"],
];
for (const [url, title] of links) {
  assert.ok(home.includes(`href="${url}"`), `Missing navigation link: ${url}`);
  assert.ok(home.includes(title), `Missing navigation label: ${title}`);
}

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
