<template>
  <div>
    <app-masthead
      featuredImage="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-large.jpg"
      imageAlt="Graiguenamanagh beside the River Barrow"
    />
    <main class="container pb-16">
      <div class="mx-auto max-w-[1120px]">
        <header class="mx-auto mb-10 mt-6 max-w-[680px] text-center">
          <p class="mb-2 font-secondary text-[0.9rem] text-brand-green">Visit Graig</p>
          <h1 class="artistic-title">{{ section.title }}</h1>
          <p class="mx-auto mt-5 max-w-[680px] text-[1.05rem] leading-[1.55] text-text-body">{{ section.summary }}</p>
        </header>

        <div v-if="section.id === 'stay'" class="mb-10">
          <form role="search" class="flex flex-col gap-4 border-y border-border-subtle py-5 md:flex-row md:items-end md:justify-between" @submit.prevent>
            <div>
              <span id="stay-filter-label" class="mb-2 block text-sm font-semibold text-brand-ink">Filter stays</span>
              <div class="flex flex-wrap gap-2" role="group" aria-labelledby="stay-filter-label">
                <button v-for="filter in stayFilters" :key="filter.value" type="button"
                  class="min-h-11 rounded-[4px] border px-4 text-sm"
                  :class="activeFilter === filter.value ? 'border-brand-green bg-surface-muted text-brand-green' : 'border-border-subtle bg-surface-white text-brand-ink hover:border-brand-green'"
                  :aria-pressed="activeFilter === filter.value"
                  @click="activeFilter = filter.value">
                  {{ filter.label }}
                </button>
              </div>
            </div>
            <label class="block md:w-[22rem]">
              <span class="mb-2 block text-sm font-semibold text-brand-ink">Search accommodation</span>
              <input v-model="searchQuery" type="search" class="h-11 w-full rounded-[4px] border border-border-subtle bg-surface-white px-3 text-brand-ink outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/25" placeholder="Name or description" />
            </label>
          </form>
          <p class="mt-4 text-sm text-text-muted" role="status" aria-live="polite">{{ filteredEntries.length }} {{ filteredEntries.length === 1 ? 'place' : 'places' }} found</p>
        </div>

        <directory-grid v-if="filteredEntries.length" :entries="filteredEntries" :heading-level="2" />
        <div v-else class="my-12 border-y border-border-subtle py-12 text-center">
          <h2 class="font-secondary text-2xl text-brand-ink">No places found</h2>
          <p class="mt-3 text-text-body">Try a different search or reset the filters.</p>
          <button type="button" class="mt-5 min-h-11 rounded-[4px] border border-brand-ink px-5 text-sm text-brand-ink" @click="resetFilters">Reset filters</button>
        </div>

        <p class="visit-page-note">
          Missing a local business or spotted something out of date?
          <NuxtLink class="underline" to="/ask-graig?topic=business-listing#ask-graig-form">Let us know</NuxtLink>.
        </p>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  props: {
    section: { type: Object, required: true },
  },
  data() {
    return {
      activeFilter: 'all',
      searchQuery: '',
      stayFilters: [
        { value: 'all', label: 'All stays' },
        { value: 'self-catering', label: 'Self-catering' },
        { value: 'guesthouse', label: 'Guesthouses & B&Bs' },
        { value: 'camping', label: 'Camping & motorhomes' },
      ],
    };
  },
  computed: {
    filteredEntries() {
      if (this.section.id !== 'stay') return this.section.entries;

      const query = this.searchQuery.trim().toLowerCase();
      return this.section.entries.filter((entry) => {
        const matchesFilter = this.activeFilter === 'all' || entry.category === this.activeFilter;
        const searchable = `${entry.name} ${entry.detail}`.toLowerCase();
        return matchesFilter && (!query || searchable.includes(query));
      });
    },
  },
  methods: {
    resetFilters() {
      this.activeFilter = 'all';
      this.searchQuery = '';
    },
  },
};
</script>
