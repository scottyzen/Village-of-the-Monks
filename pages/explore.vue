<template>
  <div>
    <app-masthead
      :featuredImage="image"
      imageAlt="The River Barrow beside Graiguenamanagh and Tinnahinch"
    />

    <main class="container">
      <div class="mx-auto max-w-3xl">
        <h1 class="title">
          <small>Places to visit</small>
          Explore Graig
        </h1>
        <p class="mx-auto mt-5 max-w-xl text-center text-lg leading-relaxed text-gray-600">
          Start in the town at Duiske Abbey, cross the Barrow to Tinnahinch,
          or head out along the towpath and up Brandon Hill.
        </p>
        <p class="mt-5 text-center text-gray-600">
          Here for the day or the weekend? <NuxtLink class="underline" to="/visit">Plan your visit</NuxtLink>.
        </p>
      </div>

      <div class="explore-sights">
        <page-card
          cardId="duiske-splash"
          irishTitle="Mainistir Dhubhiske"
          title="Duiske Abbey"
          content="The medieval abbey in the town centre is still Graig’s parish church."
          link="/duiskeabbey"
          cardPosition="left"
        />
        <page-card
          cardId="tinnahinch-castle-splash"
          irishTitle="Caisleán Tigh na hInse"
          title="Tinnahinch Castle"
          content="Cross the old stone bridge to see the castle ruins beside the lock on the Carlow bank."
          link="/tinnahinchcastle"
          cardPosition="right"
        />
        <page-card
          cardId="river-barrow-splash"
          irishTitle="An Bhearu"
          title="River Barrow"
          content="Follow the towpath past locks and weirs, and learn how the river shaped the town."
          link="/riverbarrow"
          cardPosition="left"
        />
        <page-card
          cardId="brandon-splash"
          irishTitle="Cnoc Bhreanail"
          title="Brandon Hill"
          content="Take the signed loop from town for views over the Barrow Valley."
          link="/brandonhill"
          cardPosition="right"
        />
        <section class="explore-lane">
          <h2 class="text-xl text-green-500 font-secondary">
            <NuxtLink class="underline" to="/pegwashingtonslane">Peg Washington's Lane</NuxtLink>
          </h2>
          <p class="mt-3 text-gray-600">Discover the story behind one of Graiguenamanagh's smallest lanes.</p>
        </section>
      </div>
    </main>
  </div>
</template>

<script>
import { pageSeo } from '@/utils/seo';

const image = 'https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304563/river-barrow-header-large.jpg';

export default {
  data() {
    return { image };
  },
  setup() {
    useHead(pageSeo({
      title: 'Explore Graig | Village of the Monks',
      meta: [{
        key: 'description',
        name: 'description',
        content: 'Explore Duiske Abbey, Tinnahinch Castle, the River Barrow and Brandon Hill in Graiguenamanagh.',
      }],
    }, image));
  },
};
</script>

<style scoped>
.explore-sights {
  margin-top: 3rem;
}
.explore-lane {
  border-top: 1px solid color-mix(in srgb, var(--color-text-muted) 30%, transparent);
  margin: 3rem auto 5rem;
  max-width: 48rem;
  padding-top: 2rem;
}
</style>
