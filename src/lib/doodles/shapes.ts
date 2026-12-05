// Hand-drawn doodles: every drawing is one or more ink strokes in one uniform
// weight, with an optional soft colour fill set slightly off the line.
// Swap any of these for a Procreate export later by keeping the same name.

export type Fill = 'sky' | 'leaf' | 'tomato' | 'butter' | 'ink' | 'paper'

export type Part = {
  d: string
  /** Colour behind the line. Colour fills sit a little off the outline, like a quick brush pass. */
  fill?: Fill
  /** Draw the outline (default true). A dot is fill only. */
  stroke?: boolean
}

export type Shape = { viewBox: string; parts: Part[] }

const dot = (x: number, y: number, r: number): Part => ({
  d: `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`,
  fill: 'ink',
  stroke: false,
})

const ring = (x: number, y: number, r: number): Part => ({
  d: `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`,
})

export const SHAPES = {
  star: {
    viewBox: '0 0 48 48',
    parts: [
      {
        d: 'M24 5.5L28.6 17.2L42 17.6L31.6 26.2L35.4 39.6L24.2 32L12.6 40L16.2 26.6L5.8 18.4L19.2 17.4Z',
        fill: 'tomato',
      },
    ],
  },
  sparkle: {
    viewBox: '0 0 48 48',
    parts: [{ d: 'M24 6C25 17 31 23 42 24C31 25 25 31 24 42C23 31 17 25 6 24C17 23 23 17 24 6Z' }],
  },
  sparkleFilled: {
    viewBox: '0 0 48 48',
    parts: [
      {
        d: 'M24 6C25 17 31 23 42 24C31 25 25 31 24 42C23 31 17 25 6 24C17 23 23 17 24 6Z',
        fill: 'butter',
      },
    ],
  },
  cloud: {
    viewBox: '0 0 48 48',
    parts: [
      {
        d: 'M12 34C5 34 4 25.5 11 23.5C10.6 15.2 20.8 12 25 18C28.2 11 39.4 12.4 39 21C45.4 21.4 46 33.4 38 34Z',
        fill: 'sky',
      },
    ],
  },
  heart: {
    viewBox: '0 0 48 48',
    parts: [
      {
        d: 'M24 40C14 33 6 26 7.5 17.5C9 10.5 18.5 9.5 24 17C29.5 9.5 39 10.5 40.5 17.5C42 26 34 33 24 40Z',
      },
    ],
  },
  heartFilled: {
    viewBox: '0 0 48 48',
    parts: [
      {
        d: 'M24 40C14 33 6 26 7.5 17.5C9 10.5 18.5 9.5 24 17C29.5 9.5 39 10.5 40.5 17.5C42 26 34 33 24 40Z',
        fill: 'tomato',
      },
    ],
  },
  swirl: {
    viewBox: '0 0 48 48',
    parts: [
      {
        d: 'M5 31C9 18 22 15.5 22.5 25.5C22.8 32.5 13.4 32 15 25C16.6 18.6 28.4 17.8 32 26C34.6 32 29.8 36 27.8 31.6C25.6 26.6 35.6 19.4 43 23.6',
      },
    ],
  },
  flower: {
    viewBox: '0 0 48 48',
    parts: [
      {
        d: 'M24 21C20.4 12.4 27.6 7.6 28.2 16C33.8 9.2 40.6 16 32.2 20.2C40.4 23.6 34.6 32.4 29.2 27C30.4 35.8 21.4 36.4 22 28C14.6 33.2 9.8 25.4 18 22C11 16.2 17.8 9.8 24 21Z',
        fill: 'leaf',
      },
      ring(25, 23.2, 3.2),
    ],
  },
  leaf: {
    viewBox: '0 0 48 48',
    parts: [
      { d: 'M8 40C8 22 21.6 8.4 41 7C40.2 26 27 40 8 40Z', fill: 'leaf' },
      { d: 'M8 40C17.6 30.6 25.6 22.4 33.6 14.4' },
    ],
  },
  moon: {
    viewBox: '0 0 48 48',
    parts: [
      {
        d: 'M30 7C18 8 10 18 11 29C12 39 22 44.4 32.4 41C24 38.4 19 31 20 23C21 15 25 10 30 7Z',
        fill: 'butter',
      },
    ],
  },
  server: {
    viewBox: '0 0 48 48',
    parts: [
      { d: 'M10.4 7.6H37.8C39.6 7.6 40.6 8.8 40.6 10.6V16.4C40.6 18.2 39.4 19.2 37.6 19.2H10.2C8.4 19.2 7.4 18 7.4 16.2V10.4C7.4 8.6 8.6 7.6 10.4 7.6Z', fill: 'sky' },
      { d: 'M10.2 19.4H37.6C39.4 19.4 40.4 20.6 40.4 22.4V28.2C40.4 30 39.2 31 37.4 31H10.4C8.6 31 7.6 29.8 7.6 28V22.2C7.6 20.4 8.4 19.4 10.2 19.4Z' },
      { d: 'M10.4 31.2H37.8C39.6 31.2 40.6 32.4 40.6 34.2V40C40.6 41.8 39.4 42.8 37.6 42.8H10.2C8.4 42.8 7.4 41.6 7.4 39.8V34C7.4 32.2 8.6 31.2 10.4 31.2Z' },
      dot(13.4, 13.4, 1.5),
      dot(13.4, 25.2, 1.5),
      dot(13.4, 37, 1.5),
      { d: 'M28 13.4H35.4M28 25.2H35.4M28 37H35.4' },
    ],
  },
  database: {
    viewBox: '0 0 48 48',
    parts: [
      { d: 'M9.6 12.4C9.6 6.8 38.4 6.8 38.4 12.4C38.4 17.8 9.6 17.8 9.6 12.4Z', fill: 'butter' },
      { d: 'M9.6 12.4V35.8C9.6 41.4 38.4 41.4 38.4 35.8V12.4' },
      { d: 'M9.6 24.2C9.6 29.6 38.4 29.6 38.4 24.2' },
    ],
  },
  braces: {
    viewBox: '0 0 48 48',
    parts: [
      {
        d: 'M18 8C12 8 13 13 13 18C13 22 11.4 24 8 24C11.4 24 13 26 13 30C13 35 12 40 18 40M30 8C36 8 35 13 35 18C35 22 36.6 24 40 24C36.6 24 35 26 35 30C35 35 36 40 30 40',
      },
    ],
  },
  brush: {
    viewBox: '0 0 48 48',
    parts: [
      { d: 'M21 29.6C16.6 30.2 12.4 34.4 10 42.2C18 41.4 23.2 37.4 24.4 32.6Z', fill: 'tomato' },
      { d: 'M21 29.6L24.4 32.6' },
      { d: 'M21 29.6L37.6 6.6C39.6 4.6 43.6 8 41.6 10.2L24.4 32.6' },
    ],
  },
  plane: {
    viewBox: '0 0 48 48',
    parts: [{ d: 'M6 22.4L42 8L30.4 40.2L22.4 28.2ZM22.4 28.2L42 8M22.4 28.2L20.6 37.4L26.2 33.6' }],
  },
  crab: {
    viewBox: '0 0 48 48',
    parts: [
      { d: 'M13.4 29C13.4 22.6 34.6 22.6 34.6 29C34.6 35 13.4 35 13.4 29Z', fill: 'tomato' },
      { d: 'M20 23.6L18.8 17M28 23.6L29.2 17' },
      dot(18.6, 15.8, 1.7),
      dot(29.4, 15.8, 1.7),
      { d: 'M13.8 27C8.6 25.2 6.2 19.6 9 15.6C10 18.4 12.6 18.6 13 15.6C15.8 18.4 15.4 23.4 13.8 27Z' },
      { d: 'M34.2 27C39.4 25.2 41.8 19.6 39 15.6C38 18.4 35.4 18.6 35 15.6C32.2 18.4 32.6 23.4 34.2 27Z' },
      { d: 'M15.2 32.4L9.4 36.2M17.8 34.2L13.6 39.4M32.8 32.4L38.6 36.2M30.2 34.2L34.4 39.4' },
    ],
  },
  squiggle: {
    viewBox: '0 0 48 48',
    parts: [
      { d: 'M4 28C9 19.6 13.6 19.8 16.6 26C19.6 32.2 24 32.2 27 25C30 18.2 34.4 18.4 37 25C39.6 31.2 42.8 30.4 44 26' },
    ],
  },
  loops: {
    viewBox: '0 0 48 48',
    parts: [
      { d: 'M6 36C16 35 26 27.6 25.6 19.6C25.2 13 16.6 14.8 18.4 22C20.4 30 32.4 34.2 42 29.4' },
    ],
  },
  dots: {
    viewBox: '0 0 48 48',
    parts: [ring(13, 31, 3.4), ring(32, 15, 2.4), ring(36, 34, 1.6)],
  },
} satisfies Record<string, Shape>

