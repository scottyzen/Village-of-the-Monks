<template>
  <div class="absolute z-50 w-full py-8">
    <div class="container flex items-end justify-between">
      <!-- Logo  -->
      <NuxtLink class="flex items-end justify-between w-8 logo" exact to="/">
        <img
          src="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304557/logo.min.png"
          width="57"
          height="108"
          alt="Village of the Monks logo"
        />
        <span>Village of the Monks</span>
      </NuxtLink>

      <!-- Desktop Menu -->
      <nav
        aria-label="Main navigation"
        class="desktop-navigation hidden font-semibold leading-tight tracking-tight text-brand-ink lg:flex"
      >
        <NuxtLink :to="links[0].to" class="whitespace-nowrap" :class="{ 'is-active': isActive(links[0]) }">
          {{ links[0].label }}
        </NuxtLink>

        <div class="visit-menu" @focusout="closeVisitMenuOnBlur" @mouseleave="visitMenuIsOpen = false">
          <button
            id="visit-menu-button"
            type="button"
            class="visit-menu-button whitespace-nowrap"
            :class="{ 'is-active': isVisitActive }"
            aria-haspopup="true"
            :aria-expanded="visitMenuIsOpen ? 'true' : 'false'"
            aria-controls="visit-menu"
            @click="visitMenuIsOpen = !visitMenuIsOpen"
            @mouseenter="visitMenuIsOpen = true"
            @keydown.esc.prevent="visitMenuIsOpen = false"
          >
            Visit Graig
            <svg class="visit-menu-chevron" viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1 5 5 5-5" /></svg>
          </button>
          <div v-show="visitMenuIsOpen" id="visit-menu" class="visit-menu-panel" role="menu" aria-labelledby="visit-menu-button">
            <NuxtLink to="/visit" role="menuitem" class="visit-menu-overview" @click="visitMenuIsOpen = false">Visit overview</NuxtLink>
            <NuxtLink v-for="link in visitLinks" :key="link.to" :to="link.to" role="menuitem" :class="{ 'is-active': isActive(link) }" @click="visitMenuIsOpen = false">
              {{ link.label }}
            </NuxtLink>
          </div>
        </div>

        <NuxtLink v-for="link in links.slice(1)" :key="link.to" :to="link.to" class="whitespace-nowrap" :class="{ 'is-active': isActive(link) }">
          {{ link.label }}
        </NuxtLink>
      </nav>

      <!-- Burger Button -->
      <div class="lg:hidden">
        <button
          ref="menuToggle"
          type="button"
          class="block"
          aria-label="Toggle navigation"
          :aria-expanded="mobileMenuIsOpen ? 'true' : 'false'"
          aria-controls="mobile-menu"
          @click="mobileMenuIsOpen = !mobileMenuIsOpen"
        >
          <img
            width="48"
            alt=""
            src="~/assets/images/menu.svg"
            style="filter: drop-shadow(0 1px 3px var(--color-shadow-black))"
          />
        </button>
      </div>

      <!-- Mobile Menu Dropdown -->
      <transition name="bounce">
        <nav v-show="mobileMenuIsOpen" id="mobile-menu" aria-label="Mobile navigation" class="fixed top-0 left-0 w-full p-6" @keydown.esc.stop="closeMenu">
          <div
            class="relative flex items-center p-4 bg-white rounded-md shadow-md"
          >
            <button
              type="button"
              aria-label="Close navigation"
              class="absolute top-0 right-0 m-4"
              @click="closeMenu"
            >
              <img width="48" alt="" src="~/assets/images/close.svg" />
            </button>
            <div class="flex flex-col">
              <NuxtLink class="p-2" to="/" @click.native="mobileMenuIsOpen = false">Home</NuxtLink>
              <NuxtLink class="p-2" :class="{ 'is-active': isActive(links[0]) }" :to="links[0].to" @click.native="mobileMenuIsOpen = false">{{ links[0].label }}</NuxtLink>
              <p class="mb-1 mt-3 px-2 text-sm font-semibold text-brand-green">Visit Graig</p>
              <NuxtLink class="p-2" :class="{ 'is-active': isVisitActive }" to="/visit" @click.native="mobileMenuIsOpen = false">Visit overview</NuxtLink>
              <NuxtLink v-for="link in visitLinks" :key="link.to" class="p-2 pl-5" :class="{ 'is-active': isActive(link) }" :to="link.to" @click.native="mobileMenuIsOpen = false">{{ link.label }}</NuxtLink>
              <NuxtLink v-for="link in links.slice(1)" :key="link.to" class="p-2" :class="{ 'is-active': isActive(link) }" :to="link.to" @click.native="mobileMenuIsOpen = false">{{ link.label }}</NuxtLink>
            </div>
          </div>
        </nav>
      </transition>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      mobileMenuIsOpen: false,
      visitMenuIsOpen: false,
      links: [
        { label: 'Explore Graig', to: '/explore' },
        { label: 'Stories & Poems', to: '/stories' },
        { label: 'Get in Touch', to: '/ask-graig' },
      ],
      visitLinks: [
        { label: 'Where to stay', to: '/visit/stay' },
        { label: 'Where to eat', to: '/visit/eat' },
        { label: 'Where to drink', to: '/visit/drink' },
        { label: 'Things to do', to: '/visit/do' },
        { label: 'Nearby', to: '/visit/nearby' },
      ],
    };
  },
  computed: {
    isVisitActive() {
      const path = this.$route.path.replace(/\/$/, '') || '/';
      return path === '/visit' || path.startsWith('/visit/');
    },
  },
  methods: {
    isActive(link) {
      const path = this.$route.path.replace(/\/$/, '') || '/';

      return path === link.to || path.startsWith(`${link.to}/`);
    },
    closeMenu() {
      this.mobileMenuIsOpen = false;
      this.$nextTick(() => this.$refs.menuToggle.focus());
    },
    closeVisitMenuOnBlur(event) {
      if (!event.currentTarget.contains(event.relatedTarget)) this.visitMenuIsOpen = false;
    },
  },
};
</script>

