<template>
  <ul :class="compact ? 'md:grid-cols-3' : 'md:grid-cols-2'" class="grid grid-cols-1 gap-x-12 gap-y-10 border-t border-border-subtle pt-10 text-left">
    <li v-for="entry in entries" :key="entry.name" class="border-b border-border-subtle pb-10">
      <directory-item :entry="entry" :heading-level="headingLevel" />
    </li>
  </ul>
</template>

<script>
export default {
  props: {
    entries: { type: Array, required: true },
    compact: { type: Boolean, default: false },
    headingLevel: { type: Number, default: 2 },
  },
};
</script>
