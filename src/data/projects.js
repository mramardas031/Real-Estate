// PLACEHOLDER CONTENT: sample names, prices, areas and dates.
//
// TO REPLACE A PHOTO ON THE SECOND PAGE (the moving properties): save the new one over the
// old file in public/images/properties/second-page (cedar-house.webp and so on) and
// refresh. The card takes the shape of the photo and shows all of it, so any shape works.
// Make it at least 1,200 pixels tall to keep it sharp. Describe it in `photo.alt`.
//
// The other sections use `image`, straight from public/images/properties. So does the
// second page for a project without a `photo`: Bough House and Slate Tower.
//
// The files of Bough House, Slate Tower, Linen House, Mirror House and Copper House in
// public/images/properties are free Unsplash photos of real homes, standing in for our own.
//
// Villas have one `price`. Towers have a price for each home size in `homes`.
const homes = (four, five, six) => [
  { size: '4 BHK', price: four },
  { size: '5 BHK', price: five },
  { size: '6 BHK', price: six },
]

export const projects = [
  {
    slug: 'cedar-house',
    name: 'Cedar House',
    line: 'Long evenings under a cedar roof.',
    status: 'Completed',
    type: 'Villa',
    location: 'Lake Road',
    configurations: '5 BHK villa',
    area: '6,200 sq ft',
    handover: 'Ready now',
    price: '₹8.5 Cr',
    image: '/images/properties/cedar-house.webp',
    alt: 'Cedar-clad villa at dusk with a lit balcony and a wide timber deck',
    photo: {
      image: '/images/properties/second-page/cedar-house.webp',
      alt: 'Dark modern villa at dusk with lit steps climbing to glass balconies',
    },
  },
  {
    slug: 'lantern-tower',
    name: 'Lantern Tower',
    line: 'A little garden on every balcony.',
    status: 'Completed',
    type: 'Tower',
    location: 'North District',
    homes: homes('₹7 Cr', '₹8 Cr', '₹12 Cr'),
    area: '3,200 to 5,600 sq ft',
    handover: 'Ready now',
    image: '/images/properties/lantern-tower.webp',
    alt: 'Tall residential tower with planted balconies, outlined in warm light at sunset',
    photo: {
      image: '/images/properties/second-page/lantern-tower.webp',
      alt: 'Tower of softly curved floors with warm lit windows above palm trees',
    },
  },
  {
    slug: 'meadow-house',
    name: 'Meadow House',
    line: 'Sunsets across your own lawn.',
    status: 'Completed',
    type: 'Villa',
    location: 'West End',
    configurations: '5 BHK villa',
    area: '7,400 sq ft',
    handover: 'Ready now',
    price: '₹10 Cr',
    image: '/images/properties/meadow-house.webp',
    alt: 'Long two-storey villa on an open lawn at sunset',
    photo: {
      image: '/images/properties/second-page/meadow-house.webp',
      alt: 'Three-storey villa with a curved stone front and tall lit windows at sunset',
    },
  },
  {
    slug: 'onyx-tower',
    name: 'Onyx Tower',
    line: 'A garden above the city lights.',
    status: 'Completed',
    type: 'Tower',
    location: 'Lake Road',
    homes: homes('₹7.5 Cr', '₹8.75 Cr', '₹12.5 Cr'),
    area: '3,400 to 5,800 sq ft',
    handover: 'Ready now',
    image: '/images/properties/onyx-tower.webp',
    alt: 'Dark tower at night with a planted terrace cut into its middle floors',
    photo: {
      image: '/images/properties/second-page/onyx-tower.webp',
      alt: 'Twin white towers with pointed tops in front of green hills',
    },
  },
  {
    slug: 'the-sail',
    name: 'The Sail',
    line: 'Curved to catch the whole sky.',
    status: 'Ongoing',
    type: 'Tower',
    location: 'North District',
    homes: homes('₹7.75 Cr', '₹9.5 Cr', '₹13 Cr'),
    area: '3,600 to 6,000 sq ft',
    handover: 'Ready Dec 2027',
    image: '/images/properties/the-sail.webp',
    alt: 'Curved glass tower rising above palm trees at dusk',
    photo: {
      image: '/images/properties/second-page/the-sail.webp',
      alt: 'Curved, planted terraces of an apartment building seen from above at sunset',
    },
  },
  {
    slug: 'travertine-house',
    name: 'Travertine House',
    line: 'Stone steps and wide terraces.',
    status: 'Upcoming',
    type: 'Villa',
    location: 'West End',
    configurations: '6 BHK villa',
    area: '9,500 sq ft',
    handover: 'Ready Jun 2029',
    price: '₹11.75 Cr',
    image: '/images/properties/travertine-house.webp',
    alt: 'Three-storey stone villa with broad entrance steps and a curved drive',
    photo: {
      image: '/images/properties/second-page/travertine-house.webp',
      alt: 'Angular villa in white, black stone and timber with wide entrance steps',
    },
  },
  {
    slug: 'bough-house',
    name: 'Bough House',
    line: 'Built around an old tree.',
    status: 'Completed',
    type: 'Villa',
    location: 'West End',
    configurations: '5 BHK villa',
    area: '6,800 sq ft',
    handover: 'Ready now',
    price: '₹9 Cr',
    image: '/images/properties/bough-house.webp',
    alt: 'Dark timber villa wrapped around a tall tree, with its living room lit at dusk',
  },
  {
    slug: 'slate-tower',
    name: 'Slate Tower',
    line: 'Dark brick with golden windows.',
    status: 'Completed',
    type: 'Tower',
    location: 'North District',
    homes: homes('₹7.25 Cr', '₹8.25 Cr', '₹11.5 Cr'),
    area: '3,000 to 5,200 sq ft',
    handover: 'Ready now',
    image: '/images/properties/slate-tower.webp',
    alt: 'Dark brick apartment building with steel balconies, seen from below',
  },
  {
    slug: 'linen-house',
    name: 'Linen House',
    line: 'White walls, open to the garden.',
    status: 'Completed',
    type: 'Villa',
    location: 'Lake Road',
    configurations: '4 BHK villa',
    area: '6,000 sq ft',
    handover: 'Ready now',
    price: '₹9.25 Cr',
    image: '/images/properties/linen-house.webp',
    alt: 'White two-storey villa opening onto a terrace and pool',
    photo: {
      image: '/images/properties/second-page/linen-house.webp',
      alt: 'Tower of stacked glass blocks on tall columns under a cloudy evening sky',
    },
  },
  {
    slug: 'mirror-house',
    name: 'Mirror House',
    line: 'A pool as long as the terrace.',
    status: 'Upcoming',
    type: 'Villa',
    location: 'Lake Road',
    configurations: '6 BHK villa',
    area: '8,600 sq ft',
    handover: 'Ready Mar 2029',
    price: '₹11 Cr',
    image: '/images/properties/mirror-house.webp',
    alt: 'White villa with timber ceilings reflected in a long pool',
    photo: {
      image: '/images/properties/second-page/mirror-house.webp',
      alt: 'Grey two-storey villa with a tall lit stone wall and a paved front garden',
    },
  },
  {
    slug: 'copper-house',
    name: 'Copper House',
    line: 'Warm timber, cool steel.',
    status: 'Upcoming',
    type: 'Villa',
    location: 'North District',
    configurations: '5 BHK villa',
    area: '7,800 sq ft',
    handover: 'Ready Sep 2028',
    price: '₹10.5 Cr',
    image: '/images/properties/copper-house.webp',
    alt: 'Villa with a tall copper-coloured timber wall and a stepped garden path',
    photo: {
      image: '/images/properties/second-page/copper-house.webp',
      alt: 'Villa with a pale concrete upper floor resting on dark stone walls',
    },
  },
]

export const filterOptions = {
  location: ['North District', 'Lake Road', 'West End'],
  type: ['Villa', 'Tower', 'Plot', 'Commercial'],
  status: ['Upcoming', 'Ongoing', 'Completed'],
}
