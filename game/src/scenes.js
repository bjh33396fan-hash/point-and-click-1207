// ROLE: the places — one row per scene (15) : name, sky, ground, exits, where Pip stands.
// Adding a scene is adding a row here plus its hotspots; painters read the row.
// An exit with `needs` stays shut until that flag is set and says its lockedLine.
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
      { label: 'Acorn Post Office ↑', to: 'postoffice', x: 1100, y: 300, w: 170, h: 100 },
      { label: 'Home to Mum’s burrow ↓', to: 'home', x: 900, y: 530, w: 190, h: 96 },
    ],
  },
  home: {
    id: 'home',
    name: 'Mum’s Burrow',
    tag: 'MUM’S BURROW',
    sky: { top: '#3a2418', mid: '#5a3a26', low: '#7a5034', moonX: 640, moonY: 100 }, // indoors; painted over by the burrow walls
    groundY: 500,
    ground: 'planks',
    pipStart: { x: 300, y: 572 },
    exits: [
      { label: '↑ Back to the market', to: 'market', x: 10, y: 420, w: 200, h: 120 },
    ],
  },
  postoffice: {
    id: 'postoffice',
    name: 'The Acorn Post Office',
    tag: 'THE ACORN POST OFFICE',
    sky: { top: '#3a2a22', mid: '#5a3e2a', low: '#8c6748', moonX: 110, moonY: 380 },
    groundY: 500, // the office floorboards
    ground: 'planks',
    pipStart: { x: 260, y: 570 },
    exits: [
      { label: '↓ Back to the market', to: 'market', x: 10, y: 430, w: 200, h: 120 },
    ],
  },
  pond: {
    id: 'pond',
    name: 'The Lily Pond',
    tag: 'THE LILY POND',
    sky: { top: '#2f2d58', mid: '#6a5888', low: '#d4977e', moonX: 980, moonY: 96 },
    groundY: 505, // the near bank; the pond fills the middle of the frame
    ground: 'bank',
    pipMinY: 540, // Pip keeps to the bank
    pipStart: { x: 1000, y: 570 },
    exits: [
      { label: 'Back up the stream →', to: 'willow', x: 1100, y: 500, w: 170, h: 110 },
      { label: 'Over the pads to the Bee Tree ↑', to: 'beetree', x: 500, y: 150, w: 280, h: 90, needs: 'padBridge',
        lockedLine: 'The lily pads have drifted apart — no way across the water yet.' },
    ],
  },
  beetree: {
    id: 'beetree',
    name: 'The Bee Tree',
    tag: 'THE BEE TREE',
    sky: { top: '#2b2a54', mid: '#62527e', low: '#c98a72', moonX: 200, moonY: 90 },
    groundY: 480,
    ground: 'moss',
    pipStart: { x: 300, y: 560 },
    exits: [
      { label: '↓ Back over the pads', to: 'pond', x: 10, y: 430, w: 200, h: 120 },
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
    pipMaxY: 499, // Pip keeps to the bank and never walks into the water
    exits: [
      { label: 'Back to the market →', to: 'market', x: 1100, y: 420, w: 170, h: 120 },
      { label: 'Into the mill ↑', to: 'mill', x: 870, y: 172, w: 190, h: 76 },
      { label: '← Lily Pond', to: 'pond', x: 10, y: 230, w: 150, h: 90 },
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
      { label: 'Hill Road →', to: 'hillroad', x: 1170, y: 470, w: 110, h: 110 },
      { label: 'Root Library ↓', to: 'library', x: 560, y: 536, w: 190, h: 96 },
    ],
  },
  library: {
    id: 'library',
    name: 'The Root Library',
    tag: 'THE ROOT LIBRARY',
    sky: { top: '#3a2418', mid: '#5a3a26', low: '#7a5034', moonX: 990, moonY: 96 }, // under the Oak's roots; painted over by the earth walls
    groundY: 500,
    ground: 'planks',
    pipStart: { x: 300, y: 570 },
    exits: [
      { label: '↑ Back up to the Oak Door', to: 'oakdoor', x: 10, y: 430, w: 220, h: 120 },
    ],
  },
  hillroad: {
    id: 'hillroad',
    name: 'The Hill Road',
    tag: 'THE HILL ROAD',
    sky: { top: '#2a2a50', mid: '#5f5a86', low: '#c9a0a0', moonX: 640, moonY: 90 },
    groundY: 470,
    ground: 'snow',
    pipStart: { x: 230, y: 570 },
    exits: [
      { label: '← Back to the Oak Door', to: 'oakdoor', x: 10, y: 500, w: 210, h: 110 },
      { label: 'Up to Hazel’s Nut Store ↑', to: 'nutstore', x: 1020, y: 140, w: 240, h: 90, needs: 'gateOpen',
        lockedLine: 'Hazel’s gate is frozen shut — the latch is solid ice.' },
      { label: 'Frozen Falls →', to: 'falls', x: 1110, y: 500, w: 170, h: 110 },
    ],
  },
  falls: {
    id: 'falls',
    name: 'The Frozen Falls',
    tag: 'THE FROZEN FALLS',
    sky: { top: '#1f2450', mid: '#4f5a8e', low: '#a9b6d6', moonX: 1060, moonY: 96 },
    groundY: 492, // the iced pool's snowy rim
    ground: 'snow',
    pipStart: { x: 260, y: 570 },
    exits: [
      { label: '← Back to the Hill Road', to: 'hillroad', x: 10, y: 400, w: 220, h: 100 },
    ],
  },
  nutstore: {
    id: 'nutstore',
    name: 'Hazel’s Nut Store',
    tag: 'HAZEL’S NUT STORE',
    sky: { top: '#3a2a22', mid: '#5a3e2a', low: '#8c6748', moonX: 1170, moonY: 90 },
    groundY: 500,
    ground: 'planks',
    pipStart: { x: 300, y: 570 },
    exits: [
      { label: '↓ Back to the hill road', to: 'hillroad', x: 10, y: 430, w: 200, h: 120 },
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

export const SCENE_ORDER = ['market', 'home', 'postoffice', 'willow', 'pond', 'beetree', 'mill', 'loft', 'oakdoor', 'library', 'hillroad', 'nutstore', 'falls', 'hollow', 'crown'];
export const SCENE_COUNT = SCENE_ORDER.length;
