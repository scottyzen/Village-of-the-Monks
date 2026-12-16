export function pageSeo(head, image) {
  const description = head.meta.find((tag) => tag.key === "description" || tag.hid === "description");
  const meta = head.meta.map(({ hid, ...tag }) => ({
    ...tag,
    ...(hid ? { key: hid } : {}),
  }));

  return {
    ...head,
    meta: [
      ...meta,
      { key: "og:title", property: "og:title", content: head.title },
      { key: "og:description", property: "og:description", content: description.content },
      { key: "og:image", property: "og:image", content: image },
      { key: "twitter:title", name: "twitter:title", content: head.title },
      { key: "twitter:description", name: "twitter:description", content: description.content },
      { key: "twitter:image", name: "twitter:image", content: image },
    ],
  };
}

export function canonicalUrl(path) {
  return `https://villageofthemonks.com${path.replace(/\/+$/, "")}/`;
}