export type ShapeName = keyof typeof SHAPES

// The guy on the horizon: 21, messy hair, hoodie, sitting cross-legged with a laptop.
export const GUY: Shape = {
  viewBox: '0 0 140 150',
  parts: [
    // legs, folded: each knee out to the side, shins tucked to the middle
    { d: 'M44 112.6C33.4 114.8 23.6 121.6 21.8 129.8C20.6 136 25.6 139.4 34 139.2L66 137.6' },
    { d: 'M96 112.6C106.6 114.8 116.4 121.6 118.2 129.8C119.4 136 114.4 139.4 106 139.2L74 137.6' },
    { d: 'M55.2 139.6C53 134.6 59.6 131 66 132.8C70.2 134.2 70.4 138.4 66.4 139.8Z', fill: 'paper' },
    { d: 'M84.8 139.6C87 134.6 80.4 131 74 132.8C69.8 134.2 69.6 138.4 73.6 139.8Z', fill: 'paper' },
    // hoodie
    { d: 'M65 60.6C55 61.8 44.4 66 40.4 75.8C37.2 83.8 37 94 38 104C39.6 109.4 41.6 111.6 44 112.6' },
    { d: 'M75 60.6C85 61.8 95.6 66 99.6 75.8C102.8 83.8 103 94 102 104C100.4 109.4 98.4 111.6 96 112.6' },
    { d: 'M57.6 61.6C59.8 68 64.8 71.2 70 71.2C75.2 71.2 80.2 68 82.4 61.6' },
    { d: 'M66 70.6L65.2 79.6M74 70.6L74.8 79.6' },
    { d: 'M65 55.8V61M75 55.8V61' },
    // laptop: lid seen from behind, then the base
    {
      d: 'M45.2 80H94.8C96.4 80 97.2 81 97 82.6L95.4 110H44.6L43 82.6C42.8 81 43.6 80 45.2 80Z',
      fill: 'paper',
    },
    { d: 'M40.6 110H99.4C99.4 112 98.4 113 96.4 113H43.6C41.6 113 40.6 112 40.6 110Z' },
    // a small mark on the lid: a plain circle with a sprout
    { d: 'M70 88.6C70.4 92.6 72 94.2 76 94.6C72 95 70.4 96.6 70 100.6C69.6 96.6 68 95 64 94.6C68 94.2 69.6 92.6 70 88.6Z', fill: 'butter' },
    // hands holding the lid
    { d: 'M43.4 95.6C39.4 94.6 37 98.6 38.8 101.8C40.4 104.2 43 104 44.2 102' },
    { d: 'M96.6 95.6C100.6 94.6 103 98.6 101.2 101.8C99.6 104.2 97 104 95.8 102' },
    // head
    { d: 'M55.8 36C55 48 61 56 70 56.4C79 56.8 85 49 84.6 37' },
    { d: 'M55.6 39C52.6 38 52 43.2 55.6 45M84.6 39C87.6 38 88.2 43.2 84.4 45' },
    // hair: a messy crown with a fringe
    { d: 'M54.6 38.4C52 28 56.4 18 66 16C70.6 14.8 76 15.2 79.4 17.8C84.4 21.2 87.2 28.4 85.4 38.4' },
    { d: 'M57.4 28.6C61.4 31.6 66.8 30.8 69.8 25.8C72 30 76.8 31.6 81.4 29' },
    { d: 'M64 16.4C62.8 12.8 65 10.6 67.8 11.8M74.2 15.6C75.4 12.4 78.6 12.2 79.4 15.2' },
    // face
    { d: 'M61.6 35.6C63 34.6 65.6 34.6 67 35.6M73 35.6C74.4 34.6 77 34.6 78.4 35.6' },
    dot(64.2, 40.4, 1.5),
    dot(75.8, 40.4, 1.5),
    { d: 'M66.2 47.6C68.4 49.8 71.8 49.8 73.8 47.6' },
  ],
}

