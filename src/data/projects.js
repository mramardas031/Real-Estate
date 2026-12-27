// PLACEHOLDER CONTENT: sample names, prices, areas and dates.
//
// To change a photo: put it in public/images/properties, set `image` to its path
// and describe it in `alt`. Save it at 1400 x 1344 pixels, the ratio in bandShape,
// and an open band shows all of it. On phones, towers show the middle of the photo.
// Projects under construction also need `stands`: how far down the photo the roof
// and the ground are, in percent, so the progress section can fill the building.
// Villas have one `price`. Towers list a price for each home size in `homes`.
const towerHomes = [
  { size: '4 BHK', price: '₹7 Cr' },
  { size: '5 BHK', price: '₹8 Cr' },
  { size: '6 BHK', price: '₹12 Cr' },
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
    price: '₹8 Cr',
    image: '/images/properties/cedar-house.webp',
    alt: 'Cedar-clad villa at dusk with a lit balcony and a wide timber deck',
  },
  {
    slug: 'lantern-tower',
    name: 'Lantern Tower',
    line: 'A little garden on every balcony.',
    status: 'Completed',
    type: 'Tower',
    location: 'North District',
    homes: towerHomes,
    area: '3,200 to 5,600 sq ft',
    handover: 'Ready now',
    image: '/images/properties/lantern-tower.webp',
    alt: 'Tall residential tower with planted balconies, outlined in warm light at sunset',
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
  },
  {
    slug: 'onyx-tower',
    name: 'Onyx Tower',
    line: 'A garden above the city lights.',
    status: 'Completed',
    type: 'Tower',
    location: 'Lake Road',
    homes: towerHomes,
    area: '3,400 to 5,800 sq ft',
    handover: 'Ready now',
    image: '/images/properties/onyx-tower.webp',
    alt: 'Dark tower at night with a planted terrace cut into its middle floors',
  },
  {
    slug: 'the-sail',
    name: 'The Sail',
    line: 'Curved to catch the whole sky.',
    status: 'Ongoing',
    type: 'Tower',
    location: 'North District',
    homes: towerHomes,
    area: '3,600 to 6,000 sq ft',
    handover: 'Ready Dec 2027',
    image: '/images/properties/the-sail.webp',
    stands: { top: 9, ground: 93 },
    alt: 'Curved glass tower rising above palm trees at dusk',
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
    price: '₹12 Cr',
    image: '/images/properties/travertine-house.webp',
    stands: { top: 12, ground: 84 },
    alt: 'Three-storey stone villa with broad entrance steps and a curved drive',
  },
]

// The size and proportions of the property bands on the home page.
export const bandShape = {
  height: 'clamp(30rem, min(100svh - 19.5rem, 40vw), 64rem)', // on wide screens the row fills the section
  photoRatio: 1.04, // width / height of the photos, and so of an open band
  cardRatio: 0.64, // width / height of each card on phones and tablets
}

export const filterOptions = {
  location: ['North District', 'Lake Road', 'West End'],
  type: ['Villa', 'Tower', 'Plot', 'Commercial'],
  status: ['Upcoming', 'Ongoing', 'Completed'],
}
