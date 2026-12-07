// ROLE: pointing and keys — hit-testing for hotspots, exits and inventory slots,
// mouse position, and keyboard shortcuts (Tab shows every hotspot, digits pick
// an item, Esc closes dialogue). No game rules here; main.js decides actions.
import { hotspotsFor, hotspotVisible } from './hotspots.js';
import { slotRect, SATCHEL_SLOTS } from './items.js';
import { SCENES } from './scenes.js';
import { choiceRect } from './ui.js';

export function makeMouse() {
  return { x: 0, y: 0, inside: false };
}

export function pointInHotspot(h, x, y) {
  const s = h.shape;
  if (s.type === 'ellipse') {
    const dx = (x - s.x) / s.rx;
    const dy = (y - s.y) / s.ry;
    return dx * dx + dy * dy <= 1;
  }
  return x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h;
}

// Topmost visible hotspot under the pointer, or null.
export function hotspotAt(state, x, y) {
  const list = hotspotsFor(state.scene).filter((h) => hotspotVisible(h, state.flags));
  for (let i = list.length - 1; i >= 0; i--) {
    if (pointInHotspot(list[i], x, y)) return list[i];
  }
  return null;
}

// An exit arrow under the pointer, or null. Locked exits (needs flag) still
// show, so the player learns what opens them.
export function exitAt(state, x, y) {
  const scene = SCENES[state.scene];
  for (const e of scene.exits) {
    if (x >= e.x && x <= e.x + e.w && y >= e.y && y <= e.y + e.h) return e;
  }
  return null;
}

// Inventory slot index under the pointer, or -1.
export function slotAt(state, x, y) {
  for (let i = 0; i < Math.max(state.inventory.length, SATCHEL_SLOTS); i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return -1;
}

// Dialogue choice index under the pointer, or -1.
export function dialogueChoiceAt(state, x, y) {
  const d = state.dialogue;
  if (!d) return -1;
  for (let i = 0; i < d.choices.length; i++) {
    const r = choiceRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return -1;
}

// Keyboard: Tab toggles "show all hotspots", digits select inventory, Esc closes.
export function handleKey(state, key, showHotspots) {
  if (key === 'Tab') {
    showHotspots.value = !showHotspots.value;
    return true;
  }
  if (key === 'Escape') {
    if (state.dialogue) { state.dialogue = null; return true; }
    if (state.selected) { state.selected = null; return true; }
    return false;
  }
  const n = parseInt(key, 10);
  if (n >= 1 && n <= state.inventory.length) {
    const id = state.inventory[n - 1];
    state.selected = state.selected === id ? null : id;
    return true;
  }
  return false;
}
