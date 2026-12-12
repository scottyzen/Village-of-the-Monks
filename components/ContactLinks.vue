<template>
  <div class="contact-links">
    <a
      v-for="link in links"
      :key="link.url"
      :href="link.url"
      :aria-label="iconFor(link.url) ? link.label : null"
      :class="{ 'contact-link--icon': iconFor(link.url) }"
      class="contact-link"
    >
      <svg v-if="iconFor(link.url) === 'facebook'" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M14 21v-8h3l.5-3H14V8c0-1 .4-1.5 1.6-1.5H18V3.4c-.5-.1-1.5-.2-2.6-.2-2.7 0-4.4 1.6-4.4 4.5V10H8v3h3v8z" fill="currentColor" />
      </svg>
      <svg v-else-if="iconFor(link.url) === 'instagram'" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
      <svg v-else-if="iconFor(link.url) === 'email'" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
      <span v-if="!iconFor(link.url)">{{ link.label }}</span>
    </a>
  </div>
</template>

<script>
export default {
  props: {
    links: { type: Array, required: true },
  },
  methods: {
    iconFor(url) {
      if (/^mailto:/i.test(url)) return 'email';
      if (/^https?:\/\/(?:www\.|m\.)?facebook\.com(?:[/:?#]|$)/i.test(url)) return 'facebook';
      if (/^https?:\/\/(?:www\.)?instagram\.com(?:[/:?#]|$)/i.test(url)) return 'instagram';
      return null;
    },
  },
};
</script>

<style scoped>
.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.9rem;
}
.contact-link {
  align-items: center;
  color: #354c5f;
  display: inline-flex;
  font-size: 0.85rem;
  font-weight: 400;
  gap: 0.35rem;
  line-height: 1.5;
  text-decoration: underline;
  text-decoration-color: rgba(125, 176, 112, 0.8);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.2em;
}
.contact-link svg {
  flex: none;
  height: 1.3rem;
  width: 1.3rem;
}
.contact-link--icon {
  height: 2.5rem;
  justify-content: center;
  text-decoration: none;
  width: 2.5rem;
}
.contact-link:hover,
.contact-link:focus-visible {
  color: #285d29;
}
</style>
