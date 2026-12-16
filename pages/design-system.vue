<template>
  <main class="container pb-24 pt-32">
    <div class="mx-auto max-w-[1120px]">
      <header class="mb-16 max-w-[680px]">
        <p class="font-secondary text-brand-green">Development style guide</p>
        <h1 class="mt-2 text-[3rem] leading-[1.05] text-brand-ink">Village of the Monks design system</h1>
        <p class="mt-5 text-[1.05rem] leading-[1.55] text-text-body">Shared colours, typography and components for the website.</p>
      </header>

      <section class="border-t border-border-subtle py-12">
        <h2 class="mb-6 font-secondary text-[2rem] text-brand-ink">Colour palette</h2>
        <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div v-for="colour in colours" :key="colour.name">
            <div class="h-20 rounded-[4px] border border-border-subtle" :style="{ backgroundColor: colour.value }"></div>
            <p class="mt-2 text-sm font-semibold text-brand-ink">{{ colour.name }}</p>
            <p class="text-xs text-text-muted">{{ colour.value }}</p>
          </div>
        </div>
      </section>

      <section class="border-t border-border-subtle py-12">
        <h2 class="mb-6 font-secondary text-[2rem] text-brand-ink">Typography</h2>
        <p class="artistic-title">Rukola page heading</p>
        <p class="mt-6 font-secondary text-[2rem] text-brand-ink">Festivo section heading</p>
        <p class="mt-4 max-w-[680px] text-[1.05rem] leading-[1.55] text-text-body">Proxima Nova body copy. The local guide uses comfortable reading widths and a clear, editorial hierarchy.</p>
      </section>

      <section class="border-t border-border-subtle py-12">
        <h2 class="mb-6 font-secondary text-[2rem] text-brand-ink">Buttons</h2>
        <div class="flex flex-wrap gap-4">
          <button type="button" class="min-h-11 rounded-[4px] bg-brand-yellow px-5 text-sm uppercase text-brand-yellow-ink shadow-sm hover:bg-brand-yellow-hover">Primary action</button>
          <button type="button" class="min-h-11 rounded-[4px] border border-brand-ink px-5 text-sm uppercase text-brand-ink hover:bg-surface-muted">Secondary action</button>
          <a href="/visit" class="inline-flex min-h-11 items-center text-sm text-brand-ink underline decoration-brand-leaf underline-offset-4 hover:text-brand-green">Text action</a>
        </div>
      </section>

      <section class="border-t border-border-subtle py-12">
        <h2 class="mb-6 font-secondary text-[2rem] text-brand-ink">Directory item</h2>
        <directory-grid
          :entries="[{
            name: 'Example guesthouse',
            category: 'guesthouse',
            categoryLabel: 'Guesthouse',
            detail: 'A short, factual description of a local place.',
            contactLinks: [{ label: 'Email', url: 'mailto:hello@example.com' }]
          }]"
        />
      </section>

      <section class="border-t border-border-subtle py-12">
        <h2 class="mb-6 font-secondary text-[2rem] text-brand-ink">Form elements</h2>
        <label class="block max-w-[32rem]">
          <span class="mb-2 block text-sm font-semibold text-brand-ink">Name</span>
          <input type="text" class="h-11 w-full rounded-[4px] border border-border-subtle bg-surface-white px-3 text-brand-ink outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/25" />
        </label>
      </section>
    </div>
  </main>
</template>

<script setup>
useHead({
  title: 'Design system | Village of the Monks',
  meta: [{ name: 'robots', content: 'noindex, nofollow' }],
});

const colours = [
  { name: 'brand-ink', value: 'var(--color-brand-ink)' },
  { name: 'brand-green', value: 'var(--color-brand-green)' },
  { name: 'brand-leaf', value: 'var(--color-brand-leaf)' },
  { name: 'brand-yellow', value: 'var(--color-brand-yellow)' },
  { name: 'text-body', value: 'var(--color-text-body)' },
  { name: 'surface-paper', value: 'var(--color-surface-paper)' },
  { name: 'surface-muted', value: 'var(--color-surface-muted)' },
  { name: 'border-subtle', value: 'var(--color-border-subtle)' },
];
</script>
