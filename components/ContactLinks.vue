<template>
  <div class="contact-links">
    <a
      v-for="link in links"
      :key="link.url"
      :href="link.url"
      :target="isWebLink(link.url) ? '_blank' : null"
      :rel="isWebLink(link.url) ? 'noopener noreferrer' : null"
      :aria-label="iconFor(link.url) ? link.label : null"
      :class="{ 'contact-link--icon': iconFor(link.url) }"
      class="contact-link"
    >
      <svg v-if="iconFor(link.url) === 'airbnb'" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 3.5c-1.6 0-2.8 1.3-3.8 3.3L4.1 15c-1 2 .4 4.3 2.7 4.3 1.1 0 2.1-.5 2.8-1.4l2.4-3 2.4 3c.7.9 1.7 1.4 2.8 1.4 2.3 0 3.7-2.3 2.7-4.3l-4.1-8.2c-1-2-2.2-3.3-3.8-3.3Z" />
        <circle cx="12" cy="12.3" r="2.2" />
      </svg>
      <svg v-else-if="iconFor(link.url) === 'facebook'" viewBox="6 2 12 20" aria-hidden="true" focusable="false">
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
      <span v-else class="contact-tooltip" aria-hidden="true">{{ link.label }}</span>
    </a>
  </div>
</template>

<script>
export default {
  props: {
    links: { type: Array, required: true },
  },
  methods: {
    isWebLink(url) {
      return /^(https?:)?\/\//i.test(url);
    },
    iconFor(url) {
      if (/^mailto:/i.test(url)) return 'email';
      if (/^https?:\/\/(?:www\.)?airbnb\.(?:ie|com)(?:[/:?#]|$)/i.test(url)) return 'airbnb';
      if (/^https?:\/\/(?:www\.|m\.)?facebook\.com(?:[/:?#]|$)/i.test(url)) return 'facebook';
      if (/^https?:\/\/(?:www\.)?instagram\.com(?:[/:?#]|$)/i.test(url)) return 'instagram';
      return null;
    },
  },
};
</script>

<style scoped>
.contact-links {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 0.65rem;
}
.contact-link {
  align-items: center;
  color: var(--color-brand-ink);
  display: inline-flex;
  font-size: 0.85rem;
  font-weight: 400;
  gap: 0.35rem;
  line-height: 1.5;
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, var(--color-brand-leaf) 80%, transparent);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.2em;
}
.contact-link svg {
  flex: none;
  height: 1.25rem;
  width: 1.25rem;
}
.contact-link--icon {
  position: relative;
  text-decoration: none;
}

.contact-tooltip {
  background: var(--color-brand-ink-active);
  border-radius: 0.4rem;
  bottom: calc(100% + 0.65rem);
  color: var(--color-surface-white);
  font-family: sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  left: 50%;
  line-height: 1;
  opacity: 0;
  padding: 0.5rem 0.65rem;
  pointer-events: none;
  position: absolute;
  transform: translate(-50%, 0.2rem);
  transition: opacity 140ms ease, transform 140ms ease;
  visibility: hidden;
  white-space: nowrap;
  z-index: 2;
}

.contact-tooltip::after {
  border-left: 0.35rem solid transparent;
  border-right: 0.35rem solid transparent;
  border-top: 0.4rem solid var(--color-brand-ink-active);
  content: '';
  left: 50%;
  position: absolute;
  top: 100%;
  transform: translateX(-50%);
}

.contact-link--icon:hover .contact-tooltip,
.contact-link--icon:focus-visible .contact-tooltip {
  opacity: 1;
  transform: translate(-50%, 0);
  visibility: visible;
}
.contact-link:hover,
.contact-link:focus-visible {
  color: var(--color-brand-green-active);
}
</style>
