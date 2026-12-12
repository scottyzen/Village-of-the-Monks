import activities from './activities';
import accommodation from './accommodation';
import drink from './drink';
import food from './food';
import nearby from './nearby';

export default [
  {
    id: 'stay',
    title: 'Where to stay',
    kicker: 'Stay by the Barrow',
    summary: 'Guesthouses, self-catering stays and places to stop for the night in and around Graig.',
    linkLabel: 'View all places to stay',
    entries: accommodation,
  },
  {
    id: 'eat',
    title: 'Where to eat',
    kicker: 'Eat and take your time',
    summary: 'Cafés, coffee stops, takeaways and places to settle in for a meal.',
    linkLabel: 'View all places to eat',
    entries: food,
  },
  {
    id: 'drink',
    title: 'Where to drink',
    kicker: 'A pint in Graig',
    summary: 'Pubs on both sides of the river, from the main street to Tinnahinch.',
    linkLabel: 'View all pubs',
    entries: drink,
  },
  {
    id: 'do',
    title: 'What to do',
    kicker: 'Make a day of it',
    summary: 'Walks, water, craft and local experiences around Graig and Tinnahinch.',
    linkLabel: 'View all things to do',
    entries: activities,
  },
  {
    id: 'nearby',
    title: 'Nearby',
    kicker: 'A little further out',
    summary: 'Good reasons to follow the river or take the road beyond town.',
    linkLabel: 'Explore nearby',
    entries: nearby,
  },
];
