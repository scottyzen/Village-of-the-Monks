<template>
  <div>
    <app-masthead
      featuredImage="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-large.jpg"
      imageAlt="Graiguenamanagh beside the River Barrow"
    />
    <main class="container pb-16">
      <div class="mx-auto max-w-[1120px]">


        <header class="mx-auto mb-10 mt-10 max-w-[680px] text-center">
          <p class="mb-2 font-secondary text-[0.9rem] text-brand-green">Visit Graig</p>
          <h1 class="artistic-title">{{ section.title }}</h1>
          <p class="mx-auto mt-5 max-w-[680px] text-[1.05rem] leading-[1.55] text-text-body">{{ section.summary }}</p>
        </header>

        <div v-if="section.id === 'stay'" class="mb-10">
          <form role="search" class="flex flex-col gap-5 border-y border-border-subtle py-6 md:flex-row md:items-center md:justify-between" @submit.prevent>
            <div>
              <span id="stay-filter-label" class="sr-only">Filter stays</span>
              <div class="flex flex-wrap gap-3" role="group" aria-labelledby="stay-filter-label">
                <button v-for="filter in stayFilters" :key="filter.value" type="button"
                  class="directory-filter-control"
                  :class="activeFilter === filter.value ? 'directory-filter-control--active' : ''"
                  :aria-pressed="activeFilter === filter.value"
                  @click="activeFilter = filter.value">
                  {{ filter.label }}
                </button>
              </div>
            </div>
            <label class="relative block md:w-[22rem]">
              <span class="sr-only">Search places to stay</span>
              <svg class="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-text-muted" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4 4" />
              </svg>
              <input v-model="searchQuery" type="search" class="directory-search-control" placeholder="Search places" />
            </label>
          </form>
          <p class="mt-5 text-sm text-text-muted" role="status" aria-live="polite">{{ filteredEntries.length }} {{ filteredEntries.length === 1 ? 'place' : 'places' }} to stay</p>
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
        { value: 'all', label: 'All' },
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

<style scoped>
.directory-filter-control,
.directory-search-control {
  background-color: var(--color-surface-white);
  border: 2px solid var(--color-border-subtle);
  border-radius: 0.35rem;
  box-shadow: 0 1px 2px var(--color-shadow-ink);
  color: var(--color-brand-ink);
  font-family: "proxima_novaregular", "Helvetica Neue", Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.35;
  min-height: 2.75rem;
}

.directory-filter-control {
  cursor: pointer;
  padding: 0.55rem 0.9rem;
}

.directory-filter-control:hover:not(.directory-filter-control--active),
.directory-search-control:hover:not(:focus) {
  border-color: var(--color-text-muted);
}

.directory-filter-control--active {
  background-color: var(--color-surface-muted);
  border-color: var(--color-brand-green);
  color: var(--color-brand-green);
}

.directory-filter-control:focus-visible,
.directory-search-control:focus {
  border-color: var(--color-brand-green);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-brand-green) 25%, transparent);
  outline: 0;
}

.directory-search-control {
  padding: 0.55rem 0.8rem 0.55rem 2.9rem;
  width: 100%;
}
</style>
