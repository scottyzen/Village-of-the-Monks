<template>
  <div>
    <app-masthead :featuredImage="product.image" :imageAlt="product.title"></app-masthead>
    <div class="container">
      <div class="mb-8">
        <h1 class="title">{{ product.title }}</h1>
        <div class="flex my-8">
          <div class="w-full pr-12 md:w-7/12">
            <div class="flex">
              <h2 class="mr-4 text-2xl text-gray-700 font-secondary">
                {{ product.label }}
              </h2>
              <span class="text-2xl text-gray-700 text-green font-secondary"
                >€{{ product.price }}</span
              >
            </div>
            <p v-for="(paragraph, index) in product.description" :key="index" class="mb-2">{{ paragraph }}</p>
          </div>
          <div class="w-full text-right md:w-5/12">
            <img
              class="product-image inline border-8 border-white shadow"
              :src="product.image"
              :alt="product.title"
            />
          </div>
        </div>
      </div>
    </div>

    <div v-if="relatedProducts.length" class="mt-16">
      <h3 class="title">You Might Also Like</h3>
      <ul class="container grid grid-cols-3 gap-12">
        <li
          class="w-full bg-white border-8 border-white shadow"
          v-for="product in relatedProducts"
          :key="product.uid"
        >
          <NuxtLink :to="'/product/' + product.uid">
            <img class="product-image" :src="product.image" alt="" />
            <p class="mt-2 text-sm text-gray-800">
              {{ product.title }}
            </p>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import { pageSeo } from "@/utils/seo";
import products from "@/data/products";

export default {
  head() {
    return pageSeo({
      title: this.product.title + " | Village of the Monks",
      meta: [{
        hid: "description",
        name: "description",
        content: this.product.label,
      }],
    }, "https://villageofthemonks.com" + this.product.image);
  },
  asyncData({ params, error }) {
    const product = products.find((item) => item.uid === params.uid);
    if (!product) {
      error({ statusCode: 404, message: "Product not found" });
      return;
    }
    return {
      product,
      relatedProducts: products.filter((item) => product.related.includes(item.uid)),
    };
  },
};
</script>

<style scoped>
.product-image {
  width: 400px;
  height: 400px;
  max-width: 100%;
  object-fit: cover;
}
</style>
