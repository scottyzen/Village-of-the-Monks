<template>
  <article class="min-w-0">
    <p v-if="entry.categoryLabel" class="mb-2 font-secondary text-[0.7rem] uppercase tracking-[0.12em] text-brand-green">
      {{ entry.categoryLabel }}
    </p>
    <h2 v-if="headingLevel === 2" class="font-secondary text-[1.35rem] leading-[1.18] text-brand-ink">
      <NuxtLink v-if="entry.url && entry.url.startsWith('/')" :to="entry.url">{{ entry.name }}</NuxtLink>
      <a v-else-if="entry.url" :href="entry.url" target="_blank" rel="noopener noreferrer">{{ entry.name }}</a>
      <span v-else>{{ entry.name }}</span>
    </h2>
    <h3 v-else class="font-secondary text-[1.35rem] leading-[1.18] text-brand-ink">
      <NuxtLink v-if="entry.url && entry.url.startsWith('/')" :to="entry.url">{{ entry.name }}</NuxtLink>
      <a v-else-if="entry.url" :href="entry.url" target="_blank" rel="noopener noreferrer">{{ entry.name }}</a>
      <span v-else>{{ entry.name }}</span>
    </h3>
    <p class="mt-2 text-[0.94rem] leading-[1.55] text-text-body">{{ entry.detail }}</p>
    <contact-links v-if="entry.contactLinks" :links="entry.contactLinks" />
  </article>
</template>

<script>
export default {
  props: {
    entry: { type: Object, required: true },
    headingLevel: { type: Number, default: 2 },
  },
};
</script>
