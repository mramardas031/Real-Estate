// PLACEHOLDER CONTENT: sample dates and figures.
//
// Every update is about a different project and shows the photo that project has in the
// properties section, from src/data/projects.js. `focus` is the part of the photo to keep
// when it is cropped. `shape` is the width and height of its frame on the construction updates
// page. Any photo fits; one of the same shape shows whole.
export const updates = [
  {
    id: 1,
    date: '2026-12-12',
    project: 'The Sail',
    title: 'Podium pool cast',
    progress: 68,
    focus: '50% 45%',
    shape: '2 / 3',
  },
  {
    id: 2,
    date: '2026-11-28',
    project: 'Lantern Tower',
    title: 'Handed over',
    progress: 100,
    focus: '50% 12%',
    shape: '3 / 4',
  },
  {
    id: 3,
    date: '2026-11-05',
    project: 'Travertine House',
    title: 'Site marked out',
    progress: 6,
    focus: '45% 50%',
    shape: '1 / 1',
  },
]

const date = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
export const formatDate = (value) => date.format(new Date(value))

// The stages of a build, and how complete the work is when each one ends.
export const stages = [
  { name: 'Groundwork', until: 15 },
  { name: 'Structure', until: 70 },
  { name: 'Walls and services', until: 85 },
  { name: 'Finishes', until: 99 },
  { name: 'Handed over', until: 100 },
]

export const stageOf = (progress) => stages.find(({ until }) => progress <= until).name

// PLACEHOLDER CONTENT: what came before each update above, newest first. It is shown on the
// construction updates page. `text` belongs to the update itself, `earlier` to the ones before.
export const history = {
  'The Sail': {
    text: 'The pool on the podium is cast in one piece. It stays under water for two weeks to show any leak before the tiles go on.',
    earlier: [
      { date: '2026-10-20', title: 'Floor 27 finished', text: 'The frame is three quarters of the way up. Brickwork has started on the lowest floors.' },
      { date: '2026-08-14', title: 'First balconies in place', text: 'The curved edges are cast on site, so the line runs on from floor to floor.' },
      { date: '2026-03-02', title: 'Above the podium', text: 'The podium slab is done and the tower itself begins.' },
    ],
  },
  'Lantern Tower': {
    text: 'Families have their keys. The building team stays on call for repairs.',
    earlier: [
      { date: '2026-10-09', title: 'Homes checked with their owners', text: 'Every owner walked through with us and listed what still needed work.' },
      { date: '2026-07-21', title: 'Balconies planted', text: 'The planters are watered from the tower’s own rainwater tank.' },
    ],
  },
  'Travertine House': {
    text: 'The corners of the house are pegged out on the plot. Digging for the foundations is next.',
    earlier: [{ date: '2026-09-18', title: 'Soil tested', text: 'The results set how deep the foundations go.' }],
  },
}
