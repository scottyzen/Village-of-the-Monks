const assert = require("assert");
const fs = require("fs");
const path = require("path");

const pages = [
  ["", "main-header-large.jpg"],
  ["duiskeabbey", "duiske-abbey-header-large.jpg"],
  ["brandonhill", "brandon-header-large.jpg"],
  ["riverbarrow", "river-barrow-header-large.jpg"],
  ["tinnahinchcastle", "tinnahinch-castle-header-large.jpg"],
  ["thedesertedvillage", "tinnahinch-castle-header-large.jpg"],
  ["ioncewaslostnowimfound", "river-barrow-header-large.jpg"],
  ["product", "brandon-header-large.jpg"],
];
const sitemap = fs.readFileSync("dist/sitemap.xml", "utf8");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
assert.ok(urls.length);
assert.ok(urls.every((url) => url.endsWith("/")));
assert.ok(!urls.some((url) => url.includes("index_backup")));

for (const url of urls) {
  const route = new URL(url).pathname.replace(/^\/|\/$/g, "");
  if (!pages.some(([page]) => page === route)) pages.push([route, null]);
}

function attributes(tag) {
  const result = {};
  const pattern = /([\w:-]+)="([^"]*)"/g;
  let match;
  while ((match = pattern.exec(tag))) result[match[1]] = match[2];
  return result;
}

for (const [route, image] of pages) {
  const html = fs.readFileSync(path.join("dist", route, "index.html"), "utf8");
  const head = html.split("</head>")[0];
  const title = head.match(/<title>(.*?)<\/title>/)[1];
  const tags = (head.match(/<meta\b[^>]*>/g) || []).map(attributes);
  const getMeta = (name) => {
    const matches = tags.filter((tag) => tag.property === name || tag.name === name);
    assert.strictEqual(matches.length, 1, `${route}: expected one ${name}`);
    assert.ok(matches[0].content, `${route}: empty ${name}`);
    return matches[0].content;
  };
  const canonical = `https://villageofthemonks.com/${route ? `${route}/` : ""}`;
  const links = (head.match(/<link\b[^>]*>/g) || []).map(attributes);
  assert.deepStrictEqual(links.filter((tag) => tag.rel === "canonical").map((tag) => tag.href), [canonical]);
  assert.strictEqual(getMeta("og:url"), canonical);
  assert.strictEqual(getMeta("og:title"), title);
  assert.strictEqual(getMeta("twitter:title"), title);
  assert.strictEqual(getMeta("og:description"), getMeta("description"));
  assert.strictEqual(getMeta("twitter:description"), getMeta("description"));
  assert.strictEqual(getMeta("twitter:card"), "summary_large_image");
  assert.strictEqual(getMeta("og:type"), "website");
  getMeta("og:site_name");
  if (image) assert.ok(getMeta("og:image").endsWith(image), `${route}: wrong image`);
  assert.strictEqual(getMeta("twitter:image"), getMeta("og:image"));
  const images = (html.match(/<img\b[^>]*>/g) || []).map(attributes);
  assert.ok(images.some((tag) => tag.class === "masthead-image" &&
    new URL(tag.src, canonical).href === getMeta("og:image")), `${route}: masthead image does not match og:image`);
}

const backup = fs.readFileSync("dist/index_backup/index.html", "utf8");
assert.ok(/<meta\b[^>]*name="robots"[^>]*content="noindex"/.test(backup));

console.log("Generated SEO metadata and sitemap checks passed.");