// The same guy, head and shoulders, waving hello (About page portrait).
const HEAD_PARTS = GUY.parts.slice(15)
export const PORTRAIT: Shape = {
  viewBox: '30 0 104 118',
  parts: [
    { d: 'M65 60.6C55 61.8 44.4 66 40.4 75.8C38.6 80.6 37.6 92 37.4 116' },
    { d: 'M75 60.6C85 61.8 94 65 98.6 71.6' },
    { d: 'M102.4 116C102.6 104 102.2 94 101 86' },
    { d: 'M57.6 61.6C59.8 68 64.8 71.2 70 71.2C75.2 71.2 80.2 68 82.4 61.6' },
    { d: 'M66 70.6L65.2 79.6M74 70.6L74.8 79.6' },
    { d: 'M65 55.8V61M75 55.8V61' },
    // raised arm and open hand
    { d: 'M98.6 71.6C103.6 64 108 54 111 44.4M101 86C108 76 114.6 62 118.4 47.6' },
    {
      d: 'M110.4 45.4C108.4 40.6 109.4 35.2 112.6 33.4C113.2 28.8 116.6 27.4 118.6 30.4C120.4 27 124 28.2 123.8 32.2C126.6 31.6 128.4 34.2 127 37.6C125.6 42 123 46.4 118.6 48.4C115.4 49.4 112 48.2 110.4 45.4Z',
      fill: 'butter',
    },
    { d: 'M127.6 24.6L130.6 20.6M131.6 30.4L136 28.8M121.4 22L122.2 17.2' },
    ...HEAD_PARTS,
  ],
}

