<template>
  <article class="visit-category" :class="['visit-category--' + section.art, { 'visit-category--right': index % 2 }]">
    <div class="visit-category-art" aria-hidden="true"></div>
    <div class="visit-category-paper">
      <h2 class="title">
        <small>{{ section.kicker }}</small>
        {{ section.title }}
      </h2>
      <p class="visit-category-summary">{{ section.summary }}</p>
      <ul class="visit-category-entries">
        <li v-for="entry in section.entries.slice(0, 3)" :key="entry.name">
          <a v-if="entry.url" :href="entry.url">{{ entry.name }}</a>
          <span v-else>{{ entry.name }}</span>
          <p>{{ entry.detail }}</p>
        </li>
      </ul>
      <NuxtLink class="visit-category-link" :to="'/visit/' + section.id">
        View all {{ section.title.toLowerCase() }}
      </NuxtLink>
    </div>
  </article>
</template>

<script>
export default {
  props: {
    index: { type: Number, required: true },
    section: { type: Object, required: true },
  },
};
</script>

<style scoped>
.visit-category {
  align-items: center;
  display: flex;
  min-height: 30rem;
  padding: 3rem 0;
  position: relative;
}

.visit-category-art {
  background-position: left center;
  background-repeat: no-repeat;
  background-size: contain;
  inset: 0 42% 0 -12%;
  position: absolute;
}

.visit-category--right .visit-category-art {
  background-position: right center;
  inset: 0 -12% 0 42%;
}

.visit-category--river .visit-category-art {
  background-image: url('https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304565/river-splash_x2.png');
}

.visit-category--duiske .visit-category-art {
  background-image: url('https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304550/duiske-splash_x2.png');
}

.visit-category--castle .visit-category-art {
  background-image: url('https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304568/tinnahinch-castle-splash_x2.png');
}

.visit-category--brandon .visit-category-art {
  background-image: url('https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304562/brandon-splash_x2.png');
}

.visit-category--green-river .visit-category-art {
  background-image: url('https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304557/green-river_x2.png');
}

.visit-category-paper {
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 8px 18px rgba(53, 76, 95, 0.13);
  margin-left: auto;
  padding: 2rem;
  position: relative;
  text-align: center;
  width: min(100%, 32rem);
}

.visit-category--right .visit-category-paper {
  margin-left: 0;
}

.visit-category-summary {
  color: #4b5563;
  line-height: 1.55;
  margin-top: 1rem;
}

.visit-category-entries {
  margin-top: 1.5rem;
  text-align: left;
}

.visit-category-entries li {
  border-top: 1px solid rgba(107, 114, 128, 0.25);
  padding: 0.8rem 0;
}

.visit-category-entries a,
.visit-category-entries span {
  color: #354c5f;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: rgba(125, 176, 112, 0.8);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.2em;
}

.visit-category-entries p {
  color: #4b5563;
  font-size: 0.9rem;
  line-height: 1.45;
  margin-top: 0.2rem;
}

.visit-category-link {
  background: #facc15;
  color: #713f12;
  display: block;
  font-family: "festivo";
  margin-top: 1rem;
  padding: 0.55rem 0.8rem;
}

.visit-category-link:hover,
.visit-category-link:focus-visible {
  background: #eab308;
}

@media (max-width: 767px) {
  .visit-category,
  .visit-category--right {
    padding-top: 13rem;
  }

  .visit-category-art,
  .visit-category--right .visit-category-art {
    background-position: center top;
    inset: 0 -1rem auto;
    height: 16rem;
  }

  .visit-category-paper,
  .visit-category--right .visit-category-paper {
    margin: 0;
    padding: 1.5rem;
    width: 100%;
  }
}
</style>
