<template>
  <div class="w-full overflow-x-hidden">
    <app-nav />
    <!-- <transition name="scott" mode> -->
    <nuxt />
    <!-- </transition> -->
    <app-footer />
  </div>
</template>

<script>
import AppNav from "../components/AppNav";
import { canonicalUrl } from "@/utils/seo";

export default {
  head() {
    const url = canonicalUrl(this.$route.path);
    return {
      link: [{ hid: "canonical", rel: "canonical", href: url }],
      meta: [{ hid: "og:url", property: "og:url", content: url }],
    };
  },
  components: {
    AppNav,
    AppFooter: () => import("@/components/AppFooter.vue"),
  },
};
</script>

<style lang="postcss">
@media (min-width: 1536px) {
  .container {
    max-width: 1280px;
  }
}

@font-face {
  font-family: "rukolaregular";
  src: url("../assets/fonts/Rukola.woff2") format("woff2"),
    url("../assets/fonts/Rukola.woff") format("woff");
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "festivo";
  src: url("../assets/fonts/FestivoLettersNo.6.woff2") format("woff2"),
    url("../assets/fonts/FestivoLettersNo.6.woff") format("woff");
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}

html {
  font-size: 18px;
  word-spacing: 1px;
  -ms-text-size-adjust: 100%;
  -webkit-text-size-adjust: 100%;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  box-sizing: border-box;
}

body {
  background: url("https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304546/body-bg.png");
  background-size: 600px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

:root {
  --colour-ink: #354c5f;
  --colour-moss: #5b8f58;
  --colour-yellow: #facc15;
  --colour-yellow-dark: #713f12;
}

.title {
  text-align: center;
  background: url("https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304564/section-title-brush-4.png")
    no-repeat center;
  background-size: contain;
  font-size: 2.5rem;
  line-height: 1;
  position: relative;
  padding: 30px 10px 10px;
  font-family: "rukolaregular";
  color: #354c5f;
}

.title small {
  font-family: "festivo";
  font-size: 1rem;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  line-height: 1;
  color: rgba(51, 153, 51, 0.75);
}

.font-secondary {
  font-family: "festivo";
}

.button {
  align-items: center;
  background: var(--colour-yellow);
  border: 0;
  border-radius: 0.2rem;
  box-shadow: 0 2px 0 rgba(113, 63, 18, 0.16);
  color: var(--colour-yellow-dark);
  cursor: pointer;
  display: inline-flex;
  font-family: "festivo";
  justify-content: center;
  line-height: 1;
  max-width: 100%;
  padding: 0.65rem 1.35rem;
  text-align: center;
  text-decoration: none;
  transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
}

.button:hover {
  background: #eab308;
  box-shadow: 0 3px 0 rgba(113, 63, 18, 0.2);
  color: var(--colour-yellow-dark);
  transform: translateY(-1px);
}

.button:focus-visible {
  outline: 3px solid var(--colour-moss);
  outline-offset: 3px;
}

/* Visit Graig directory: shared page and listing rhythm. */
.visit-page {
  padding-bottom: 4rem;
}

.visit-page-intro {
  margin: 2.5rem auto 4rem;
  text-align: center;
}

.visit-page-summary {
  color: #4b5563;
  font-size: 1rem;
  line-height: 1.6;
  margin: 1rem auto 0;
  max-width: 38rem;
  text-wrap: balance;
}

.visit-page-back {
  margin-top: 1.75rem;
}

.visit-listings {
  display: grid;
  gap: 2.5rem;
  margin: 0;
  text-align: left;
}

.visit-listing {
  min-width: 0;
}

.visit-listing-title {
  color: #10b981;
  font-family: "festivo";
  font-size: 1.05rem;
  line-height: 1.2;
  text-wrap: balance;
}

.visit-listing-title a {
  text-decoration-thickness: 2px;
  text-underline-offset: 0.2em;
}

.visit-listing-detail {
  color: #4b5563;
  font-size: 0.9rem;
  line-height: 1.55;
  margin-top: 0.45rem;
  text-wrap: pretty;
}

.visit-page-note {
  color: #4b5563;
  font-size: 0.85rem;
  line-height: 1.5;
  margin-top: 4rem;
  text-align: center;
}

@media (min-width: 768px) {
  .visit-listings {
    gap: 3rem 4rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .visit-category-entries {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.fade-leave-active {
  animation: fadeout 600ms ease-in-out;
}

.fade-enter-active {
  animation: fadein 600ms ease-in-out;
}

.text-green {
  color: #7db070;
}

@keyframes fadeout {
  0% {
    opacity: 1;
    transform: scale(1);
  }

  100% {
    opacity: 0;
    transform: scale(1.01);
  }
}

@keyframes fadein {
  0% {
    opacity: 0;
    transform: scale(1.01);
  }

  100% {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
