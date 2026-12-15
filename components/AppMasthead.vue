<template>
  <section class="masthead" :class="{ 'masthead--hero': hero }">
    <img v-if="featuredImage" class="masthead-image" :src="featuredImage" :alt="imageAlt" />
    <div class="brush-stroke"></div>
  </section>
</template>

<script>
export default {
  props: {
    featuredImage: { type: String, default: "" },
    imageAlt: { type: String, default: "" },
    hero: { type: Boolean, default: false }
  }
};
</script>

<style scoped>
section.masthead {
  width: 100%;
  height: clamp(22rem, 52vh, 32rem);
  position: relative;
  z-index: -1;
}

section.masthead--hero {
  height: 75vh;
}

.masthead-image {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.brush-stroke {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  top: 0;
  background: url("https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304562/brush-strokes2.png") center bottom no-repeat;
  background-size: contain;
}

@media (min-width: 768px) {
  section.masthead--hero {
    height: 95vh;
    max-height: 60vw;
  }
}
</style>
