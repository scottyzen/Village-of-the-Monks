<template>
  <div>
    <app-masthead :featuredImage="image" imageAlt="Peg Washington's Lane" />
    <main class="container">
      <div class="mb-8">
        <h1 class="title">
          <small>The world's smallest lane?</small>
          Peg Washington's Lane
        </h1>
        <div class="max-w-2xl mx-auto">
          <p>
            Reputed to be the smallest lane in the world! In the early 1800s, the widow
            Peg Washington watched anxiously as new buildings were erected between her
            home and the Duiske River. Fearing that these buildings would cut off her
            water supply, she asked Chief Magistrate of the town, David Burtchaell, for
            a gap between the buildings to allow her access to the water. When asked what
            width was required she replied ‘Just the width of myself’ and so Peg
            Washington's Lane came to be.
          </p>
          <gallery :galleryData="gallery" />
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import Gallery from '@/components/slices/Gallery.vue';
import { pageSeo } from '@/utils/seo';

const image = '/images/peg-washingtons-lane/header.jpg';
const gallery = [
  { file: 'story-plaque', alt: "Plaque describing the story of Peg Washington's Lane" },
  { file: 'stream', alt: "Stream beside Peg Washington's Lane" },
  { file: 'entrance-plaque', alt: "Plaque at the entrance to Peg Washington's Lane" },
].map(({ file, alt }) => ({
  image: {
    url: `/images/peg-washingtons-lane/${file}.jpg`,
    alt,
    thumbnail: { url: `/images/peg-washingtons-lane/${file}-thumb.jpg` },
  },
}));

export default {
  components: { Gallery },
  data() {
    return { image, gallery };
  },
  setup() {
    useHead(pageSeo({
      title: "Peg Washington's Lane | Village of the Monks",
      meta: [{
        key: 'description',
        name: 'description',
        content: "Discover the story of Peg Washington's Lane in Graiguenamanagh, reputed to be the world's smallest lane.",
      }],
    }, 'https://villageofthemonks.com' + image));
  },
};
</script>
