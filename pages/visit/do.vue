<template><visit-directory-page :section="section" /></template>

<script>
import sections from '@/data/visit';
import { pageSeo } from '@/utils/seo';

export default {
  data() {
    return { section: sections.find(section => section.id === 'do') };
  },
  head() {
    return pageSeo({
      title: 'Things to Do in Graig | Village of the Monks',
      meta: [{ hid: 'description', name: 'description', content: this.section.summary }],
    }, 'https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-large.jpg');
  },
};
</script>
