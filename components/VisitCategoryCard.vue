<template>
  <section :id="section.id" class="visit-category" :aria-labelledby="section.id + '-title'">
    <component :is="isFirst ? 'h1' : 'h2'" :id="section.id + '-title'" class="title">
      <small>{{ isFirst ? 'Visit Graig' : section.kicker }}</small>
      {{ section.title }}
    </component>
    <p class="visit-category-summary">{{ section.summary }}</p>
    <ul class="visit-category-entries">
      <li v-for="entry in section.entries.slice(0, 3)" :key="entry.name">
        <component :is="isFirst ? 'h2' : 'h3'" class="visit-entry-title text-lg text-green-500 font-secondary">
          <a v-if="entry.url" class="underline" :href="entry.url">{{ entry.name }}</a>
          <span v-else>{{ entry.name }}</span>
        </component>
        <p>{{ entry.detail }}</p>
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
  border-top: 1px solid rgba(107, 114, 128, 0.25);
  padding: 3rem 0;
  scroll-margin-top: 2rem;
  text-align: center;
}

.visit-category:first-child {
  border-top: 0;
  padding-top: 0;
}

.visit-category-summary {
  color: #4b5563;
  line-height: 1.6;
  margin: 1rem auto 0;
  max-width: 38rem;
  text-wrap: balance;
}

.visit-category-entries {
  display: grid;
  gap: 2rem 2.5rem;
  margin-top: 2.5rem;
  text-align: left;
}

.visit-category-entries li {
  min-width: 0;
}

.visit-entry-title {
  line-height: 1.25;
  text-wrap: balance;
}

.visit-entry-title a {
  text-underline-offset: 0.2em;
}

.visit-category-entries p {
  color: #4b5563;
  line-height: 1.65;
  margin-top: 0.5rem;
  text-wrap: pretty;
}

.visit-category-link {
  margin-top: 2rem;
}

@media (min-width: 768px) {
  .visit-category-entries {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
