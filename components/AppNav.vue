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
        class="hidden font-medium leading-tight tracking-tight text-gray-900 md:flex"
      >
        <NuxtLink to="/brandonhill">Brandon Hill</NuxtLink>
        <NuxtLink to="/duiskeabbey">Duiske Abbey</NuxtLink>
        <NuxtLink to="/tinnahinchcastle">Tinnahinch Castle</NuxtLink>
        <NuxtLink to="/riverbarrow">River Barrow</NuxtLink>
        <NuxtLink to="/ask-graig" class="whitespace-nowrap">Ask Graig</NuxtLink>
      </nav>

      <!-- Burger Button -->
      <div class="md:hidden">
        <button
          type="button"
          class="block"
          aria-label="Toggle navigation"
          :aria-expanded="mobileMenuIsOpen"
          aria-controls="mobile-menu"
          @click="mobileMenuIsOpen = !mobileMenuIsOpen"
        >
          <img
            width="48"
            alt=""
            src="~/assets/images/menu.svg"
            style="filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.25))"
          />
        </button>
      </div>

      <!-- Mobile Menu Dropdown -->
      <transition name="bounce">
        <div v-show="mobileMenuIsOpen" id="mobile-menu" class="fixed top-0 left-0 w-full p-6">
          <div
            class="relative flex items-center p-4 bg-white rounded-md shadow-md"
          >
            <button
              type="button"
              aria-label="Close navigation"
              class="absolute top-0 right-0 m-4"
              @click="mobileMenuIsOpen = false"
            >
              <img width="48" alt="" src="~/assets/images/close.svg" />
            </button>
            <div @click="mobileMenuIsOpen = false" class="flex flex-col">
              <NuxtLink class="p-2" to="/">Home</NuxtLink>
              <NuxtLink class="p-2" to="/brandonhill">Brandon Hill</NuxtLink>
              <NuxtLink class="p-2" to="/duiskeabbey">Duiske Abbey</NuxtLink>
              <NuxtLink class="p-2" to="/tinnahinchcastle"
                >Tinnahinch Castle</NuxtLink
              >
              <NuxtLink class="p-2" to="/riverbarrow">River Barrow</NuxtLink>
              <NuxtLink class="p-2" to="/ask-graig">Ask Graig</NuxtLink>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      mobileMenuIsOpen: false,
    };
  },
};
</script>

<style lang="scss">
.logo {
  img {
    width: 30px;
    height: 60px;
    filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1));
  }
  span {
    color: #fff;
    font-size: 14px;
    line-height: 1;
    padding: 8px 0 0 8px;
    font-weight: 600;
    text-shadow: 0 1px 5px rgba(0, 0, 0, 0.25);
  }
}
nav {
  background: url("https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304562/nav-bg.png");
  background-size: 100% 100%;
  padding: 10px 0 12px 56px;
  min-width: 600px;
  justify-content: space-evenly;
  font-size: 16px;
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
