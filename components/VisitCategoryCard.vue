<template>
  <section :id="section.id" class="visit-category" :aria-labelledby="section.id + '-title'">
    <component :is="isFirst ? 'h1' : 'h2'" :id="section.id + '-title'" class="title">
      <small>{{ isFirst ? 'Visit Graig' : section.kicker }}</small>
      {{ section.title }}
    </component>
    <p class="visit-page-summary visit-category-summary">{{ section.summary }}</p>
    <directory-grid :entries="section.entries.slice(0, 3)" :compact="true" :heading-level="isFirst ? 2 : 3" />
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
