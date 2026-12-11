<template>
  <section :id="section.id" class="visit-category" :aria-labelledby="section.id + '-title'">
    <h2 :id="section.id + '-title'" class="title">
      <small>{{ section.kicker }}</small>
      {{ section.title }}
    </h2>
    <p class="visit-category-summary">{{ section.summary }}</p>
    <ul class="visit-category-entries">
      <li v-for="entry in section.entries.slice(0, 3)" :key="entry.name">
        <a v-if="entry.url" :href="entry.url">{{ entry.name }}</a>
        <span v-else>{{ entry.name }}</span>
        <p>{{ entry.detail }}</p>
        <p v-if="entry.contactLinks" class="visit-category-contacts">
          <template v-for="(link, index) in entry.contactLinks">
            <span v-if="index" :key="link.url + '-separator'" aria-hidden="true"> · </span>
            <a :key="link.url" :href="link.url">{{ link.label }}</a>
          </template>
        </p>
      </li>
    </ul>
    <NuxtLink class="visit-category-link" :to="'/visit/' + section.id">
      {{ section.linkLabel }}
    </NuxtLink>
  </section>
</template>

<script>
export default {
  props: {
    section: { type: Object, required: true },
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

.visit-category-summary {
  color: #4b5563;
  line-height: 1.6;
  margin: 1rem auto 0;
  max-width: 38rem;
}

.visit-category-entries {
  display: grid;
  gap: 1rem;
  margin-top: 2rem;
  text-align: left;
}

.visit-category-entries li {
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(53, 76, 95, 0.16);
  border-top: 3px solid #7db070;
  box-shadow: 0 4px 12px rgba(53, 76, 95, 0.06);
  min-width: 0;
  padding: 1.5rem;
}

.visit-category-entries a,
.visit-category-entries span {
  color: #354c5f;
  font-weight: 600;
}

.visit-category-entries a {
  text-decoration: underline;
  text-decoration-color: rgba(125, 176, 112, 0.8);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.2em;
}

.visit-category-entries p {
  color: #4b5563;
  font-size: 0.9rem;
  line-height: 1.45;
  margin-top: 0.5rem;
}

.visit-category-entries .visit-category-contacts {
  font-size: 0.8rem;
  line-height: 1.8;
  margin-top: 0.8rem;
}

.visit-category-contacts a {
  font-weight: 400;
}

.visit-category-link {
  background: #facc15;
  color: #713f12;
  display: inline-block;
  font-family: "festivo";
  margin-top: 2rem;
  min-width: 14rem;
  padding: 0.75rem 1.5rem;
}

.visit-category-link:hover,
.visit-category-link:focus-visible {
  background: #eab308;
}

@media (min-width: 768px) {
  .visit-category-entries {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
