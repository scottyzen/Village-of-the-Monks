<template>
  <div>
    <app-masthead
      featuredImage="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-large.jpg"
      imageAlt="Graiguenamanagh beside the River Barrow"
    />
    <main class="container visit-page">
      <div class="visit-page-content mx-auto max-w-4xl">
        <header class="visit-page-intro">
          <h1 class="title">
            <small>Visit Graig</small>
            {{ section.title }}
          </h1>
          <p class="visit-page-summary">{{ section.summary }}</p>
          <NuxtLink class="button visit-page-back" to="/visit">Back to Visit Graig</NuxtLink>
        </header>

        <ul class="visit-listings">
          <li v-for="entry in section.entries" :key="entry.name" class="visit-listing">
            <h2 class="visit-listing-title">
              <NuxtLink v-if="entry.url && entry.url.charAt(0) === '/'" class="underline" :to="entry.url">{{ entry.name }}</NuxtLink>
              <a v-else-if="entry.url" class="underline" :href="entry.url" target="_blank" rel="noopener noreferrer">{{ entry.name }}</a>
              <span v-else>{{ entry.name }}</span>
            </h2>
            <p class="visit-listing-detail">{{ entry.detail }}</p>
            <contact-links v-if="entry.contactLinks" :links="entry.contactLinks" />
          </li>
        </ul>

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
};
</script>
