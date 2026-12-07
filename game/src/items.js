// ROLE: the things Pip carries — one row per item: name, icon drawing, blurb.
// 32 items. The satchel strip shows each item's icon and name. Pip starts
// with five letters (magpie, Mrs Beetle, Newt, Queen Clover, Hazel), finds a
// sixth in a bottle on the Lily Pond, and the Oak parcel waits in the Acorn
// Post box; delivering them earns the pin, the crank, Newt's cider, a wax
// candle and a walnut. Five
// kindnesses (cider for Bramble, a snowdrop for Mrs Beetle, Hoot's scarf, nettle tea to wake Grandad Newt,
// lost mittens for Queen Clover) unlock the best ending; three secrets (a
// honey cake for Sheldon, a mill chestnut for Bramble, a candle in the Oak's
// knot-hole) unlock the hidden one. Salt, a reed, a glowcap and a stamp open
// the new ways; at the Frozen Falls, Tumble the mole's lost spectacles earn
// his ice chime; in the Root Library, Inkwell's lost quill earns Mum's page
// for the Book of the Wood; and the wood's kindling for Mum's cold hearth
// earns Mum's own brass seal, to press under Pip's page. Everything is earned from the story, not combined blindly.
import { inkLine, inkShape, mulberry32 } from './ink.js';
import { PAL } from './config.js';

