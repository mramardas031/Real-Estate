// Flat drawings of the projects, 160 by 200, standing on the lower edge. Each has walls, a
// list of [path, colour], and windows, a list of [x, y, width, height]. A project without a
// drawing of its own gets the plain one of its type.
const casper = 'fill-casper'
const dusk = 'fill-dusk'
const dove = 'fill-dove'
const white = 'fill-white'

const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`

// Rows and columns of equal windows.
const grid = (x, y, columns, rows, stepX, stepY, w, h) =>
  Array.from({ length: columns * rows }, (_, i) => [x + (i % columns) * stepX, y + Math.floor(i / columns) * stepY, w, h])

const plain = {
  Villa: {
    walls: [[box(18, 140, 124, 60), casper], [box(12, 132, 136, 8), dove]],
    windows: grid(30, 154, 3, 1, 36, 0, 26, 24),
  },
  Tower: {
    walls: [[box(48, 30, 64, 170), casper], [box(44, 24, 72, 6), dove]],
    windows: grid(57, 42, 3, 8, 17, 18, 11, 10),
  },
} // prettier-ignore

const drawings = {
  'cedar-house': {
    walls: [[box(16, 152, 112, 48), dusk], [box(44, 106, 100, 46), casper], [box(38, 100, 112, 6), dove], [box(10, 148, 124, 5), dove]],
    windows: [[54, 116, 34, 26], [94, 116, 40, 26], [28, 164, 20, 36], [58, 164, 58, 22]],
  },
  'lantern-tower': {
    walls: [
      [box(52, 34, 56, 166), casper],
      ...Array.from({ length: 8 }, (_, i) => [`M46 ${50 + i * 19}h68a3 3 0 0 1 0 6H46a3 3 0 0 1 0-6z`, white]),
      ['M60 34V20a20 14 0 0 1 40 0v14z', dusk],
    ],
    windows: [[68, 18, 24, 12], ...grid(60, 38, 3, 8, 15, 19, 10, 10)],
  },
  'meadow-house': {
    walls: [[box(8, 158, 144, 42), casper], [box(84, 122, 58, 36), white], ['M78 122l35-24 35 24z', dove], [box(4, 153, 152, 5), dove]],
    windows: [[94, 130, 16, 18], [116, 130, 16, 18], [18, 168, 40, 20], [66, 168, 22, 32], [98, 168, 42, 20]],
  },
  'onyx-tower': {
    walls: [
      [box(50, 22, 60, 72), dusk],
      [box(50, 112, 60, 88), dusk],
      [box(58, 94, 5, 18), dove],
      [box(97, 94, 5, 18), dove],
      ['M66 112a7 7 0 0 1 14 0zM80 112a8 8 0 0 1 16 0z', casper],
      [box(56, 16, 48, 6), dove],
    ],
    windows: [...grid(58, 30, 3, 4, 16, 15, 11, 9), ...grid(58, 121, 3, 5, 16, 15, 11, 9)],
  },
  'the-sail': {
    walls: [['M44 200V120C44 66 74 26 116 12v188z', casper], ['M116 12l6 4v184h-6z', dove]],
    windows: [[94, 40, 14, 9], ...grid(76, 58, 2, 2, 18, 17, 14, 9), ...grid(58, 94, 3, 6, 18, 17, 14, 9)],
  },
  'travertine-house': {
    walls: [[box(10, 160, 140, 40), white], [box(30, 124, 104, 36), casper], [box(54, 92, 64, 32), white], [box(48, 87, 76, 5), dove], [box(24, 119, 116, 5), dove], [box(6, 155, 148, 5), dove]],
    windows: [[64, 100, 44, 16], [40, 134, 24, 18], [70, 134, 24, 18], [100, 134, 24, 18], [22, 172, 22, 28], [54, 172, 38, 18], [100, 172, 38, 18]],
  },
  'bough-house': {
    walls: [
      [box(62, 124, 84, 76), casper],
      [box(56, 118, 96, 6), dove],
      [box(62, 160, 84, 4), dove],
      ['M29 200v-56h6v56z', dove],
      ['M32 92a25 25 0 0 1 22 37 18 18 0 0 1-20 27 20 20 0 0 1-25-26A25 25 0 0 1 32 92z', dusk],
    ],
    windows: [[74, 134, 26, 18], [108, 134, 26, 18], [74, 172, 18, 28], [102, 172, 34, 16]],
  },
  'slate-tower': {
    walls: [[box(36, 104, 88, 96), dove], [box(48, 60, 64, 44), casper], [box(60, 24, 40, 36), dove], [box(78, 6, 4, 18), casper]],
    windows: [...grid(67, 32, 2, 2, 15, 13, 11, 8), ...grid(56, 68, 3, 2, 18, 16, 12, 9), ...grid(46, 114, 4, 5, 19, 16, 12, 9)],
  },
  'linen-house': {
    walls: [[box(22, 126, 116, 74), white], [box(12, 116, 136, 10), casper], [box(12, 158, 136, 5), casper], ...[14, 54, 100, 140].map((x) => [box(x, 126, 6, 74), dove])],
    windows: [[26, 134, 24, 24], [66, 134, 28, 24], [112, 134, 24, 24], [26, 170, 24, 18], [68, 168, 24, 32], [112, 170, 24, 18]],
  },
  'mirror-house': {
    walls: [['M14 200V112l54 18v70z', casper], ['M146 200V112l-54 18v70z', casper], [box(68, 144, 24, 56), dusk], ['M8 104l60 20v7L8 111zM152 104l-60 20v7l60-20z', dove]],
    windows: [[24, 136, 34, 20], [24, 166, 34, 22], [102, 136, 34, 20], [102, 166, 34, 22], [74, 160, 12, 40]],
  },
  'copper-house': {
    walls: [['M22 200v-56l58-62 58 62v56z', casper], ['M80 70l68 73-7 7-61-66-61 66-7-7z', dusk], [box(110, 78, 10, 30), dove]],
    windows: [[68, 112, 24, 22], [36, 154, 26, 22], [70, 152, 20, 48], [98, 154, 26, 22]],
  },
} // prettier-ignore

// The colours are a layer of their own, which can be shown in part for a home that is still
// being built. The dotted `outline` shows the rest of it.
export default function BuildingDrawing({ slug, type, outline }) {
  const { walls, windows } = drawings[slug] ?? plain[type] ?? plain.Villa

  return (
    <>
      {outline && (
        <svg data-outline viewBox="0 0 160 200" aria-hidden="true" className="building-outline">
          {walls.map(([d]) => (
            <path key={d} d={d} />
          ))}
        </svg>
      )}
      <svg data-solid viewBox="0 0 160 200" aria-hidden="true">
        {walls.map(([d, colour]) => (
          <path key={d} d={d} className={colour} />
        ))}
        {windows.map(([x, y, width, height]) => (
          <g key={`${x} ${y}`}>
            <rect x={x} y={y} width={width} height={height} className="fill-ink/60" />
            <rect data-light x={x} y={y} width={width} height={height} className="fill-lamp" opacity="0" />
          </g>
        ))}
      </svg>
    </>
  )
}
