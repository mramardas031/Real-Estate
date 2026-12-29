// PLACEHOLDER CONTENT: check every sentence against how the company really works.
export const opening = 'One team, from first plan to keys.'

// Words between *stars* are bold. The numbers beside it are `keyNumbers`
// in company.js.
export const story =
  'Most homes pass from an architect to a contractor to a sales office. Ours stay with *one team*. The people who *draw* your home also *build* it, and they are there on the day you get the *keys*.'

// Any number of steps works: the line finds its own way past them. `drawing` is optional:
// 'light', 'build' or 'keys', all in components/StepDrawing.jsx.
export const steps = [
  {
    title: 'We plan around light',
    text: 'Before we draw the outside, we place the rooms for sun, shade and views.',
    drawing: 'light',
  },
  {
    title: 'We build it ourselves',
    text: 'The team that drew the home also runs the site.',
    drawing: 'build',
  },
  {
    title: 'You see it rise',
    text: 'While the work goes on, we show you how far it has come.',
    link: { to: '/construction-updates', label: 'See construction updates' },
  },
  {
    title: 'We hand it over in person',
    text: 'You walk through with us, list what needs work, and get the keys from people you know.',
    drawing: 'keys',
  },
]
