// The three Mothlight Harbor scenes and their seven shifts each.
// A difference is data: where it sits, how generous its tap radius is, and
// what changed. Painters read the same ids to draw the right-hand panel.

export const LEVELS = [
  {
    id: 'harbor',
    name: 'Harbor Night Market',
    place: 'Level 1 · the pier at dusk',
    time: 240,
    hints: 3,
    intro: 'The market lamps are lit and the tide is turning. Seven things on the right pier are not as they were.',
    diffs: [
      { id: 'moon', x: 478, y: 58, r: 34, label: 'The moon filled in' },
      { id: 'beacon', x: 74, y: 104, r: 30, label: 'The lighthouse lamp turned green' },
      { id: 'lantern', x: 196, y: 138, r: 34, label: 'The great lantern changed colour' },
      { id: 'sail', x: 414, y: 196, r: 38, label: 'The sail number changed' },
      { id: 'sign', x: 292, y: 302, r: 36, label: 'The tea stall sells pie now' },
      { id: 'cat', x: 104, y: 336, r: 34, label: 'The pier cat wandered off' },
      { id: 'buoy', x: 128, y: 290, r: 32, label: 'The red buoy drifted away' },
    ],
  },
  {
    id: 'loft',
    name: "The Clockmaker's Loft",
    place: 'Level 2 · above the market',
    time: 210,
    hints: 3,
    intro: 'Every clock in the loft agrees — except the ones that were touched. Seven shifts hide among the gears.',
    diffs: [
      { id: 'grandfather', x: 486, y: 140, r: 42, label: 'The tall clock tells a new time' },
      { id: 'shelfclock', x: 322, y: 96, r: 34, label: 'A shelf clock is missing' },
      { id: 'gear', x: 308, y: 182, r: 40, label: 'The wall gear turned copper' },
      { id: 'curtain', x: 70, y: 196, r: 36, label: 'The left curtain was drawn' },
      { id: 'book', x: 130, y: 260, r: 30, label: 'One book changed its coat' },
      { id: 'cup', x: 356, y: 306, r: 32, label: 'A teacup vanished from the bench' },
      { id: 'calendar', x: 428, y: 262, r: 32, label: 'The calendar skipped a day' },
    ],
  },
  {
    id: 'glasshouse',
    name: 'The Glasshouse Observatory',
    place: 'Level 3 · under the dome',
    time: 180,
    hints: 2,
    intro: 'Moths, lilies and a brass telescope under glass. The last seven shifts are the quietest of all.',
    diffs: [
      { id: 'planet', x: 452, y: 74, r: 36, label: 'The ringed planet lost its ring' },
      { id: 'telescope', x: 330, y: 236, r: 46, label: 'The telescope swung around' },
      { id: 'fern', x: 96, y: 152, r: 38, label: 'A hanging fern is gone' },
      { id: 'moth', x: 210, y: 168, r: 32, label: 'The great moth changed wings' },
      { id: 'lily', x: 140, y: 348, r: 34, label: 'The pink lily turned white' },
      { id: 'can', x: 462, y: 348, r: 34, label: 'The watering can changed colour' },
      { id: 'book', x: 262, y: 356, r: 34, label: 'The star atlas was closed' },
    ],
  },
];
