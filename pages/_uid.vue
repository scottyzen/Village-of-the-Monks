<template>
  <div>
    <app-masthead :featuredImage="post.featured_image.url" :imageAlt="post.featured_image.alt || ''"></app-masthead>
    <div class="container">
      <div class="mb-8">
        <h1 class="title">
          <small>{{ post.sub_title }}</small>
          {{ post.title[0].text }}
        </h1>
        <slices class="max-w-2xl mx-auto" :slices="post.body" />
      </div>
    </div>
  </div>
</template>

<script>
import { pageSeo } from "@/utils/seo";

export default {
  head() {
    return pageSeo({
      title: this.post.title[0].text + " | Village of the Monks",
      meta: [
        {
          hid: "description",
          name: "description",
          content: this.post.discription || this.post.title[0].text,
        },
        {
          hid: "keywords",
          name: "keywords",
          content: this.post.keywords,
        },
      ],
    }, this.post.featured_image.url);
  },
  async asyncData({ $prismic, params, error }) {
    try {
      const post = (await $prismic.api.getByUID("page", params.uid)).data;
      return { post };
    } catch  {
      error({ statusCode: 404, message: "Page not found" });
    }
  },
};
</script>
