// ROLE: the places — one row per scene: name, sky, ground, exits, where Pip stands.
// Adding a scene is adding a row here plus its hotspots; painters read the row.
export const SCENES = {
  market: {
    id: 'market',
    name: 'The Toadstool Market',
    tag: 'THE TOADSTOOL MARKET',
    sky: { top: '#3b3560', mid: '#8a6188', low: '#eaa57c', moonX: 1120, moonY: 92 },
    groundY: 470, // where the mossy floor begins
    ground: 'moss',
    pipStart: { x: 610, y: 506 },
    exits: [
      { label: 'Up to the Oak Door →', to: 'oakdoor', x: 1100, y: 420, w: 170, h: 120 },
      { label: '← Willow Stream', to: 'willow', x: 10, y: 440, w: 150, h: 90 },
    ],
  },
  willow: {
    id: 'willow',
    name: 'The Willow Stream',
    tag: 'THE WILLOW STREAM',
    sky: { top: '#33305a', mid: '#6f5a8a', low: '#d99a7e', moonX: 640, moonY: 80 },
    groundY: 470, // the near bank; the stream runs across below it
    ground: 'bank',
    pipStart: { x: 980, y: 499 }, // on the bank, not in the stream
    exits: [
      { label: 'Back to the market →', to: 'market', x: 1100, y: 420, w: 170, h: 120 },
      { label: 'Into the mill ↑', to: 'mill', x: 870, y: 172, w: 190, h: 76 },
    ],
  },
  mill: {
    id: 'mill',
    name: 'Inside the Mill',
    tag: 'INSIDE NEWT’S MILL',
    sky: { top: '#3a2a22', mid: '#5a3e2a', low: '#8c6748', moonX: 1090, moonY: 200 },
    groundY: 500, // the flour-dusted floorboards
    ground: 'planks',
    pipStart: { x: 300, y: 560 },
    exits: [
      { label: '← Back to the stream', to: 'willow', x: 10, y: 430, w: 200, h: 120 },
      { label: 'Up to the loft ↑', to: 'loft', x: 1150, y: 60, w: 120, h: 120 },
    ],
  },
  loft: {
    id: 'loft',
    name: 'The Mill Loft',
    tag: 'THE MILL LOFT',
    sky: { top: '#3a2a22', mid: '#5a3e2a', low: '#8c6748', moonX: 940, moonY: 170 },
    groundY: 500, // the loft floor, under the roof beams
    ground: 'planks',
    pipStart: { x: 1040, y: 560 },
    exits: [
      { label: '↓ Down to the mill', to: 'mill', x: 1070, y: 430, w: 200, h: 120 },
    ],
  },
  oakdoor: {
    id: 'oakdoor',
    name: 'The Old Oak Door',
    tag: 'THE OLD OAK DOOR',
    sky: { top: '#2e2b52', mid: '#6a4f7c', low: '#c98a72', moonX: 200, moonY: 90 },
    groundY: 500,
    ground: 'roots',
    pipStart: { x: 380, y: 560 },
    exits: [
      { label: '← Back to the market', to: 'market', x: 10, y: 430, w: 180, h: 120 },
      { label: 'Into the hollow ↑', to: 'hollow', x: 560, y: 120, w: 170, h: 110, needs: 'doorOpen' },
    ],
  },
  hollow: {
    id: 'hollow',
    name: 'Inside the Oak Hollow',
    tag: 'INSIDE THE OAK HOLLOW',
    sky: null, // interior: warm wood walls instead of sky
    groundY: 500,
    ground: 'floor',
    pipStart: { x: 420, y: 560 },
    exits: [
      { label: '↓ Back down to the door', to: 'oakdoor', x: 10, y: 430, w: 200, h: 120 },
      { label: 'Up to the Oak Crown ↑', to: 'crown', x: 1070, y: 430, w: 200, h: 120 },
    ],
  },
  crown: {
    id: 'crown',
    name: 'The Oak Crown',
    tag: 'THE OAK CROWN',
    sky: { top: '#1f2148', mid: '#4b3f78', low: '#b9809a', moonX: 960, moonY: 110 },
    groundY: 500, // the great branch Pip walks along
    ground: 'branch',
    pipStart: { x: 300, y: 560 },
    exits: [
      { label: '↓ Back to the hollow', to: 'hollow', x: 10, y: 430, w: 200, h: 120 },
    ],
  },
};

export const SCENE_ORDER = ['market', 'willow', 'mill', 'loft', 'oakdoor', 'hollow', 'crown'];
export const SCENE_COUNT = SCENE_ORDER.length;
