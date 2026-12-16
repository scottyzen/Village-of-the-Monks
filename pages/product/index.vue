<template>
  <div>
    <app-masthead
      featuredImage="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304556/brandon-header-large.jpg"
      imageAlt="Brandon Hill near Graiguenamanagh in County Kilkenny"
    ></app-masthead>
    <div class="container">
      <div class="flex">
        <div class="w-full p-12">
          <!-- <article v-for="{ uid, data, id } in posts" :key="id">
            <NuxtLink
              class="text-xl text-gray-700 font-secondary hover:text-green-500"
              :to="`/product/${uid}`"
              >{{ data.title[0].text }}</NuxtLink
            >
          </article> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { pageSeo } from "@/utils/seo";

export default {
  setup() {
    useHead(pageSeo({
      title: "Blog",
      meta: [{
        key: "description",
        name: "description",
        content: "Website about Graignamanagh and the surrounding areas.",
      }],
    }, "https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304556/brandon-header-large.jpg"));
  },
};
</script>
