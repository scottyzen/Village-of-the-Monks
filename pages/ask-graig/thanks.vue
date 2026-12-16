<template>
  <main class="container pt-32">
    <div class="mx-auto max-w-xl">
      <h1 class="title">
        <small>Ask Graig</small>
        Thanks for writing in
      </h1>
      <p class="mt-5 text-lg leading-relaxed">If you left an email address, we may be in touch to follow up.</p>
      <NuxtLink to="/ask-graig" class="mt-6 inline-block underline">Back to Ask Graig</NuxtLink>
    </div>
  </main>
</template>

<script>
export default {
  setup() {
    useHead({
      title: 'Thanks | Village of the Monks',
      meta: [{ key: 'robots', name: 'robots', content: 'noindex' }],
    });
  },
};
</script>
