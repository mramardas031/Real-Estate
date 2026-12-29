// The Buyer's Guide. General information about buying a home in India. Have a lawyer read it
// before launch, and again when the rules change.
export const chapters = [
  {
    id: 'registration',
    title: 'Look up the registration',
    paragraphs: [
      'Most new projects must be registered with the state’s real estate authority, known as RERA, before anyone can advertise or sell a home in them. Every registered project has a number.',
      'Type that number into the authority’s own website. You will see the approved plans, the promised completion date and the progress reported so far. Compare them with what you were told.',
    ],
    ask: 'What is the RERA number, and what completion date is registered?',
  },
  {
    id: 'title',
    title: 'Check who owns the land',
    paragraphs: [
      'The title deed shows who owns the land. An encumbrance certificate shows whether there are loans or claims registered against it. If the builder does not own the land, ask for the agreement that allows them to build on it.',
      'Have your own lawyer read these papers, not one the seller recommends.',
    ],
    ask: 'Can my lawyer have copies of the title deed and the encumbrance certificate?',
  },
  {
    id: 'area',
    title: 'Compare carpet area',
    paragraphs: [
      'Two homes sold as the same size can be very different inside. Carpet area is the floor you can use within your own walls, and by law it is the area a registered project must state.',
      'Built-up and super built-up area add things you share or cannot stand on. Ask for the carpet area of each home, then compare prices on that.',
    ],
    ask: 'What is the carpet area, and what else is counted in the price?',
    diagram: true,
  },
  {
    id: 'agreement',
    title: 'Read the agreement before you pay',
    paragraphs: [
      'The agreement for sale sets out the price, the payment dates, the handover date and what happens if either side is late. Ask for a copy early and take it home.',
      'Under the RERA Act, a builder may not take more than 10% of the price before this agreement is signed and registered.',
    ],
    ask: 'May I have the draft agreement before I pay a booking amount?',
  },
  {
    id: 'payments',
    title: 'Tie payments to the work',
    paragraphs: [
      'In a home still being built, each payment should follow a finished stage, such as the foundations or your own floor. Then you never pay far ahead of the work.',
      'Plan for the costs outside the price: stamp duty, registration, GST on a home that is not yet complete, legal fees and the maintenance deposit. For homes of ₹50 lakh or more, the buyer also deducts 1% tax from the payments and deposits it with the government.',
    ],
    ask: 'Which stage of the work does each payment follow?',
  },
  {
    id: 'handover',
    title: 'Walk through before you take the keys',
    paragraphs: [
      'Ask for the occupancy certificate. It is the local authority’s confirmation that the building is fit to live in.',
      'Then go through the home by daylight. Run every tap, open every window, and write down what needs work. The RERA Act makes the builder repair structural defects reported within five years of handover, at no charge.',
    ],
    ask: 'Is the occupancy certificate issued, and who do I call about repairs?',
  },
]

// Papers to collect before signing. The ids are saved in the visitor's browser, so keep
// them when changing the words.
export const papers = [
  { id: 'rera', name: 'RERA registration number', text: 'Checked on the authority’s website' },
  { id: 'deed', name: 'Title deed', text: 'Read by your own lawyer' },
  { id: 'encumbrance', name: 'Encumbrance certificate', text: 'No loans or claims you were not told about' },
  { id: 'plans', name: 'Approved building plans', text: 'The same as the plan you were shown' },
  { id: 'area', name: 'Carpet area in writing', text: 'For your own home, not an average' },
  { id: 'agreement', name: 'Draft agreement for sale', text: 'With the handover date filled in' },
  { id: 'payments', name: 'Payment schedule', text: 'Every payment follows a finished stage' },
  { id: 'occupancy', name: 'Occupancy certificate', text: 'For a home that is ready now' },
]

export const guideNote =
  'This guide is general information, not legal advice. Rules and charges differ from state to state and change over time, so check them with a lawyer before you sign.'
