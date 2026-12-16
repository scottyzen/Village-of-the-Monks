<template>
  <div>
    <app-masthead
      featuredImage="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304556/brandon-header-large.jpg"
      imageAlt="Brandon Hill near Graiguenamanagh in County Kilkenny"
    ></app-masthead>
    <div class="container">
      <div class="flex flex-wrap justify-between">
        <div class="w-full tracking-tight text-gray-600 md:w-[45%]">
          <h1 class="title">
            <small>Cnoc Bhreanail</small>
            Brandon Hill
          </h1>
          <p>
            Brandon Hill is the highest mountain in County Kilkenny. It has an
            elevation of 515 m (1,690 ft). It is situated 4 kilometers
            South-South-West of Graignamanagh, 7 kilometers east of Inistioge
            and 11 kilometers east of Thomastown, in the south of County
            Kilkenny. Brandon Hill is in the barony of Gowran and in the
            province of Leinster. The village of Graignamanagh is at the base of
            the hill.
          </p>
          <p class="mt-4">
            It is the termination of the chain of granitic mountains that raise
            from the shores of Dublin bay. The base of Brandon Hill on the side
            of the River Barrow and the hill running to Graig is composed of
            schist rock. This blackish siliceous schistus, sometimes containing
            grains of quartz and when it is broken it has a shivery texture and
            is hard enough to scratch glass. There are a few beds of marble and
            limestone gravel near the foot of the mountain.
          </p>
        </div>
        <div class="w-full mt-8 md:w-[45%] md:-mt-32">
          <img
            src="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304552/first-cross.jpg"
            alt="An early stone cross being erected on Brandon Hill in County Kilkenny"
          />
        </div>
      </div>
    </div>
    <img
      src="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304553/brandon-full-width.png"
      class="hidden object-cover object-center w-full md:block"
      alt="Historical illustration of a cross being erected on Brandon Hill in County Kilkenny"
    />
    <div id="trail-details" class="container mt-12 md:my-4">
      <div class="flex flex-wrap justify-between">
        <div class="w-full mb-8 md:w-1/3 md:pr-8">
          <h3 class="mb-2 text-lg text-green-500 font-secondary">
            Trail Details
          </h3>
          <p>
            A strenuous walk along country roads, forest tracks and hillside
            paths to the highest point in County Kilkenny. Follow the purple
            waymarkers.
          </p>
        </div>
        <div class="w-full md:w-3/5">
          <h3 class="mb-2 text-lg text-green-500 font-secondary">
            Direction to Trailhead
          </h3>
          <p>
            The signed loop starts and finishes at the Outdoor Hub in
            Graiguenamanagh. See the
            <a href="https://www.sportireland.ie/outdoors/walking/trails/brandon-hill-loop" target="_blank" rel="noopener noreferrer" class="underline">Sport Ireland route and map</a>.
          </p>
          <div class="flex mt-8">
            <div class="w-1/3">
              <h4 class="mb-2 text-lg text-green-500 font-secondary">
                Distance / Time
              </h4>
              <p>15.7 km / 5 hours</p>
            </div>
            <div class="w-1/3">
              <h4 class="mb-2 text-lg text-green-500 font-secondary">
                Total ascent
              </h4>
              <p>600 m</p>
            </div>
            <div class="w-1/3">
              <h4 class="mb-2 text-lg text-green-500 font-secondary">
                Difficulty
              </h4>
              <p>Strenuous</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <insta-feed hashtag="brandonhillloop" numberOfImages="32" />
  </div>
</template>

<script>
import { pageSeo } from "@/utils/seo";

export default {
  setup() {
    useHead(pageSeo({
      title: "Brandon Hill | Village of the Monks",
      meta: [
        {
          key: "description",
          name: "description",
          content:
            "Brandon Hill is the highest mountain in County Kilkenny.It is the termination of the chain of granitic mountains that raise from the shores of Dublin bay. The base of Brandon Hill on the side of the River Barrow and the hill running to Graig is composed of schist rock.",
        },
        {
          name: "keywords",
          content:
            "Graiguenamanagh, Graignamanagh, abbey, Village, Monks, South-east, Kilkenny, Carlow, Tinnahinch, Castle, Brandon, Hill, Town, Books, Pubs, Ireland, schist, rock, forestry, tracks, hillside, trailhead",
        },
      ],
    }, "https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304556/brandon-header-large.jpg"));
  },
};
</script>
