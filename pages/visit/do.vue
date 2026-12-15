<template><visit-directory-page :section="section" /></template>

<script>
import sections from '@/data/visit';

export default {
  data() {
    return { section: sections.find(section => section.id === 'do') };
  },
  head() {
    return { title: 'Things to Do in Graig | Village of the Monks' };
  },
};
</script>
