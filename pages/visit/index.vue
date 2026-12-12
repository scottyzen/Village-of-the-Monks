<template>
  <div>
    <app-masthead
      class="visit-masthead"
      featuredImage="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-large.jpg"
      imageAlt="Graiguenamanagh beside the River Barrow"
    />

    <main class="container">
      <div class="mx-auto max-w-4xl">
        <div class="visit-categories">
          <visit-category-card
            v-for="(section, index) in sections"
            :key="section.id"
            :section="section"
            :is-first="index === 0"
          />
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import sections from '@/data/visit';

export default {
  data() {
    return { sections };
  },
  head() {
    return {
      title: 'Visit Graig: Where to Stay, Eat and Explore',
      meta: [{
        hid: 'description',
        name: 'description',
        content: 'Plan a visit to Graiguenamanagh and Tinnahinch: local places to stay, eat and drink, plus walks and things to do.',
      }],
    };
  },
};
</script>

<style scoped>
section.masthead.visit-masthead {
  height: clamp(16rem, 42vh, 24rem);
}

.visit-categories {
  margin: 2rem auto 4rem;
}
</style>
