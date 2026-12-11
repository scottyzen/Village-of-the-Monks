<template><visit-directory-page :section="section" /></template>

<script>
import sections from '@/data/visit';

export default {
  data() {
    return { section: sections.find(section => section.id === 'stay') };
  },
  head() {
    return { title: 'Where to Stay in Graig | Village of the Monks' };
  },
};
</script>
