export function pageSeo(head, image) {
  const description = head.meta.find((tag) => tag.hid === "description");
  return {
    ...head,
    meta: [
      ...head.meta,
      { hid: "og:title", property: "og:title", content: head.title },
      { hid: "og:description", property: "og:description", content: description.content },
      { hid: "og:image", property: "og:image", content: image },
      { hid: "twitter:title", name: "twitter:title", content: head.title },
      { hid: "twitter:description", name: "twitter:description", content: description.content },
      { hid: "twitter:image", name: "twitter:image", content: image },
    ],
  };
}

export function canonicalUrl(path) {
  return `https://villageofthemonks.com${path.replace(/\/+$/, "")}/`;
}