<style lang="scss">
.logo {
  img {
    width: 30px;
    height: 60px;
    filter: drop-shadow(0 1px 2px var(--color-shadow-black));
  }
  span {
    color: var(--color-surface-white);
    font-size: 14px;
    line-height: 1;
    padding: 8px 0 0 8px;
    font-weight: 600;
    text-shadow: 0 1px 5px var(--color-shadow-black);
  }
}
.desktop-navigation {
  background: url("https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304562/nav-bg.png");
  background-size: 100% 100%;
  padding: 10px 26px 12px 52px;
  gap: 20px;
  font-size: 15px;
}

.desktop-navigation a {
  color: var(--color-brand-ink);
  font-family: "proxima_novabold", "Helvetica Neue", Arial, sans-serif;
  font-size: 16px;
  text-decoration: none;
}

.desktop-navigation a:hover {
  color: var(--color-brand-green);
}

.desktop-navigation a:focus-visible {
  outline: 2px solid var(--color-brand-green);
  outline-offset: 3px;
}

.desktop-navigation a.is-active {
  color: var(--color-brand-ink-active);
  font-weight: 700;
}

.visit-menu {
  position: relative;
}

.visit-menu-button {
  align-items: center;
  background: transparent;
  border: 0;
  color: var(--color-brand-ink);
  cursor: pointer;
  display: inline-flex;
  font-family: "proxima_novabold", "Helvetica Neue", Arial, sans-serif;
  font-size: 16px;
  gap: 0.3rem;
  padding: 0;
}

.visit-menu-button:hover,
.visit-menu-button.is-active {
  color: var(--color-brand-green);
}

.visit-menu-button:focus-visible {
  outline: 2px solid var(--color-brand-green);
  outline-offset: 3px;
}

.visit-menu-chevron {
  fill: none;
  height: 0.45rem;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
  width: 0.65rem;
}

.visit-menu-panel {
  background: var(--color-surface-white);
  border: 1px solid var(--color-border-subtle);
  box-shadow: 0 8px 18px var(--color-shadow-ink);
  display: grid;
  left: -1rem;
  min-width: 12rem;
  padding: 0.5rem;
  position: absolute;
  top: 100%;
  z-index: 60;
}

.desktop-navigation .visit-menu-panel a {
  color: var(--color-brand-ink);
  padding: 0.55rem 0.7rem;
}

.desktop-navigation .visit-menu-panel a:hover,
.desktop-navigation .visit-menu-panel a:focus-visible,
.desktop-navigation .visit-menu-panel a.is-active {
  background: var(--color-surface-muted);
  color: var(--color-brand-green);
}

.desktop-navigation .visit-menu-overview {
  border-bottom: 1px solid var(--color-border-subtle);
  margin-bottom: 0.25rem;
}

#mobile-menu a {
  color: var(--color-brand-ink);
  font-family: "proxima_novabold", "Helvetica Neue", Arial, sans-serif;
}

#mobile-menu a.is-active {
  color: var(--color-brand-green-active);
  font-weight: inherit;
}

.bounce-enter-active {
  animation: bounce-in 0.5s;
}
.bounce-leave-active {
  animation: bounce-in 0.5s reverse;
}
@keyframes bounce-in {
  0% {
    transform: translateY(-200px);
  }
  50% {
    transform: translateY(10px);
  }
  100% {
    transform: translateY(0);
  }
}
</style>
