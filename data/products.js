const description = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis pariatur temporibus, facilis, debitis sit incidunt, sequi placeat laboriosam dolorem beatae illum porro! Harum repudiandae, maxime nisi mollitia laboriosam debitis consequuntur quod, magni delectus quia, eum voluptate ducimus alias exercitationem corrupti.';

export default [
  {
    uid: 'tinnahinch-castle-from-above',
    title: 'Tinnahinch Castle from Above',
    label: 'Framed Photo',
    price: 24.99,
    image: '/images/products/tinnahinch-castle.png',
    alt: 'Aerial view of Tinnahinch Castle',
    description: [description],
    related: ['graignamanagh-bridge-at-night'],
  },
  {
    uid: 'graignamanagh-bridge-at-night',
    title: 'Graignamanagh Bridge at Night',
    label: 'Framed Photo',
    price: 24.99,
    image: '/images/products/graignamanagh-bridge.jpg',
    alt: 'Graiguenamanagh Bridge illuminated at night',
    description: [description, description],
    related: ['tinnahinch-castle-from-above'],
  },
];
