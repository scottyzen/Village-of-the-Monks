<template>
  <div>
    <app-masthead
      class="visit-masthead"
      featuredImage="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-large.jpg"
      imageAlt="Graiguenamanagh beside the River Barrow"
    />

    <main class="container">
      <div class="mx-auto max-w-3xl">
        <h1 class="title">
          <small>Plan your trip</small>
          Visit Graig
        </h1>
        <p class="mx-auto mt-4 max-w-xl text-center text-gray-600">
          A few places to stay, eat and drink on both sides of the Barrow,
          and some ideas for a day in Graiguenamanagh and Tinnahinch.
          Check with venues before travelling, especially outside summer.
        </p>

        <nav aria-label="On this page" class="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          <a v-for="section in sections" :key="section.id" :href="'#' + section.id" class="underline">
            {{ section.title }}
          </a>
        </nav>

        <div class="mt-9 grid gap-8 md:grid-cols-2">
          <section
            v-for="section in sections"
            :id="section.id"
            :key="section.id"
            :aria-labelledby="section.id + '-title'"
            class="border-t border-gray-300 pt-4"
          >
            <h2 :id="section.id + '-title'" class="text-xl text-green-500 font-secondary">
              {{ section.title }}
            </h2>
            <ul class="mt-3 space-y-3">
              <li v-for="entry in section.entries" :key="entry.name">
                <a class="font-semibold underline" :href="entry.url">{{ entry.name }}</a>
                <p class="mt-1 text-gray-600">{{ entry.detail }}</p>
              </li>
            </ul>
          </section>
        </div>

        <section class="mt-10 border-t border-gray-300 pt-4" aria-labelledby="first-afternoon">
          <h2 id="first-afternoon" class="text-xl text-green-500 font-secondary">A first afternoon in Graig</h2>
          <p class="mt-2 text-gray-600">
            Start at <NuxtLink class="underline" to="/duiskeabbey">Duiske Abbey</NuxtLink>,
            wander down to the quay, then cross the bridge to see the castle and lock at Tinnahinch.
            Leave time for a coffee and a stroll along the river.
          </p>
          <NuxtLink class="mt-3 inline-block underline" to="/explore">Explore the sights and their stories</NuxtLink>
        </section>
      </div>
    </main>
  </div>
</template>

<script>
const sections = [
  {
    id: 'stay',
    title: 'Where to stay',
    entries: [
      {
        name: 'Waterside Guesthouse',
        url: 'https://www.watersideguesthouse.com/accommodation',
        detail: 'Riverside rooms in a converted corn store on the quay, in the centre of Graig.',
      },
      {
        name: 'Mount Brandon Cottages',
        url: 'https://mountbrandoncottages.com/accommodation/',
        detail: 'Self-catering cottages on the Tinnahinch side of the river, with a pottery studio on site.',
      },
    ],
  },
  {
    id: 'eat',
    title: 'Where to eat',
    entries: [
      {
        name: 'The Duiske Inn',
        url: 'https://carlowtourism.com/food-drink/duiske-inn-restaurant/',
        detail: 'A bar and restaurant on Lower Main Street for carvery lunch or an evening meal.',
      },
      {
        name: 'Waterside Restaurant',
        url: 'https://www.watersideguesthouse.com/restaurant',
        detail: 'A riverside café and restaurant on the quay. Check directly for evening service.',
      },
      {
        name: 'Duiske Glass Coffee Dock',
        url: 'https://duiskeglasskilkenny.ie/',
        detail: 'Stop for a coffee inside the glassware and gift shop on High Street.',
      },
    ],
  },
  {
    id: 'drink',
    title: 'Where to drink',
    entries: [
      {
        name: 'Mick Doyle’s',
        url: 'https://visitkilkenny.ie/members/mick-doyles-pub/',
        detail: 'A traditional Main Street pub that doubles as a grocery and hardware shop.',
      },
      {
        name: 'O’Driscoll’s Bar & Beer Garden',
        url: 'https://odriscollsbar.netlify.app/',
        detail: 'A pub and beer garden across the bridge in Tinnahinch.',
      },
    ],
  },
  {
    id: 'do',
    title: 'What to do',
    entries: [
      {
        name: 'Barrow Way to St Mullins (route map, PDF)',
        url: 'https://www.sportireland.ie/sites/default/files/media/maps/BARW%20-%20Map%2012%20Graiguenamanagh%20to%20St.Mullins.pdf',
        detail: 'Follow the towpath downstream. Use Sport Ireland’s map and check local path conditions before setting out.',
      },
      {
        name: 'Riverboat Adventures',
        url: 'https://www.discoverireland.ie/kilkenny/riverboat-adventures',
        detail: 'See the valley from the water on a boat trip leaving from the quayside in Graig.',
      },
      {
        name: 'Town of Books',
        url: 'https://graiguenamanaghtownofbooks.ie/',
        detail: 'Booksellers take over spaces around town for the festival. Check the organiser’s site for the next programme.',
      },
    ],
  },
];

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
</style>
