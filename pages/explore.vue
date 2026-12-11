<template>
  <div>
    <app-masthead
      class="explore-masthead"
      featuredImage="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304554/graig-air_x2.jpg"
      imageAlt="Aerial view of Graiguenamanagh and Tinnahinch on the River Barrow"
    />

    <main class="container">
      <div class="mx-auto max-w-3xl">
        <h1 class="title">
          <small>Places to visit</small>
          Explore Graig
        </h1>
        <p class="mx-auto mt-4 max-w-xl text-center text-gray-600">
          Start in the town at Duiske Abbey, cross the Barrow to Tinnahinch,
          or head out along the towpath and up Brandon Hill.
        </p>
        <p class="mt-4 text-center text-gray-600">
          Here for the day or the weekend? <NuxtLink class="underline" to="/visit">Plan your visit</NuxtLink>.
        </p>

        <div class="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
          <section class="border-t border-gray-300 pt-4">
            <h2 class="text-xl text-green-500 font-secondary">
              <NuxtLink class="underline" to="/duiskeabbey">Duiske Abbey</NuxtLink>
            </h2>
            <p class="mt-2 text-gray-600">The medieval abbey in the town centre is still Graig’s parish church.</p>
          </section>
          <section class="border-t border-gray-300 pt-4">
            <h2 class="text-xl text-green-500 font-secondary">
              <NuxtLink class="underline" to="/tinnahinchcastle">Tinnahinch Castle</NuxtLink>
            </h2>
            <p class="mt-2 text-gray-600">Cross the old stone bridge to see the castle ruins beside the lock on the Carlow bank.</p>
          </section>
          <section class="border-t border-gray-300 pt-4">
            <h2 class="text-xl text-green-500 font-secondary">
              <NuxtLink class="underline" to="/riverbarrow">River Barrow</NuxtLink>
            </h2>
            <p class="mt-2 text-gray-600">Follow the towpath past locks and weirs, and learn how the river shaped the town.</p>
          </section>
          <section class="border-t border-gray-300 pt-4">
            <h2 class="text-xl text-green-500 font-secondary">
              <NuxtLink class="underline" to="/brandonhill">Brandon Hill</NuxtLink>
            </h2>
            <p class="mt-2 text-gray-600">Take the signed loop from town for views over the Barrow Valley.</p>
          </section>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  head() {
    return {
      title: 'Explore Graig | Village of the Monks',
      meta: [{
        hid: 'description',
        name: 'description',
        content: 'Explore Duiske Abbey, Tinnahinch Castle, the River Barrow and Brandon Hill in Graiguenamanagh.',
      }],
    };
  },
};
</script>

<style scoped>
section.explore-masthead {
  height: clamp(16rem, 42vh, 24rem);
}
</style>
