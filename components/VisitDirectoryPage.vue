<template>
  <div>
    <app-masthead
      class="visit-directory-masthead"
      featuredImage="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-large.jpg"
      imageAlt="Graiguenamanagh beside the River Barrow"
    />
    <main class="container">
      <div class="mx-auto max-w-3xl">
        <h1 class="title">
          <small>Visit Graig</small>
          {{ section.title }}
        </h1>
        <p class="visit-directory-summary mx-auto mt-5 max-w-xl text-center text-lg leading-relaxed text-gray-600">{{ section.summary }}</p>
        <NuxtLink class="visit-back" to="/visit">Back to Visit Graig</NuxtLink>

        <ul class="visit-directory-list">
          <li v-for="entry in section.entries" :key="entry.name">
            <h2 class="text-lg text-green-500 font-secondary">
              <a v-if="entry.url" class="underline" :href="entry.url">{{ entry.name }}</a>
              <span v-else>{{ entry.name }}</span>
            </h2>
            <p>{{ entry.detail }}</p>
            <contact-links v-if="entry.contactLinks" :links="entry.contactLinks" />
          </li>
        </ul>

        <p class="mt-8 text-sm text-gray-600">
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

<style scoped>
section.masthead.visit-directory-masthead {
  height: clamp(16rem, 42vh, 24rem);
}

.visit-back {
  display: block;
  margin: 2rem auto 0;
  text-align: center;
  text-decoration: underline;
}

.visit-directory-summary {
  text-wrap: balance;
}

.visit-directory-list {
  border-top: 1px solid rgba(107, 114, 128, 0.3);
  margin-top: 3rem;
}

.visit-directory-list li {
  border-bottom: 1px solid rgba(107, 114, 128, 0.3);
  padding: 1.5rem 0;
}

.visit-directory-list h2 {
  line-height: 1.25;
  text-wrap: balance;
}

.visit-directory-list h2 a {
  text-underline-offset: 0.2em;
}

.visit-directory-list p {
  color: #4b5563;
  line-height: 1.55;
  margin-top: 0.35rem;
  text-wrap: pretty;
}
</style>
