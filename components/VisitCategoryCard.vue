<template>
  <section :id="section.id" class="visit-category" :aria-labelledby="section.id + '-title'">
    <component :is="isFirst ? 'h1' : 'h2'" :id="section.id + '-title'" class="title">
      <small>{{ isFirst ? 'Visit Graig' : section.kicker }}</small>
      {{ section.title }}
    </component>
    <p class="visit-page-summary visit-category-summary">{{ section.summary }}</p>
    <ul class="visit-listings visit-category-entries">
      <li v-for="entry in section.entries.slice(0, 3)" :key="entry.name" class="visit-listing">
        <component :is="isFirst ? 'h2' : 'h3'" class="visit-listing-title">
          <NuxtLink v-if="entry.url && entry.url.charAt(0) === '/'" class="underline" :to="entry.url">{{ entry.name }}</NuxtLink>
          <a v-else-if="entry.url" class="underline" :href="entry.url" target="_blank" rel="noopener noreferrer">{{ entry.name }}</a>
          <span v-else>{{ entry.name }}</span>
        </component>
        <p class="visit-listing-detail">{{ entry.detail }}</p>
        <contact-links v-if="entry.contactLinks" :links="entry.contactLinks" />
      </li>
    </ul>
    <NuxtLink class="button visit-category-link" :to="'/visit/' + section.id">
      {{ section.linkLabel }}
    </NuxtLink>
  </section>
</template>

<script>
export default {
  props: {
    section: { type: Object, required: true },
    isFirst: { type: Boolean, default: false },
  },
};
</script>

<style scoped>
.visit-category {
  padding: 4.5rem 0;
  scroll-margin-top: 2rem;
  text-align: center;
}

.visit-category + .visit-category {
  margin-top: 2rem;
}

.visit-category:first-child {
  padding-top: 0;
}

.visit-category-summary {
  margin: 1rem auto 0;
}

.visit-category-entries {
  margin-top: 2.25rem;
}

.visit-category-link {
  margin-top: 2.75rem;
}

</style>
