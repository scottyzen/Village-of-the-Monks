<template>
  <transition name="layout" mode="out-in">
    <div>
      <app-masthead
        hero
        featuredImage="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-large.jpg"
        imageAlt="Graiguenamanagh and the River Barrow"
      ></app-masthead>
      <div class="container">
        <div class="flex flex-wrap justify-between">
          <div class="w-full tracking-tight text-gray-600 md:w-[45%]">
            <h1 class="title">
              <small>Gráig na Manach</small>
              Graiguenamanagh
            </h1>
            <p>
              Graiguenamanagh grew up around Duiske Abbey on the Kilkenny bank
              of the River Barrow. Cross the old stone bridge and you’re in
              Tinnahinch, County Carlow. Around here, we call the town Graig.
            </p>
            <p class="mt-4">
              Start at <NuxtLink to="/duiskeabbey" class="underline">Duiske Abbey</NuxtLink>,
              follow the <NuxtLink to="/riverbarrow" class="underline">Barrow towpath</NuxtLink>,
              or head up <NuxtLink to="/brandonhill" class="underline">Brandon Hill</NuxtLink>
              for a view over the valley.
            </p>
          </div>
          <div
            class="w-full mt-8 transition-all duration-150 mobile-dont-move md:w-[45%] md:-mt-32 ease-in-out"
            :style="{ transform: `translate3D(0, ${scrollPos * 0.05}px, 0)` }"
          >
            <img
              class="shadow-lg"
              loading="lazy"
              alt="Aerial view of Graiguenamanagh and Tinnahinch on opposite banks of the River Barrow"
              v-if="width > 768 || scrollPos > 500"
              src="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304554/graig-air_x2.jpg"
            />
          </div>
        </div>
        <div
          class="flex flex-col-reverse flex-wrap justify-between md:flex-row md:mt-16"
        >
          <div
            class="w-full mt-8 transition-all duration-150 mobile-dont-move md:mt-0 md:w-5/12 ease-in-out"
            :style="{ transform: `translate3D(0, ${scrollPos * 0.05}px, 0)` }"
          >
            <!-- Stats -->
            <stats />
          </div>
          <div class="w-full mt-8 tracking-tight text-gray-600 md:w-[45%]">
            <p>
              Graig grew from a monastic settlement into a market town. The
              Barrow Navigation and Grand Canal linked it to New Ross and
              Dublin, and wool was an important part of the local economy.
            </p>
          </div>
        </div>
      </div>

      <div
        id="green-river"
        :class="{ lazybg: !fullyLoaded }"
        class="py-24 -mt-24 text-white"
      >
        <div class="w-full p-8 mt-16 md:w-1/2 md:ml-auto md:mt-0 md:p-0">
          <p
            class="max-w-md text-xl text-center text-white text-shadow-green font-secondary"
          >
            Barges once carried goods through Graig. Today you can follow the
            old towpath past locks and weirs along the valley.
          </p>
        </div>
      </div>

      <div class="container">
        <!-- Brandon Hill  -->
        <page-card
          cardId="brandon-splash"
          irishTitle="Cnoc Bhreanail"
          title="Brandon Hill"
          content="Brandon Hill is the highest mountain in County Kilkenny. It has
                an elevation of 515 m (1,690 ft). It is situated 4 kilometers
                South-South West of Graignamanagh, 7 kilometers east of
                Inistioge and 11 kilometers east of Thomastown, in the south of
                County Kilkenny."
          link="/brandonhill"
          cardPosition="right"
        />

        <!-- Duiske Abbey -->
        <page-card
          cardId="duiske-splash"
          irishTitle="Mainistir Dhubhiske"
          title="Duiske Abbey"
          content="Founded in the early 1200s as a Cistercian monastery,
                Duiske Abbey is now the parish church in the centre of Graiguenamanagh."
          link="/duiskeabbey"
          cardPosition="left"
        />

        <!-- Tinnahinch Castle  -->
        <page-card
          cardId="tinnahinch-castle-splash"
          irishTitle="Caislean Tigh na hInse"
          title="Tinnahinch Castle"
          content="Built beside a Barrow crossing in 1615, Tinnahinch Castle
                stands in ruins by the lock on the Carlow bank."
          link="/tinnahinchcastle"
          cardPosition="right"
        />

        <!-- River Barrow -->
        <page-card
          cardId="river-barrow-splash"
          irishTitle="An Bhearu"
          title="River Barrow"
          content="The River Barrow, historically a significant highway, was
                developed as a commercial navigation in the mid seventeen
                hundreds and Graiguenamanagh served as the main base for
                commercial barges operating on the river until barge traffic
                ceased in 1959."
          link="/riverbarrow"
          cardPosition="left"
        />
      </div>

      <insta-feed hashtag="graiguenamanagh" numberOfImages="32" />
    </div>
  </transition>
</template>

<script>
import { pageSeo } from "@/utils/seo";

export default {
  setup() {
    useHead(pageSeo({
      title: "Graiguenamanagh | Village of the Monks",
      meta: [
        {
          key: "description",
          name: "description",
          content:
            "Explore Graiguenamanagh and Tinnahinch, from Duiske Abbey and the Barrow towpath to Brandon Hill and the stories behind the town.",
        },
        {
          name: "keywords",
          content:
            "Graiguenamanagh, Graignamanagh, river, barrow, abbey, Village, Monks, South-east, Kilkenny, Carlow, Tinnahinch, Castle, Brandon, Hill, Town, Books, Pubs, Ireland, Duiske.",
        },
      ],
    }, "https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-large.jpg"));
  },
  components: {
    Stats: () => import("@/components/Stats.vue"),
    PageCard: () => import("@/components/PageCard.vue"),
  },
  data() {
    return {
      scrollPos: 0,
      width: 0,
      fullyLoaded: false,
    };
  },
  mounted() {
    window.addEventListener("scroll", this.handleScroll);
    window.addEventListener("resize", this.handleResize);
    this.handleResize();
    setTimeout(() => {
      this.fullyLoaded = true;
    }, 0);
  },
  methods: {
    handleScroll() {
      this.scrollPos = window.scrollY;
    },
    handleResize() {
      this.width = window.innerWidth;
    },
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
    window.removeEventListener("resize", this.handleResize);
  },
};
</script>

<style lang="postcss">
.lazybg {
  background: url("../assets/images/lazybg.jpg") repeat !important;
}
#green-river {
  background: url("https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304557/green-river_x2.png")
    center top;
  background-size: 100% 100%;
}
.font-primary {
  font-family: "rukolaregular";
}
.text-shadow-green {
  text-shadow: 0 1px 3px color-mix(in srgb, var(--color-brand-green) 50%, transparent);
}
@media screen and (max-width: 768px) {
  .mobile-dont-move {
    transform: translate3D(0, 0, 0) !important;
  }
}
</style>