// A cat napping on the horizon, head on the left.
export const CAT: Shape = {
  viewBox: '0 0 112 50',
  parts: [
    { d: 'M37 40C42 27 62 24 78 27C92 30 98.4 38 96.6 47.6H14C12.4 45.6 11.8 43 12.2 40' },
    { d: 'M96.2 44.6C103.8 44.8 108.4 40.4 106.4 35.2C105.4 32.6 102 32.8 103 36' },
    {
      d: 'M12.2 40.2C9.4 33 11.2 24 18 22L17 13.8L24.2 20C27.2 19.4 30 19.8 32.2 20.8L37.4 15L37.8 24C40.4 28 40.4 35 37.2 40.4',
    },
    { d: 'M17 31C18.4 32.6 20.6 32.6 22 31M27.6 31C29 32.6 31.2 32.6 32.6 31' },
    { d: 'M23.8 35.2C24.4 36.2 25.6 36.2 26.2 35.2' },
    { d: 'M11 34.2L4.6 33.2M11 37.2L4.8 38.4' },
    { d: 'M21.6 47.6C21.6 44.2 26.2 43.2 28 45.4M30 47.6C30 44.2 34.6 43.2 36.4 45.4' },
    { d: 'M60.4 28.4C61.6 31.4 61.6 34.2 60.4 36.4M68.4 28.6C69.6 31.6 69.6 34.2 68.4 36.4' },
  ],
}

// Where each doodle sits in the hero, in % of the hero box (centre point), size in px.
// Desktop and phone get their own arrangement; a doodle left out of a list is hidden there.
export type Spot = { x: number; y: number; s: number; r?: number }
export type Placement = { name: ShapeName; desk?: Spot; phone?: Spot }

export const HERO_DOODLES: Placement[] = [
  { name: 'swirl', desk: { x: 13, y: 15, s: 60, r: -8 }, phone: { x: 11, y: 8, s: 42, r: -8 } },
  { name: 'heart', desk: { x: 23, y: 6, s: 34, r: -12 }, phone: { x: 49, y: 5, s: 26, r: -12 } },
  { name: 'cloud', desk: { x: 7, y: 37, s: 70 }, phone: { x: 30, y: 14, s: 50 } },
  { name: 'sparkle', desk: { x: 27, y: 19, s: 38 }, phone: { x: 12, y: 24, s: 28 } },
  { name: 'flower', desk: { x: 38, y: 7, s: 48, r: 8 }, phone: { x: 67, y: 12, s: 40, r: 8 } },
  { name: 'crab', desk: { x: 50, y: 5, s: 42, r: -4 } },
  { name: 'star', desk: { x: 61, y: 10, s: 48, r: 12 }, phone: { x: 88, y: 7, s: 36, r: 12 } },
  { name: 'database', desk: { x: 71, y: 5, s: 44, r: -6 }, phone: { x: 50, y: 21, s: 30, r: -6 } },
  { name: 'moon', desk: { x: 82, y: 13, s: 46, r: 10 }, phone: { x: 88, y: 24, s: 30, r: 10 } },
  { name: 'loops', desk: { x: 92, y: 30, s: 50, r: 6 } },
  { name: 'sparkleFilled', desk: { x: 77, y: 21, s: 30 }, phone: { x: 32, y: 27, s: 22 } },
  { name: 'cloud', desk: { x: 93, y: 47, s: 56 } },
  { name: 'plane', desk: { x: 85, y: 37, s: 44, r: -12 }, phone: { x: 72, y: 74, s: 34, r: -12 } },
  { name: 'braces', desk: { x: 85, y: 60, s: 40, r: -8 } },
  { name: 'heartFilled', desk: { x: 93, y: 66, s: 24, r: 10 }, phone: { x: 91, y: 71, s: 18, r: 10 } },
  { name: 'leaf', desk: { x: 15, y: 50, s: 40, r: -20 } },
  { name: 'server', desk: { x: 12, y: 62, s: 46, r: 6 }, phone: { x: 9, y: 73, s: 34, r: 6 } },
  { name: 'brush', desk: { x: 25, y: 68, s: 48, r: -10 }, phone: { x: 27, y: 76, s: 34, r: -10 } },
  { name: 'dots', desk: { x: 4, y: 17, s: 34 }, phone: { x: 52, y: 70, s: 26 } },
  { name: 'squiggle', desk: { x: 66, y: 72, s: 40, r: -4 } },
]
