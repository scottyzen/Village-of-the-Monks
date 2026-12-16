<template><visit-directory-page :section="section" /></template>

<script>
import sections from '@/data/visit';
import { pageSeo } from '@/utils/seo';

export default {
  data() {
    return { section: sections.find(section => section.id === 'nearby') };
  },
  setup() {
    const section = sections.find(section => section.id === 'nearby');
    useHead(pageSeo({
      title: 'Nearby Graig | Village of the Monks',
      meta: [{ key: 'description', name: 'description', content: section.summary }],
    }, 'https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-large.jpg'));
  },
};
</script>
