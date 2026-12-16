<template>
  <div>
    <ul class="grid my-8 gallery">
      <li v-for="(item, i) in galleryData" :key="'para-' + i">
        <button ref="thumbnails" type="button" @click="updateSelectImage(i)" :aria-label="`Enlarge: ${item.image.alt}`">
          <img :src="item.image.thumbnail.url" :alt="item.image.alt" loading="lazy" />
        </button>
      </li>
    </ul>
    <div v-if="galleryIsActive" ref="dialog" class="full-image" role="dialog" aria-modal="true"
      aria-label="Image gallery" tabindex="-1" @click.self="closeGallery" @keydown.esc="closeGallery" @keydown.tab="trapFocus">
      <button ref="closeButton" class="close-gallery" type="button" @click="closeGallery">Close</button>
      <button type="button" class="gallery-arrow" :disabled="selectedImageIndex === 0" aria-label="Previous image" @click="prevImage">
        <img class="icon" src="~assets/images/arrow-back-outline.svg" alt="" />
      </button>
      <img class="gallery-full-image shadow-lg" :src="galleryData[selectedImageIndex].image.url" :alt="galleryData[selectedImageIndex].image.alt" />
      <button type="button" class="gallery-arrow" :disabled="selectedImageIndex === galleryData.length - 1" aria-label="Next image" @click="nextImage">
        <img class="transform rotate-180 icon" src="~assets/images/arrow-back-outline.svg" alt="" />
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "gallery",
  props: ["galleryData"],
  data() {
    return {
      selectedImageIndex: 1,
      galleryIsActive: false
    };
  },
  methods: {
    updateSelectImage(i) {
      this.selectedImageIndex = i;
      this.galleryIsActive = true;
      this.$nextTick(() => this.$refs.dialog.focus());
    },
    closeGallery() {
      this.galleryIsActive = false;
      this.$nextTick(() => this.$refs.thumbnails[this.selectedImageIndex].focus());
    },
    trapFocus(event) {
      const buttons = Array.from(this.$refs.dialog.querySelectorAll('button:not([disabled])'));
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === this.$refs.dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    },
    prevImage() {
      if (this.selectedImageIndex > 0) {
        if (this.selectedImageIndex === 1) {
          this.$refs.closeButton.focus();
        }
        this.selectedImageIndex--;
      }
    },
    nextImage() {
      if (this.selectedImageIndex < this.galleryData.length - 1) {
        if (this.selectedImageIndex === this.galleryData.length - 2) {
          this.$refs.closeButton.focus();
        }
        this.selectedImageIndex++;
      }
    }
  }
};
</script>
<style lang="scss" scoped>
.gallery {
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  button { width: 100%; }
  img { width: 100%; aspect-ratio: 1; object-fit: cover; }
}
.full-image {
  background: var(--color-overlay);
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 4rem 1rem;
  z-index: 100;
}
.gallery-full-image {
  max-width: min(900px, calc(100% - 6rem));
  max-height: 100%;
  object-fit: contain;
}
.gallery-arrow {
  flex: 0 0 32px;
}
.gallery-arrow:disabled {
  opacity: 0.35;
}
.close-gallery {
  position: absolute;
  right: 1rem;
  top: 1rem;
  color: var(--color-surface-white);
  text-decoration: underline;
}
.icon {
  width: 32px;
}
</style>