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
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="whitespace-nowrap" :class="{ 'is-active': isActive(link) }">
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
              <NuxtLink v-for="link in links" :key="link.to" class="p-2" :class="{ 'is-active': isActive(link) }" :to="link.to" @click.native="mobileMenuIsOpen = false">
                {{ link.label }}
              </NuxtLink>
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
      links: [
        { label: 'Places to See', to: '/explore' },
        { label: 'Activities', to: '/visit/do' },
        { label: 'Plan Your Visit', to: '/visit' },
        { label: 'Stories & Poems', to: '/stories' },
        { label: 'Get in Touch', to: '/ask-graig' },
      ],
    };
  },
  methods: {
    isActive(link) {
      const path = this.$route.path.replace(/\/$/, '') || '/';

      if (link.to === '/visit') {
        return path === '/visit' || /^\/visit\/(stay|eat|drink|nearby)$/.test(path);
      }

      return path === link.to || path.startsWith(`${link.to}/`);
    },
    closeMenu() {
      this.mobileMenuIsOpen = false;
      this.$nextTick(() => this.$refs.menuToggle.focus());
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