export const ITEMS = {
  oil: {
    id: 'oil', name: 'Hazel oil', uses: 1,
    blurb: 'A thimble of warm hazel oil. Dry cogs drink it.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      // A thimble with an oil drop above it.
      inkShape(ctx, [[-11, 14], [11, 14], [8, -8], [-8, -8]], rnd, '#c9a24a', PAL.ink, 1, 2);
      ctx.fillStyle = PAL.ink;
      for (const [dx, dy] of [[-4, 0], [2, 4], [4, -3], [-2, 8]]) {
        ctx.beginPath(); ctx.arc(dx, dy, 1.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#e0b440';
      ctx.beginPath(); ctx.moveTo(0, -22); ctx.quadraticCurveTo(7, -12, 0, -10); ctx.quadraticCurveTo(-7, -12, 0, -22); ctx.fill();
      ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.restore();
    },
  },
  pin: {
    id: 'pin', name: 'Silver pin', uses: 1,
    blurb: 'Thin and bright — just the size of a music-box tooth.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.strokeStyle = '#7d8a96'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      inkLine(ctx, [[-14, 14], [12, -12]], rnd, 0.6);
      ctx.fillStyle = '#dfe6ee'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(13, -13, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(11.5, -14.5, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    },
  },
  key: {
    id: 'key', name: 'Button key', uses: 1,
    blurb: 'A brass coat button filed into a key. It fits the oak door.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.fillStyle = '#c9a24a'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(-6, 0, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = PAL.ink;
      for (const [dx, dy] of [[-9, -3], [-3, -3], [-9, 3], [-3, 3]]) {
        ctx.beginPath(); ctx.arc(dx, dy, 1.4, 0, Math.PI * 2); ctx.fill();
      }
      inkLine(ctx, [[3, 0], [17, 0]], rnd, 0.6);
      inkLine(ctx, [[13, 0], [13, 6]], rnd, 0.6);
      inkLine(ctx, [[17, 0], [17, 6]], rnd, 0.6);
      ctx.restore();
    },
  },
  letterMagpie: {
    id: 'letterMagpie', name: 'To: Magpie', uses: 1,
    blurb: 'Pip’s first delivery tonight. Sealed with a blob of pine resin.',
    draw(ctx, x, y, s, rnd) { drawLetter(ctx, x, y, s, rnd, '#2f3e5c'); },
  },
  letterBeetle: {
    id: 'letterBeetle', name: 'To: Beetle', uses: 1,
    blurb: 'A letter for Mrs Beetle at the Old Oak. It rattles — something brass inside? No: she will have something for you.',
    draw(ctx, x, y, s, rnd) { drawLetter(ctx, x, y, s, rnd, '#2f6a3a'); },
  },
  crank: {
    id: 'crank', name: 'Old crank', uses: 1,
    blurb: 'Mrs Beetle’s brass winding crank. Every music box needs winding.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8;
      inkShape(ctx, [[-14, -4], [6, -4], [6, 3], [-14, 3]], rnd, '#c9a24a', PAL.ink, 0.5, 1.8);
      inkShape(ctx, [[2, -4], [8, -4], [8, 14], [2, 14]], rnd, '#c9a24a', PAL.ink, 0.5, 1.8);
      ctx.fillStyle = '#8c4a2f';
      ctx.beginPath(); ctx.ellipse(5, 17, 5, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e3b341';
      ctx.beginPath(); ctx.arc(-14, 0, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    },
  },
  letterNewt: {
    id: 'letterNewt', name: 'To: Newt', uses: 1,
    blurb: 'A letter for Newt the miller, down at the Willow Stream. Smells of flour.',
    draw(ctx, x, y, s, rnd) { drawLetter(ctx, x, y, s, rnd, '#8c4a2f'); },
  },
  cup: {
    id: 'cup', name: 'Cider cup', uses: 1,
    blurb: 'An acorn cup of warm apple cider from Newt — “for Bramble, with thanks.”',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      inkShape(ctx, [[-13, -4], [13, -4], [9, 12], [-9, 12]], rnd, '#a8743f', PAL.ink, 0.6, 1.8);
      ctx.fillStyle = '#6a4b35';
      ctx.beginPath(); ctx.ellipse(0, -6, 15, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = '#e3a33a';
      ctx.beginPath(); ctx.ellipse(0, -6, 10, 3.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 1.5;
      inkLine(ctx, [[-3, -12], [-1, -20]], rnd, 0.8);
      inkLine(ctx, [[4, -12], [6, -19]], rnd, 0.8);
      ctx.restore();
    },
  },
  snowdrop: {
    id: 'snowdrop', name: 'Snowdrop', uses: 1,
    blurb: 'The first snowdrop of the year, from the stream bank. Mrs Beetle loves them.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.strokeStyle = '#4a7a3a'; ctx.lineWidth = 2.5;
      inkLine(ctx, [[0, 16], [0, -6], [6, -12]], rnd, 0.4);
      ctx.fillStyle = '#4a7a3a';
      ctx.beginPath(); ctx.ellipse(-5, 8, 3, 9, -0.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fbfaf4'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
      for (const a of [-0.5, 0, 0.5]) {
        ctx.beginPath(); ctx.ellipse(7 + Math.sin(a) * 6, -4, 3.5, 8, a, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    },
  },
  tea: {
    id: 'tea', name: 'Nettle tea', uses: 1,
    blurb: 'Miss Thimble’s strong nettle tea, in an acorn cup. “Strong enough to wake a newt who sleeps through snow.”',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      inkShape(ctx, [[-12, -4], [12, -4], [9, 10], [-9, 10]], rnd, '#b88a5a', PAL.ink, 0.4, 1.8);
      ctx.fillStyle = '#6f8a3a'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(0, -4, 12, 3.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(14, 3, 5, -Math.PI / 2, Math.PI / 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      inkLine(ctx, [[-3, -9], [-5, -16], [-2, -22]], rnd, 0.5);
      inkLine(ctx, [[4, -9], [2, -16], [5, -22]], rnd, 0.5);
      ctx.restore();
    },
  },
  chestnut: {
    id: 'chestnut', name: 'Roast chestnut', uses: 1,
    blurb: 'A roast chestnut from Newt’s stove, too hot to hold for long. Bramble’s paws are always cold.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.fillStyle = '#7a3e1e'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-12, 6); ctx.quadraticCurveTo(-14, -10, 0, -12); ctx.quadraticCurveTo(14, -10, 12, 6); ctx.quadraticCurveTo(0, 10, -12, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e6c08a';
      ctx.beginPath(); ctx.ellipse(0, 5, 10, 3.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 1.5;
      inkLine(ctx, [[-4, -14], [-6, -20], [-3, -25]], rnd, 0.5);
      inkLine(ctx, [[4, -14], [2, -20], [5, -25]], rnd, 0.5);
      ctx.restore();
    },
  },
  cake: {
    id: 'cake', name: 'Honey cake', uses: 1,
    blurb: 'A honey cake from Mrs Crumb, still warm. “Somebody up the cap looks hungry.”',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      inkShape(ctx, [[-14, 8], [14, 8], [12, -4], [-12, -4]], rnd, '#d9a23a', PAL.ink, 0.4, 1.8);
      ctx.fillStyle = '#f2d27a'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, -4, 12, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#c23a2e';
      ctx.beginPath(); ctx.arc(0, -9, 3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    },
  },
  scarf: {
    id: 'scarf', name: 'Red scarf', uses: 1,
    blurb: 'Hoot the owl’s red scarf, borrowed by Mrs Beetle in spring. Frosty.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      inkShape(ctx, [[-16, -8], [16, -10], [14, -2], [-14, 0]], rnd, '#c23a2e', PAL.ink, 0.4, 1.8);
      inkShape(ctx, [[6, -4], [14, -4], [10, 16], [2, 16]], rnd, '#c23a2e', PAL.ink, 0.4, 1.8);
      ctx.strokeStyle = '#f3e6c6'; ctx.lineWidth = 1.5;
      inkLine(ctx, [[-8, -6], [-8, -1]], rnd, 0.1);
      inkLine(ctx, [[0, -7], [0, -2]], rnd, 0.1);
      inkLine(ctx, [[3, 12], [10, 12]], rnd, 0.1);
      ctx.restore();
    },
  },
  letterBee: {
    id: 'letterBee', name: 'To: Q. Clover', uses: 1,
    blurb: 'A letter for Queen Clover at the Bee Tree, across the Lily Pond. It smells faintly of honey.',
    draw(ctx, x, y, s, rnd) { drawLetter(ctx, x, y, s, rnd, '#c9902a'); },
  },
  letterHazel: {
    id: 'letterHazel', name: 'To: Hazel', uses: 1,
    blurb: 'A letter for Hazel the squirrel, up the hill road. From her brother Filbert, by the paw-writing.',
    draw(ctx, x, y, s, rnd) { drawLetter(ctx, x, y, s, rnd, '#7a2e22'); },
  },
  bottle: {
    id: 'bottle', name: 'Bottle letter', uses: 1,
    blurb: 'A letter in a bottle, for “Captain Newt, the Mill Loft” — Grandad Newt, the old sailor.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.5);
      inkShape(ctx, [[-16, -7], [8, -8], [16, -3], [16, 3], [8, 8], [-16, 7]], rnd, 'rgba(150,200,170,0.9)', PAL.ink, 0.3, 1.8);
      inkShape(ctx, [[16, -3], [22, -3], [22, 3], [16, 3]], rnd, '#a8743f', PAL.ink, 0.1, 1.4);
      inkShape(ctx, [[-11, -4], [5, -4], [5, 4], [-11, 4]], rnd, '#f3e6c6', PAL.ink, 0.1, 1);
      ctx.restore();
    },
  },
  mittens: {
    id: 'mittens', name: 'Tiny mittens', uses: 1,
    blurb: 'From lost property, labelled “Q. CLOVER, THE BEE TREE”. Knitted for six little feet.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      for (const mx of [-7, 8]) {
        inkShape(ctx, [[mx - 7, 14], [mx - 9, -4], [mx, -12], [mx + 8, -4], [mx + 7, 14]], rnd, '#d9822b', PAL.ink, 0.3, 1.6);
        ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = 1.5; inkLine(ctx, [[mx - 6, 8], [mx + 6, 8]], rnd, 0);
      }
      ctx.restore();
    },
  },
  stamp: {
    id: 'stamp', name: 'Snow stamp', uses: 1,
    blurb: 'The post office’s snowflake stamp. Franked post may travel on the first-snow night.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      inkShape(ctx, [[-10, 14], [10, 14], [7, -2], [-7, -2]], rnd, '#8c4a2f', PAL.ink, 0.3, 1.8);
      ctx.fillStyle = '#c8463a'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, -10, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = 1.4;
      for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; inkLine(ctx, [[-Math.cos(a) * 5, -10 - Math.sin(a) * 5], [Math.cos(a) * 5, -10 + Math.sin(a) * 5]], rnd, 0); }
      ctx.restore();
    },
  },
  salt: {
    id: 'salt', name: 'Road salt', uses: 1,
    blurb: 'A pinch of road salt in a twist of paper. Salt eats ice.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      inkShape(ctx, [[-12, 12], [12, 12], [8, -6], [0, -14], [-8, -6]], rnd, '#f3e6c6', PAL.ink, 0.4, 1.8);
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 0.8;
      for (const [dx, dy] of [[-4, 4], [2, 6], [5, 0], [-2, -2]]) { ctx.fillRect(dx, dy, 3, 3); ctx.strokeRect(dx, dy, 3, 3); }
      ctx.restore();
    },
  },
  berries: {
    id: 'berries', name: 'Rowan berries', uses: 1,
    blurb: 'A sprig of rowan berries, red and round as buttons.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.strokeStyle = '#3f5a2a'; ctx.lineWidth = 2; inkLine(ctx, [[-12, -12], [0, -2], [10, 10]], rnd, 0.2);
      ctx.fillStyle = '#c8302a'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4;
      for (const [dx, dy] of [[-6, 2], [2, 4], [-1, -6], [8, -2], [5, 10], [-8, 10]]) { ctx.beginPath(); ctx.arc(dx, dy, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      ctx.restore();
    },
  },
  reed: {
    id: 'reed', name: 'Hollow reed', uses: 1,
    blurb: 'A long hollow reed. Good for poling things across water.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.strokeStyle = '#6f8a3a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      inkLine(ctx, [[-18, 14], [16, -14]], rnd, 0.3);
      ctx.fillStyle = '#7a4a2e'; ctx.beginPath(); ctx.ellipse(14, -12, 4, 8, 0.9, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    },
  },
  glowcap: {
    id: 'glowcap', name: 'Glowcap', uses: 1,
    blurb: 'A blue-green glowcap from the pond bank. It will glow all night in any lamp.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.fillStyle = 'rgba(155,231,216,0.45)'; ctx.beginPath(); ctx.arc(0, -4, 17, 0, Math.PI * 2); ctx.fill();
      inkShape(ctx, [[-4, 14], [4, 14], [3, -2], [-3, -2]], rnd, PAL.stem, PAL.ink, 0.2, 1.6);
      ctx.fillStyle = '#b8f3e6'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(0, -2, 13, 10, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    },
  },
  specs: {
    id: 'specs', name: 'Spectacles', uses: 1,
    blurb: 'Round brass spectacles, found in a snowbank by the Frozen Falls. Somebody is squinting.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 3;
      for (const ex of [-9, 9]) { ctx.beginPath(); ctx.arc(ex, 0, 8, 0, Math.PI * 2); ctx.stroke(); }
      ctx.fillStyle = 'rgba(200,230,250,0.6)';
      for (const ex of [-9, 9]) { ctx.beginPath(); ctx.arc(ex, 0, 6.5, 0, Math.PI * 2); ctx.fill(); }
      ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
      inkLine(ctx, [[-1, 0], [1, 0]], rnd, 0.1);
      inkLine(ctx, [[-17, -2], [-22, -6]], rnd, 0.1); inkLine(ctx, [[17, -2], [22, -6]], rnd, 0.1);
      ctx.restore();
    },
  },
  chime: {
    id: 'chime', name: 'Ice chime', uses: 1,
    blurb: 'Five icicles on a twig, cut by Tumble the mole. They ring like little bells.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
      inkLine(ctx, [[-16, -12], [16, -12]], rnd, 0.2);
      for (let i = 0; i < 5; i++) {
        const cx = -12 + i * 6;
        inkShape(ctx, [[cx - 2, -10], [cx + 2, -10], [cx + 1, 4 + i * 3], [cx - 1, 4 + i * 3]], rnd, '#d6ecf8', PAL.ink, 0.1, 1.2);
      }
      ctx.restore();
    },
  },
  candle: {
    id: 'candle', name: 'Wax candle', uses: 1,
    blurb: 'Queen Clover’s beeswax candle: “Set it where the whole wood can see the Oak is awake.”',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      inkShape(ctx, [[-6, 14], [6, 14], [5, -6], [-5, -6]], rnd, '#f3dc8a', PAL.ink, 0.2, 1.6);
      ctx.fillStyle = '#ffb63d'; ctx.beginPath(); ctx.moveTo(0, -20); ctx.quadraticCurveTo(7, -10, 0, -7); ctx.quadraticCurveTo(-7, -10, 0, -20); ctx.fill();
      ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.restore();
    },
  },
  honeypot: {
    id: 'honeypot', name: 'Honey pot', uses: 1,
    blurb: 'A pot of Bee Tree honey from Queen Clover: “For the feast after the song.”',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      inkShape(ctx, [[-12, 14], [12, 14], [14, -4], [-14, -4]], rnd, '#e3a52a', PAL.ink, 0.4, 1.8);
      inkShape(ctx, [[-15, -4], [15, -4], [13, -12], [-13, -12]], rnd, '#f3e6c6', PAL.ink, 0.3, 1.6);
      ctx.fillStyle = '#e3a52a'; ctx.beginPath(); ctx.roundRect(4, -6, 4, 10, 2); ctx.fill();
      ctx.restore();
    },
  },
  walnut: {
    id: 'walnut', name: 'Walnut', uses: 1,
    blurb: 'Hazel’s finest walnut: “For Mr Beetle’s winter larder — he always asks.”',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.fillStyle = '#a8743f'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(0, 0, 14, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#6a4b35'; ctx.lineWidth = 1.4;
      inkLine(ctx, [[0, -12], [0, 12]], rnd, 0.8);
      inkLine(ctx, [[-8, -6], [-5, 6]], rnd, 0.6); inkLine(ctx, [[8, -6], [5, 6]], rnd, 0.6);
      ctx.restore();
    },
  },
  quill: {
    id: 'quill', name: 'Feather quill', uses: 1,
    blurb: 'A long owl feather, cut to a nib and stained blue-black at the tip. It smells of ink and old paper.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.7);
      ctx.beginPath(); ctx.moveTo(-18, 0); ctx.quadraticCurveTo(0, -9, 20, -2); ctx.quadraticCurveTo(0, 8, -18, 0); ctx.closePath();
      ctx.fillStyle = '#efe6d2'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.strokeStyle = 'rgba(110,90,60,0.7)'; ctx.lineWidth = 0.9;
      for (let k = -2; k < 4; k++) { ctx.beginPath(); ctx.moveTo(k * 5, -1); ctx.lineTo(k * 5 + 3, -5); ctx.moveTo(k * 5, 0); ctx.lineTo(k * 5 + 3, 4); ctx.stroke(); }
      ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4;
      inkLine(ctx, [[-24, 2], [-18, 0]], rnd, 0.1);
      ctx.fillStyle = '#2a3a6a'; ctx.beginPath(); ctx.arc(-24, 2, 2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    },
  },
  page: {
    id: 'page', name: 'Mum’s page', uses: 1,
    blurb: 'A yellowed page from the Book of the Wood in Mum’s round hand: her last first-snow round, and at the bottom, “Your turn, Pip.”',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      inkShape(ctx, [[-12, -15], [12, -15], [13, 15], [-13, 15]], rnd, '#f1e2b8', PAL.ink, 0.4, 1.6);
      ctx.strokeStyle = 'rgba(80,60,40,0.7)'; ctx.lineWidth = 1;
      for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(-8, -9 + k * 4.5); ctx.lineTo(8 - (k % 2) * 4, -9 + k * 4.5); ctx.stroke(); }
      ctx.fillStyle = '#c23a2e'; ctx.beginPath(); ctx.arc(6, 10, 3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    },
  },
  kindling: {
    id: 'kindling', name: 'Mum’s kindling', uses: 1,
    blurb: 'Dry pine, tied with red string. The tag: FOR MOSS — WITH THANKS FOR 30 WINTERS. Mum’s hearth has been cold all week.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.25);
      for (let k = 0; k < 5; k++) {
        ctx.fillStyle = ['#a8743f', '#8a5a32', '#c08a52'][k % 3];
        ctx.fillRect(-17, -9 + k * 4, 34, 3.6);
        ctx.strokeStyle = PAL.ink; ctx.lineWidth = 0.9; ctx.strokeRect(-17, -9 + k * 4, 34, 3.6);
      }
      ctx.strokeStyle = '#4a6a3a'; ctx.lineWidth = 1;
      for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-15 + k * 3, -9); ctx.lineTo(-19 + k * 3, -15); ctx.stroke(); }
      ctx.strokeStyle = '#c23a2e'; ctx.lineWidth = 2;
      inkLine(ctx, [[-5, -11], [-5, 12]], rnd, 0.2); inkLine(ctx, [[6, -11], [6, 12]], rnd, 0.2);
      inkShape(ctx, [[10, 8], [20, 6], [21, 13], [11, 15]], rnd, '#f6efdc', PAL.ink, 0.1, 1);
      ctx.restore();
    },
  },
  seal: {
    id: 'seal', name: 'Mum’s seal', uses: 1,
    blurb: 'Mum’s brass courier seal, worn smooth: a little acorn. It sealed thirty winters of her pages in the Book of the Wood.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      // A turned wooden handle on a brass foot, and a red wax acorn beside it.
      ctx.beginPath(); ctx.moveTo(-6, -2); ctx.quadraticCurveTo(-9, -12, -4, -18); ctx.quadraticCurveTo(0, -22, 4, -18); ctx.quadraticCurveTo(9, -12, 6, -2); ctx.closePath();
      ctx.fillStyle = '#8a5a32'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = 'rgba(255,220,170,0.6)'; ctx.fillRect(-3, -16, 2, 12);
      inkShape(ctx, [[-9, -2], [9, -2], [11, 6], [-11, 6]], rnd, '#d9a23a', PAL.ink, 0.1, 1.5);
      ctx.fillStyle = '#fff4c8'; ctx.fillRect(-7, 0, 3, 3);
      ctx.fillStyle = '#b8322a'; ctx.beginPath(); ctx.arc(10, 13, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = '#7a1a14'; ctx.beginPath(); ctx.ellipse(10, 14, 2.4, 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(8, 9.5, 4, 1.6);
      ctx.restore();
    },
  },
  parcel: {
    id: 'parcel', name: 'Oak parcel', uses: 1,
    blurb: 'The last parcel in the Acorn Post box: “For the Old Oak — open at first snow.” It ticks faintly.',
    draw(ctx, x, y, s, rnd) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      inkShape(ctx, [[-14, -10], [14, -10], [14, 12], [-14, 12]], rnd, '#c99a5a', PAL.ink, 0.5, 1.8);
      ctx.strokeStyle = '#7a2e22'; ctx.lineWidth = 2;
      inkLine(ctx, [[0, -10], [0, 12]], rnd, 0.1);
      inkLine(ctx, [[-14, 1], [14, 1]], rnd, 0.1);
      inkLine(ctx, [[0, -10], [-6, -16]], rnd, 0.1);
      inkLine(ctx, [[0, -10], [6, -16]], rnd, 0.1);
      ctx.restore();
    },
  },
};

