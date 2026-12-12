<template>
  <div>
    <app-masthead
      class="stories-masthead"
      featuredImage="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304563/river-barrow-header-large.jpg"
      imageAlt="The River Barrow"
    />
    <main class="container">
      <div class="mx-auto max-w-3xl">
        <h1 class="title">
          <small>From Graig and its surroundings</small>
          Stories &amp; Poems
        </h1>
        <p class="mx-auto mt-5 max-w-xl text-center text-lg leading-relaxed text-gray-600">
          Discover stories and writing inspired by Graiguenamanagh and Tinnahinch.
        </p>
        <div class="stories-list">
          <article class="rounded bg-white shadow-md">
            <h2 class="text-lg text-green-500 font-secondary"><NuxtLink class="underline" to="/thedesertedvillage">The Deserted Village</NuxtLink></h2>
            <p>A poem about Tinnahinch by Eddie Power.</p>
          </article>
          <article class="rounded bg-white shadow-md">
            <h2 class="text-lg text-green-500 font-secondary"><NuxtLink class="underline" to="/ioncewaslostnowimfound">I Once Was Lost – Now I'm Found</NuxtLink></h2>
            <p>Arminta Wallace writes about discovering Graiguenamanagh.</p>
          </article>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import { pageSeo } from '@/utils/seo';

const image = 'https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304563/river-barrow-header-large.jpg';

export default {
  head: pageSeo({
    title: 'Stories & Poems | Village of the Monks',
    meta: [{
      hid: 'description',
      name: 'description',
      content: 'Discover stories and poems inspired by Graiguenamanagh and Tinnahinch.',
    }],
  }, image),
};
</script>

<style scoped>
section.stories-masthead {
  height: clamp(16rem, 42vh, 24rem);
}
.stories-list {
  display: grid;
  gap: 1.5rem;
  margin: 3rem 0 5rem;
}
.stories-list article {
  padding: 2rem;
}
.stories-list h2 {
  line-height: 1.25;
}
.stories-list a {
  text-underline-offset: 0.2em;
}
.stories-list p {
  color: #4b5563;
  line-height: 1.65;
  margin-top: 0.5rem;
}
</style>
