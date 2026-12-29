// PLACEHOLDER CONTENT: sample names, prices, areas and dates.
//
// TO REPLACE A PHOTO ON THE SECOND PAGE (the moving properties): save the new one over the
// old file in public/images/properties/second-page (cedar-house.webp and so on) and
// refresh. The card takes the shape of the photo and shows all of it, so any shape works.
// Make it at least 1,200 pixels tall to keep it sharp. Describe it in `photo.alt`.
//
// TO REPLACE A ROOM PHOTO: save the new one over the old file in
// public/images/properties/rooms/<slug>, such as rooms/cedar-house/kitchen.webp. Upright
// photos of 1,000 by 1,250 pixels fit best. The rooms of each type are listed in `rooms`
// near the end of this file. All of them are free Unsplash photos standing in for ours.
//
// The other sections use `image`, straight from public/images/properties. So does the
// second page for a project without a `photo`: Bough House, Slate Tower and Linen House, whose second-page file shows
// a tower although it is a villa.
//
// The files of Bough House, Slate Tower, Linen House, Mirror House and Copper House in
// public/images/properties are free Unsplash photos of real homes, standing in for our own.
//
// Villas have one `price` and `carpetArea`. Towers have both for each home size in `homes`.
// Areas are in square feet. Buyers are quoted the carpet area, never the built-up area.
//
// `rera` is the project's registration number. Leave it empty until you have the real one:
// the card then says "to be added". Never put a sample number here.
//
// `units`, `floors`, `landArea` and `parking` are shown on the project pages.
// The projects page and the project pages use the same photo as the second page.
const homes = (four, five, six) => [
  { size: '4 BHK', price: four[0], carpetArea: four[1] },
  { size: '5 BHK', price: five[0], carpetArea: five[1] },
  { size: '6 BHK', price: six[0], carpetArea: six[1] },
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
    carpetArea: 4350,
    rera: '',
    units: 1,
    floors: 'G + 2',
    landArea: '9,000 sq ft',
    parking: '3 cars',
    amenities: ['Timber deck', 'Private garden', 'Home theatre'],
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
    homes: homes(['₹7 Cr', 2250], ['₹8 Cr', 2950], ['₹12 Cr', 3900]),
    rera: '',
    units: 84,
    floors: 'G + 28',
    landArea: '2.4 acres',
    parking: '2 to 3 cars per home',
    amenities: ['Planted balconies', 'Clubhouse', 'Swimming pool', 'Gym'],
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
    carpetArea: 5200,
    rera: '',
    units: 1,
    floors: 'G + 2',
    landArea: '14,000 sq ft',
    parking: '4 cars',
    amenities: ['Lawn', 'Roof terrace', 'Library'],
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
    homes: homes(['₹7.5 Cr', 2400], ['₹8.75 Cr', 3100], ['₹12.5 Cr', 4050]),
    rera: '',
    units: 96,
    floors: 'G + 32',
    landArea: '2.8 acres',
    parking: '2 to 3 cars per home',
    amenities: ['Sky garden', 'Clubhouse', 'Gym', 'Children’s play area'],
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
    homes: homes(['₹7.75 Cr', 2500], ['₹9.5 Cr', 3250], ['₹13 Cr', 4200]),
    rera: '',
    units: 108,
    floors: 'G + 36',
    landArea: '3.1 acres',
    parking: '2 to 3 cars per home',
    amenities: ['Podium pool', 'Clubhouse', 'Gym', 'Co-working rooms'],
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
    carpetArea: 6650,
    rera: '',
    units: 1,
    floors: 'G + 2',
    landArea: '16,000 sq ft',
    parking: '4 cars',
    amenities: ['Wide terraces', 'Private garden', 'Home theatre'],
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
    carpetArea: 4750,
    rera: '',
    units: 1,
    floors: 'G + 1',
    landArea: '11,000 sq ft',
    parking: '3 cars',
    amenities: ['Tree courtyard', 'Private garden', 'Study'],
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
    homes: homes(['₹7.25 Cr', 2100], ['₹8.25 Cr', 2750], ['₹11.5 Cr', 3650]),
    rera: '',
    units: 72,
    floors: 'G + 24',
    landArea: '2 acres',
    parking: '2 to 3 cars per home',
    amenities: ['Clubhouse', 'Swimming pool', 'Gym'],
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
    carpetArea: 4200,
    rera: '',
    units: 1,
    floors: 'G + 1',
    landArea: '10,000 sq ft',
    parking: '2 cars',
    amenities: ['Swimming pool', 'Terrace', 'Private garden'],
    handover: 'Ready now',
    price: '₹9.25 Cr',
    image: '/images/properties/linen-house.webp',
    alt: 'White two-storey villa opening onto a terrace and pool',
  },
  {
    slug: 'mirror-house',
    name: 'Mirror House',
    line: 'A pool as long as the terrace.',
    status: 'Upcoming',
    type: 'Villa',
    location: 'Lake Road',
    configurations: '6 BHK villa',
    carpetArea: 6000,
    rera: '',
    units: 1,
    floors: 'G + 1',
    landArea: '15,000 sq ft',
    parking: '4 cars',
    amenities: ['Long pool', 'Terrace', 'Home gym'],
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
    carpetArea: 5450,
    rera: '',
    units: 1,
    floors: 'G + 1',
    landArea: '13,000 sq ft',
    parking: '3 cars',
    amenities: ['Stepped garden', 'Terrace', 'Study'],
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

// Shown wherever prices are.
export const priceNote = 'Prices are before taxes, stamp duty and registration.'

// The lowest price of all, for "from ₹7 Cr". Every price is written like '₹8.5 Cr'.
export const startingPrice = projects
  .flatMap(({ price, homes }) => (homes ? homes.map((home) => home.price) : price))
  .reduce((low, price) => (parseFloat(price.slice(1)) < parseFloat(low.slice(1)) ? price : low))

const number = new Intl.NumberFormat('en-IN')
export const area = (squareFeet) => `${number.format(squareFeet)} sq ft`

// One size for a villa, the smallest and largest home for a tower.
export function carpetText({ carpetArea, homes }) {
  if (!homes) return `${area(carpetArea)} carpet area`
  const areas = homes.map((home) => home.carpetArea)
  return `${number.format(Math.min(...areas))} to ${area(Math.max(...areas))} carpet area`
}

// The homes a buyer can choose from: every size of a tower, or the villa itself.
export const homesOf = ({ homes, configurations, price, carpetArea }) =>
  homes ?? [{ size: configurations, price, carpetArea }]

// '₹8.5 Cr' in rupees. A crore is ten million.
export const rupees = (price) => parseFloat(price.slice(1)) * 1e7

export const photoOf = ({ photo, image, alt }) => photo ?? { image, alt }

const fileName = (words) => words.toLowerCase().replaceAll(' ', '-')

const rooms = {
  Villa: ['Garden', 'Living room', 'Kitchen', 'Dining hall', 'Bedroom'],
  Tower: ['Floor lobby', 'Living hall', 'Kitchen', 'Bedroom'],
}

// The building from outside, then its rooms.
export const photosOf = (project) => [
  { label: `The ${project.type.toLowerCase()}`, ...photoOf(project) },
  ...(rooms[project.type] ?? []).map((label) => ({
    label,
    image: `/images/properties/rooms/${project.slug}/${fileName(label)}.webp`,
    alt: `${label}, ${project.name}`,
  })),
]

// Unfinished homes can only be shown as they will look.
export const statusText = ({ status }) => (status === 'Completed' ? status : `${status}, artist’s impression`)

const statusOrder = ['Completed', 'Ongoing', 'Upcoming']
export const projectsByStatus = projects.toSorted(
  (a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status),
)

// Only choices that at least one project has.
const inUse = (key, order) => order.filter((option) => projects.some((project) => project[key] === option))

export const filterOptions = {
  location: [...new Set(projects.map(({ location }) => location))].toSorted(),
  type: inUse('type', ['Villa', 'Tower', 'Plot', 'Commercial']),
  status: inUse('status', ['Upcoming', 'Ongoing', 'Completed']),
}