// An envelope with a resin seal; the address ink colour tells them apart.
function drawLetter(ctx, x, y, s, rnd, inkColour) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  inkShape(ctx, [[-16, -11], [16, -11], [16, 11], [-16, 11]], rnd, '#f3e6c6', PAL.ink, 0.6, 1.8);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4;
  inkLine(ctx, [[-16, -11], [0, 2], [16, -11]], rnd, 0.4);
  ctx.strokeStyle = inkColour; ctx.lineWidth = 1.5;
  inkLine(ctx, [[-10, 5], [-2, 5]], rnd, 0.3);
  ctx.fillStyle = '#b5542e';
  ctx.beginPath(); ctx.arc(0, 2, 4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export const ITEM_ORDER = ['letterMagpie', 'letterBeetle', 'letterNewt', 'letterBee', 'letterHazel', 'bottle', 'oil', 'pin', 'key', 'crank', 'cup', 'snowdrop', 'parcel', 'scarf', 'cake', 'chestnut', 'tea',
  'mittens', 'stamp', 'salt', 'berries', 'reed', 'glowcap', 'candle', 'honeypot', 'walnut', 'specs', 'chime', 'quill', 'page', 'kindling', 'seal'];
export const SATCHEL_SLOTS = 9; // empty slots drawn so the satchel reads as a bag with room

// Satchel slot geometry, shared by ui.js and input.js: icon on top, name below.
export function slotRect(i) {
  return { x: 22 + i * 82, y: 648, w: 76, h: 62 };
}

export function drawItemIcon(ctx, id, x, y, s = 1) {
  const item = ITEMS[id];
  if (!item) return;
  item.draw(ctx, x, y, s, mulberry32(id.length * 131 + 7));
}
