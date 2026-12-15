<template><visit-directory-page :section="section" /></template>

<script>
import sections from '@/data/visit';

export default {
  data() {
    return { section: sections.find(section => section.id === 'nearby') };
  },
  head() {
    return { title: 'Nearby Graig | Village of the Monks' };
  },
};
</script>
