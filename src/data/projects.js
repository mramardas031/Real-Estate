// PLACEHOLDER CONTENT: sample projects, prices and progress. The images are
// crops of the one supplied villa picture until real project photos exist.
export const projects = [
  {
    slug: 'sample-villa-one',
    name: 'The Cantilever',
    status: 'Completed',
    type: 'Villa',
    location: 'North District',
    configurations: '4 and 5 bed villas',
    price: 'From ₹4.2 Cr',
    image: '/images/villa-upper.webp',
    alt: 'Upper floor of a villa with glowing full-height windows at sunset',
  },
  {
    slug: 'sample-villa-two',
    name: 'Poolside Court',
    status: 'Ongoing',
    type: 'Villa',
    location: 'Lake Road',
    configurations: '4 bed pool villas',
    price: 'From ₹5.1 Cr',
    image: '/images/villa-pool.webp',
    alt: 'Lit swimming pool beside a covered stone terrace',
  },
  {
    slug: 'sample-apartments',
    name: 'Garden Rooms',
    status: 'Upcoming',
    type: 'Apartment',
    location: 'West End',
    configurations: '3 bed garden apartments',
    price: 'From ₹1.8 Cr',
    image: '/images/villa-living.webp',
    alt: 'Ground-floor living room seen through sliding glass doors',
  },
]

export const filterOptions = {
  location: ['North District', 'Lake Road', 'West End'],
  type: ['Apartment', 'Villa', 'Plot', 'Commercial'],
  status: ['Upcoming', 'Ongoing', 'Completed'],
}
