// ROLE: constants for ACORN POST — canvas size, palette, timing.
// A hand-drawn point and click game in a mouse-sized wood: Pip the courier
// mouse must wake the Old Oak's music box before the first snow seals the
// burrows at midnight. It is Pip's first winter carrying Mum's old satchel.
// 15 scenes, data tables carry the rest.
export const W = 1280;
export const H = 720;
export const HUD_H = 84; // inventory strip height at the bottom
export const SCENE_H = H - HUD_H;

// Storybook palette: plum dusk over a mossy wood, warm toadstool reds.
export const PAL = {
  paper: '#f4ead4',
  ink: '#2b2122',
  skyTop: '#3b3560',
  skyMid: '#7a5c86',
  skyLow: '#e3a27a',
  moss: '#5f7a3c',
  mossDark: '#3f5a2a',
  mossLight: '#8aa24e',
  soil: '#6b4a32',
  bark: '#6a4b35',
  barkDark: '#4a3324',
  barkLight: '#8c6748',
  capRed: '#c8463a',
  capDark: '#9a2f28',
  stem: '#efe2c4',
  puddle: '#5b7f98',
  glowWarm: '#ffc65a',
  glowHot: '#fff0b8',
  snow: '#f7f6f0',
  uiPanel: '#f8efda',
  uiEdge: '#2b2122',
  accent: '#b8402f',
  good: '#4a7a3a',
};

export const SNOW_MINUTES = 205; // the first snow falls when this hits 0 (state.js starts the clock here too)
export const SHOT_W = 1280;
export const SHOT_H = 720;
