// PLACEHOLDER CONTENT: sample dates and figures.
//
// Every update is about a different project and shows that project's own picture from
// src/data/projects.js. `focus` is the part of the picture to keep when it is cropped.
// `image` replaces the project's picture where an upright crop of the original is sharper.
// `ground` is how far down the cropped picture the building meets the ground, in percent.
// The picture is in colour from there up to the finished height, and black and white above.
export const updates = [
  {
    id: 1,
    date: '2026-12-12',
    project: 'The Sail',
    title: 'Podium pool cast',
    progress: 68,
    image: '/images/properties/the-sail-tall.jpg',
    focus: '50% 50%',
    ground: 100,
  },
  {
    id: 2,
    date: '2026-11-28',
    project: 'Lantern Tower',
    title: 'Finished and handed over',
    progress: 100,
    focus: '50% 50%',
    ground: 100,
  },
  {
    id: 3,
    date: '2026-11-05',
    project: 'Travertine House',
    title: 'Site cleared and marked out',
    progress: 6,
    focus: '100% 50%',
    ground: 86,
  },
]

// How far down the picture the building work has reached, in percent.
export const levelOf = ({ ground, progress }) => ground * (1 - progress / 100)
