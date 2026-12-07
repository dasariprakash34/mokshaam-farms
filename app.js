const WHATSAPP = '919533669583';   // from the farm's reel end card

const NS = 'http://www.w3.org/2000/svg';
const $ = s => document.querySelector(s);
const el = (parent, tag, attrs = {}) => {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  parent.appendChild(n);
  return n;
};
let seed = 7;
const rnd = (a = 0, b = 1) => a + (b - a) * ((seed = (seed * 16807) % 2147483647) / 2147483647);
const clamp = v => Math.max(0, Math.min(1, v));
const ease = v => { v = clamp(v); return v * v * (3 - 2 * v); };
const span = (p, a, b) => ease((p - a) / (b - a));

/* ---------- ink sketch of the orchard ---------- */
(function sketch() {
  const s = $('#sketch');
  const defs = el(s, 'defs');
  const f = el(defs, 'filter', { id: 'wobble', x: '-5%', y: '-5%', width: '110%', height: '110%' });
  el(f, 'feTurbulence', { type: 'fractalNoise', baseFrequency: '.04', numOctaves: 2, seed: 3 });
  el(f, 'feDisplacementMap', { in: 'SourceGraphic', scale: 5 });
  const g = el(s, 'g', { fill: 'none', stroke: '#3b3a48', 'stroke-width': 1.5, 'stroke-linecap': 'round', filter: 'url(#wobble)', opacity: .62 });
  const path = (d, extra = {}) => el(g, 'path', { d, ...extra });

  path('M0 370 Q150 290 330 355 T660 345 Q820 270 1000 340 T1320 330 Q1470 290 1600 350', { opacity: .5 });
  path('M0 405 Q400 385 800 400 T1600 395', { opacity: .5 });

  const tree = (x, y, r) => {
    path(`M${x - r * .09} ${y} Q${x - r * .02} ${y - r * .5} ${x - r * .1} ${y - r} M${x + r * .09} ${y} Q${x + r * .02} ${y - r * .5} ${x + r * .12} ${y - r} M${x} ${y - r * .6} L${x - r * .35} ${y - r * 1.15} M${x} ${y - r * .75} L${x + r * .35} ${y - r * 1.2}`);
    const cy = y - r * 1.45;
    let d = '';
    for (let i = 0; i <= 18; i++) {
      const a = i / 18 * Math.PI * 2, k = rnd(.92, 1.08);
      const px = x + Math.cos(a) * r * k, py = cy + Math.sin(a) * r * .72 * k;
      d += i ? ` Q${x + Math.cos(a - .17) * r * 1.2} ${cy + Math.sin(a - .17) * r * .88} ${px} ${py}` : `M${px} ${py}`;
    }
    path(d);
    for (let i = 0; i < r * 1.3; i++) {
      const a = rnd(0, 6.28), q = Math.sqrt(rnd()), px = x + Math.cos(a) * q * r * .85, py = cy + Math.sin(a) * q * r * .6;
      path(`M${px} ${py} q${rnd(3, 7)} ${rnd(-8, -2)} ${rnd(9, 14)} ${rnd(-2, 4)}`, { 'stroke-width': .9 });
    }
  };
  [[70, 505, 62], [215, 450, 42], [330, 430, 30], [560, 420, 28], [1060, 425, 30], [1180, 448, 44], [1530, 500, 66]].forEach(t => tree(...t));

  // thatched hut
  path('M285 530 L285 465 M430 530 L430 465 M285 530 L430 530 M260 478 L357 400 L455 478 Z M342 530 L342 488 L378 488 L378 530');
  for (let x = 272; x < 445; x += 9) { const top = 400 + Math.abs(x - 357) * .78; path(`M${x} ${top + 4} l${(x - 357) * .1} ${Math.max(6, 476 - top)}`, { 'stroke-width': .8 }); }
  // haystack
  path('M1250 530 Q1245 440 1305 418 Q1365 440 1362 530 Z M1305 418 l0 -22');
  for (let i = 0; i < 70; i++) { const x = rnd(1260, 1350), y = rnd(448, 522); path(`M${x} ${y} l${rnd(-7, 7)} ${rnd(8, 15)}`, { 'stroke-width': .8 }); }
  // well
  path('M1412 530 L1412 492 Q1450 478 1488 492 L1488 530 M1412 492 Q1450 506 1488 492 M1420 492 L1420 435 M1480 492 L1480 435 M1412 438 L1488 438 M1450 438 L1450 478 M1440 478 h20 l-3 16 h-14 Z');
  // farmer leading an ox (kept clear of the big tree)
  const beside = { transform: 'translate(-400 0)', 'stroke-width': 2 };
  path('M1012 487 q3 -22 34 -20 q18 -26 36 -2 q16 6 30 4 l14 -14 q2 10 -3 18 l18 20 q-6 8 -22 -2 q-10 8 -12 20 l0 24 m-12 0 l0 -24 q-24 4 -48 0 l-2 24 m-12 0 l-3 -26 q-14 -6 -12 -20 q-14 4 -12 36', beside);
  path('M1141 511 Q1165 530 1192 503', beside);
  path('M1204 475 a9 9 0 1 0 0.1 0 M1196 476 q8 -13 18 0 M1196 492 l-4 24 h24 l-4 -24 Z M1199 516 l-5 22 M1211 516 l7 22 M1213 498 l12 14', beside);
  // ground, grass and furrows
  path('M0 535 Q400 524 800 540 T1600 532');
  for (let i = 0; i < 150; i++) { const x = rnd(0, 1600), y = rnd(536, 590); path(`M${x} ${y} l-3 -9 M${x} ${y} l1 -12 M${x} ${y} l5 -8`, { 'stroke-width': .9 }); }
  // birds
  [[430, 190], [472, 170], [1140, 200], [1180, 222], [1215, 188]].forEach(([x, y]) => path(`M${x - 12} ${y} q6 -8 12 0 q6 -8 12 0`));
})();

/* ---------- sky-blue drips from the top, like the reference reel ---------- */
(function drips() {
  let d = 'M0 0 H1600 V56';
  const lens = [40, 120, 55, 30, 92, 48, 36, 70, 34, 150, 52, 30, 100, 44, 62, 190];
  for (let i = lens.length - 1; i >= 0; i--) {
    const x = i * 100 + 50, L = 56 + lens[i], w = 13;
    d += ` C${x + 48} 56 ${x + w} 40 ${x + w} 80 L${x + w} ${L} C${x + w} ${L + 22} ${x - w} ${L + 22} ${x - w} ${L} L${x - w} 80 C${x - w} 40 ${x - 48} 56 ${x - 50} 56`;
  }
  const s = $('#drips');
  el(s, 'path', { d: d + ' Z', fill: '#a8cbea' });
  [[1550, 232], [150, 196], [950, 226]].forEach(([x, y]) => el(s, 'circle', { cx: x, cy: y, r: 8, fill: '#a8cbea' }));
})();

/* ---------- the film: one tree, start to harvest. Everything is a function of t (seconds) ---------- */
const hero = $('#hero');
const defs = el(hero, 'defs');
const radial = (id, stops, cx = '38%', cy = '32%', r = '75%') => {
  const g = el(defs, 'radialGradient', { id, cx, cy, r });
  stops.forEach(([o, c]) => el(g, 'stop', { offset: o, 'stop-color': c }));
};
radial('ripe', [[0, '#fff0a0'], [.35, '#ffd23e'], [.72, '#f6a21e'], [1, '#c9650f']]);
radial('raw', [[0, '#d8ee8c'], [.45, '#8fb93c'], [1, '#3f6a1d']]);
radial('shade', [[0, 'rgba(70,40,10,.35)'], [1, 'rgba(70,40,10,0)']], '50%', '50%', '50%');

const MANGO = 'M0 -128 C62 -142 118 -98 122 -22 C126 52 92 112 36 140 C12 152 -6 148 -26 134 C-84 96 -118 28 -108 -40 C-100 -98 -56 -118 0 -128 Z';
function mango(parent, fill) {
  const g = el(parent, 'g');
  el(g, 'path', { d: MANGO, fill: `url(#${fill})` });
  for (let i = 0; i < 45; i++) { const a = rnd(0, 6.28), q = Math.sqrt(rnd()); el(g, 'circle', { cx: Math.cos(a) * q * 92, cy: Math.sin(a) * q * 108, r: rnd(.8, 2.4), fill: '#7a4a0c', opacity: .26 }); }
  el(g, 'ellipse', { cx: -48, cy: -58, rx: 20, ry: 40, fill: '#fff', opacity: .36, transform: 'rotate(32 -48 -58)' });
  return g;
}

const world = el(hero, 'g');                       // camera moves this group
el(world, 'ellipse', { cx: 500, cy: 885, rx: 300, ry: 36, fill: 'url(#shade)' });
const soil = el(world, 'path', { d: 'M300 892 Q370 834 500 832 Q630 834 700 892 Q500 918 300 892 Z', fill: '#a4502a' });
for (let i = 0; i < 80; i++) el(world, 'circle', { cx: rnd(360, 640), cy: rnd(852, 892), r: rnd(1.5, 4.5), fill: '#7d3418' });

const tree = el(world, 'g');
const wood = el(tree, 'g', { fill: 'none', stroke: '#6b4423', 'stroke-linecap': 'round' });
// [path, thickness, starts growing, finished]
const limbs = [
  ['M500 858 C492 760 512 690 496 560', 42, 1.8, 3.2],
  ['M500 690 C450 640 410 610 335 535', 23, 2.4, 4], ['M502 660 C560 610 600 580 678 505', 23, 2.5, 4.1],
  ['M496 580 C480 500 460 450 420 360', 19, 2.7, 4.3], ['M498 590 C530 500 560 440 590 355', 19, 2.8, 4.4],
  ['M497 565 C500 470 495 400 505 300', 14, 2.9, 4.5],
].map(([d, w, a, b]) => ({ n: el(wood, 'path', { d, 'stroke-width': w, pathLength: 1, 'stroke-dasharray': '1 1' }), w, a, b }));

const leafShape = len => `M0 0 C${len * .3} ${-len * .24} ${len * .75} ${-len * .18} ${len} 0 C${len * .75} ${len * .2} ${len * .3} ${len * .22} 0 0 Z`;
const crown = el(tree, 'g');
const greens = ['#1f4d2b', '#2c6630', '#3d8038', '#569b3c', '#7ab240'];
const leaves = Array.from({ length: 640 }, (_, i) => {
  const a = rnd(0, 6.28), q = Math.sqrt(rnd());
  const x = 500 + Math.cos(a) * q * 280, y = 410 + Math.sin(a) * q * 215;
  const lit = clamp(i / 640 * .75 + (900 - x - y) / 900);
  const n = el(crown, 'path', { d: leafShape(rnd(48, 80)), fill: greens[Math.min(4, Math.floor(lit * 5))] });
  return { n, x, y, r: rnd(40, 140) + (500 - x) * .18, born: 2.5 + q * 3 + rnd(0, .6), s: -1 };
});
// the first two leaves of the sprout
const sprout = el(world, 'g');
el(sprout, 'path', { d: 'M500 858 C498 830 502 812 500 790', stroke: '#5d8a2c', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' });
el(sprout, 'path', { d: leafShape(92), fill: '#569b3c', transform: 'translate(500 794) rotate(-152)' });
el(sprout, 'path', { d: leafShape(92), fill: '#7ab240', transform: 'translate(500 794) rotate(-28)' });

const SPOTS = [[352, 350], [468, 265], [604, 300], [676, 425], [545, 430], [402, 470], [296, 425], [606, 525], [478, 365]];
const flowers = [...SPOTS, [420, 270], [560, 240], [660, 330], [340, 520], [540, 525]].map(([x, y], i) => {
  const g = el(world, 'g');
  el(g, 'path', { d: 'M0 24 L0 -66', stroke: '#b9803a', 'stroke-width': 4, fill: 'none' });
  for (let k = 0; k < 100; k++) {
    const h = rnd(), w = 38 * (h * .85 + .15);
    el(g, 'circle', { cx: rnd(-w, w), cy: -70 + h * 94, r: rnd(2.5, 5.8), fill: ['#fff4c2', '#f7dc78', '#eec65a', '#fffbe8'][Math.floor(rnd(0, 4))] });
  }
  return { g, x, y, born: 11.2 + i * .17 };
});
const petals = Array.from({ length: 40 }, () => ({ n: el(world, 'circle', { r: rnd(3, 6), fill: '#f7dc78' }), x: rnd(300, 700), y: rnd(280, 520), at: rnd(14.4, 16.4) }));
const bees = [0, 1, 2].map(i => {
  const g = el(world, 'g');
  el(g, 'ellipse', { cx: -4, cy: -11, rx: 9, ry: 13, fill: '#fff', opacity: .85 });
  el(g, 'ellipse', { rx: 15, ry: 10, fill: '#f2b21f' });
  el(g, 'path', { d: 'M-3 -9 V9 M6 -8 V8', stroke: '#2c2417', 'stroke-width': 4 });
  return { g, cx: [390, 590, 480][i], cy: [330, 400, 500][i] };
});

const crateBack = el(world, 'path', { d: 'M215 700 L785 700 L760 760 L240 760 Z', fill: '#7a4a22' });
const PILE = [[322, 718], [441, 712], [560, 720], [678, 714], [382, 662], [504, 656], [626, 666], [446, 602], [562, 606]];
const fruits = SPOTS.map(([x, y], i) => {
  const g = el(world, 'g');
  const stalk = el(g, 'path', { d: 'M0 -150 Q10 -100 0 -66', stroke: '#6b7a2a', 'stroke-width': 8, fill: 'none' });
  const body = el(g, 'g');
  mango(body, 'raw');
  const gold = mango(body, 'ripe');
  return { g, gold, stalk, x, y: y + 20 + (i % 3) * 12, to: PILE[i], drop: 22.4 + i * .22, born: 15 + i * .14 };
});

const crate = el(world, 'g');
el(crate, 'path', { d: 'M215 736 L785 736 L752 905 L248 905 Z', fill: '#b97a3d' });
[736, 794, 852].forEach((y, i) => el(crate, 'path', { d: `M${215 + i * 11} ${y} L${785 - i * 11} ${y} L${775 - i * 11} ${y + 50} L${225 + i * 11} ${y + 50} Z`, fill: '#cf9150', stroke: '#8a5526', 'stroke-width': 4 }));
el(crate, 'circle', { cx: 500, cy: 819, r: 64, fill: '#fffbfa', stroke: '#8a5526', 'stroke-width': 5 });
el(crate, 'image', { href: 'mark.svg', x: 457, y: 764, width: 86, height: 110 });
const lid = el(world, 'g');
el(lid, 'path', { d: 'M222 742 C222 540 360 500 500 500 C640 500 778 540 778 742 Z', fill: '#cf9150', stroke: '#8a5526', 'stroke-width': 6 });
[330, 415, 585, 670].forEach(x => el(lid, 'path', { d: `M${x} ${Math.abs(x - 500) < 100 ? 520 : 560} V736`, stroke: '#8a5526', 'stroke-width': 3, opacity: .55 }));
el(lid, 'rect', { x: 322, y: 590, width: 356, height: 100, rx: 50, fill: '#fffbfa' });
el(lid, 'text', { x: 500, y: 642, 'text-anchor': 'middle', 'font-family': 'Poppins, sans-serif', 'font-weight': 700, 'font-size': 50, fill: '#1f4d2b' }).innerHTML = 'moksh<tspan fill="#e8791e">aam</tspan>';
el(lid, 'text', { x: 500, y: 673, 'text-anchor': 'middle', 'font-family': 'Poppins, sans-serif', 'font-size': 20, fill: '#243252' }).textContent = 'packed from your tree';

/* weather and time (outside the camera) */
const clouds = el(hero, 'g');
const cloud = [[190, 150, -1], [500, 85, 1], [810, 165, 1]].map(([x, y, from]) => {
  const g = el(clouds, 'g');
  el(g, 'path', { d: 'M-150 40 C-190 40 -190 -22 -128 -20 C-126 -82 -34 -96 -8 -48 C30 -96 128 -70 112 -16 C180 -30 190 40 128 40 Z', fill: '#8fa6c4' });
  return { g, x, y, from };
});
const rain = el(hero, 'g', { stroke: '#4f8fb5', 'stroke-width': 5, 'stroke-linecap': 'round' });
const drops = Array.from({ length: 90 }, () => ({ n: el(rain, 'line'), x: rnd(30, 970), y: rnd(0, 760), v: rnd(.8, 1.25) }));
const sun = el(hero, 'circle', { r: 56, fill: '#f2b640' });
const moon = el(hero, 'g');
el(moon, 'path', { d: 'M18 -62 A66 66 0 1 0 64 40 A52 52 0 1 1 18 -62 Z', fill: '#f3f0e2' });
[[-90, -80], [100, -50], [-40, 90], [140, 60], [-130, 20]].forEach(([x, y]) => el(moon, 'circle', { cx: x, cy: y, r: 4, fill: '#fff' }));
const dial = el(hero, 'g');
el(dial, 'circle', { cx: 880, cy: 150, r: 84, fill: '#fffbfa', stroke: '#243252', 'stroke-width': 4 });
const C = 2 * Math.PI * 67;
const arc = el(dial, 'circle', { cx: 880, cy: 150, r: 67, fill: 'none', stroke: '#a8503a', 'stroke-width': 14, 'stroke-dasharray': C, transform: 'rotate(-90 880 150)' });
el(dial, 'text', { x: 880, y: 126, 'text-anchor': 'middle', 'font-family': 'Poppins, sans-serif', 'font-size': 19, fill: '#2c2f3d' }).textContent = 'month';
const monthNo = el(dial, 'text', { x: 880, y: 182, 'text-anchor': 'middle', 'font-family': 'Fraunces, serif', 'font-size': 58, 'font-weight': 700, fill: '#243252' });

/* ---------- draw one moment ---------- */
const LENGTH = 29;
const CHAPTERS = [0, 3, 8, 11.4, 15.2, 22];        // when each caption starts
const copies = [...document.querySelectorAll('.copy')];
const bars = [...document.querySelectorAll('.bars button')];
const stage = $('.stage');
const set = (n, x, y, s = 1, r = 0) => n.setAttribute('transform', `translate(${x} ${y}) rotate(${r}) scale(${Math.max(s, .001)})`);
const show = (n, o) => { n.style.opacity = o; n.style.display = o < .01 ? 'none' : ''; };
const lerp = (a, b, k) => a + (b - a) * k;
// camera: [time, zoom, centre y]
const CAMERA = [[0, 2.1, 800], [3, 1.9, 770], [7.8, 1, 500], [11.2, 1, 500], [13.4, 1.42, 400], [15.4, 1.42, 410], [17.6, 1.1, 470], [29, 1.02, 520]];
function camera(t) {
  let i = 1; while (i < CAMERA.length - 1 && t > CAMERA[i][0]) i++;
  const [a, za, ya] = CAMERA[i - 1], [b, zb, yb] = CAMERA[i], k = ease((t - a) / (b - a));
  const z = lerp(za, zb, k), y = lerp(ya, yb, k);
  world.setAttribute('transform', `translate(500 ${lerp(y, 500, 1 - 1 / z) }) scale(${z}) translate(-500 ${-y})`);
}

function draw(t) {
  camera(t);
  // sprout, then trunk, branches and leaves
  const up = span(t, -.8, 1.8);
  // the whole young tree rises from the soil, so leaves never float
  tree.setAttribute('transform', `translate(500 858) scale(${.2 + .8 * span(t, 1.8, 7)}) translate(-500 -858)`);
  show(sprout, 1 - span(t, 2.6, 3.4));
  sprout.setAttribute('transform', `translate(500 858) scale(${.5 + up * .8 + span(t, 1.8, 3) * .3}) translate(-500 -858)`);
  limbs.forEach(l => {
    const k = span(t, l.a, l.b);
    l.n.setAttribute('stroke-dashoffset', 1 - k);
    l.n.setAttribute('stroke-width', l.w * (.5 + .5 * span(t, l.a, l.b + 2.5)));
    show(l.n, k > 0 ? 1 : 0);
  });
  leaves.forEach(f => {
    const s = Math.round(span(t, f.born, f.born + .9) * 100) / 100;
    if (s !== f.s) { f.s = s; set(f.n, f.x, f.y, s, f.r); show(f.n, s); }
  });
  const wind = span(t, 8, 9) * (1 - span(t, 10.6, 11.6));
  crown.setAttribute('transform', `rotate(${Math.sin(t * 2.1) * (.5 + wind * 1.6)} 500 640)`);

  // rain
  const grey = span(t, 7.6, 8.6) * (1 - span(t, 10.8, 11.8));
  cloud.forEach(c => { show(c.g, grey); set(c.g, c.x + c.from * (1 - grey) * 520 + Math.sin(t + c.x) * 8, c.y, 1.05); });
  const wet = span(t, 8.3, 8.8) * (1 - span(t, 10.8, 11.4));
  show(rain, wet);
  drops.forEach(d => {
    const y = (d.y + t * 700 * d.v) % 760;
    d.n.setAttribute('x1', d.x); d.n.setAttribute('y1', y + 130); d.n.setAttribute('x2', d.x - 7); d.n.setAttribute('y2', y + 162);
  });
  soil.setAttribute('fill', grey > .5 ? '#823a1d' : '#a4502a');

  // పూత
  const fall = span(t, 14.8, 16.6);
  flowers.forEach((f, i) => {
    const s = span(t, f.born, f.born + .8);
    show(f.g, s * (1 - span(t, 15 + i * .08, 16.2 + i * .08)));
    set(f.g, f.x, f.y, s * 1.15, Math.sin(t * 1.7 + i) * 4);
  });
  petals.forEach((q, i) => {
    const k = clamp((t - q.at) / 2.2);
    show(q.n, k > 0 && k < 1 ? 1 - k * k : 0);
    q.n.setAttribute('cx', q.x + Math.sin(k * 8 + i) * 26); q.n.setAttribute('cy', q.y + k * k * (870 - q.y));
  });
  const buzz = span(t, 12.2, 12.8) * (1 - span(t, 14.8, 15.4));
  bees.forEach((b, i) => { show(b.g, buzz); set(b.g, b.cx + Math.cos(t * 2.4 + i * 2) * 70, b.cy + Math.sin(t * 4.1 + i) * 32, 1.1); });

  // mangoes swell, ripen, then drop into the crate
  const ripen = span(t, 19, 21.4);
  fruits.forEach((f, i) => {
    const s = span(t, f.born, f.born + 3.6);
    const d = clamp((t - f.drop) / .75), g = d * d;
    show(f.g, s > 0 ? 1 : 0);
    set(f.g, lerp(f.x, f.to[0], d), lerp(f.y, f.to[1], g), .1 + s * .34 + d * .12, d * (i % 2 ? 22 : -18) + (d ? 0 : Math.sin(t * 1.9 + i) * 3));
    show(f.gold, ripen);
    show(f.stalk, d ? 0 : 1);
  });
  const box = span(t, 21.4, 22.4);
  [crateBack, crate].forEach(n => { show(n, box); n.setAttribute('transform', `translate(0 ${(1 - box) * 320})`); });
  const shut = span(t, 25.6, 26.5);
  show(lid, shut > 0 ? 1 : 0);
  lid.setAttribute('transform', `translate(0 ${(1 - shut) * -760}) rotate(${(1 - shut) * -10} 500 700)`);
  fruits.forEach(f => { if (shut > .96) show(f.g, 0); });

  // six months: one night passes while the fruit grows
  const night = span(t, 16.8, 17.8) * (1 - span(t, 19, 20));
  const sky = $('#dusk');
  sky.setAttribute('fill', night > 0 ? '#1b2744' : '#b9d0ea');
  sky.setAttribute('opacity', night > 0 ? night * .96 : grey * .85);
  stage.classList.toggle('night', night > .5);
  const arcK = clamp((t - 15.2) / 6);
  const days = span(t, 15.2, 15.8) * (1 - span(t, 21.2, 22));
  show(dial, days);
  arc.setAttribute('stroke-dashoffset', C * (1 - arcK));
  monthNo.textContent = Math.max(1, Math.ceil(arcK * 6));
  const wide = !matchMedia('(max-width:820px)').matches;
  show(moon, night * days); set(moon, wide ? 130 : 175, 170);
  show(sun, (1 - night) * Math.max(days, span(t, 11.8, 12.8) * (1 - span(t, 15, 15.6)))); sun.setAttribute('cx', wide ? 130 : 175); sun.setAttribute('cy', 170);
  dial.setAttribute('transform', wide ? '' : 'translate(-55 0)');

  // captions and progress
  copies.forEach((c, i) => {
    const a = CHAPTERS[i], b = CHAPTERS[i + 1] ?? 1e6;
    const arrive = i ? span(t, a + .1, a + .7) : 1;
    const o = arrive * (1 - span(t, b - .35, b));
    c.style.opacity = o;
    c.style.visibility = o < .02 ? 'hidden' : 'visible';
    c.style.setProperty('--lift', `${(1 - arrive) * 26}px`);
  });
  bars.forEach((n, i) => {
    const a = CHAPTERS[i], b = CHAPTERS[i + 1] ?? LENGTH;
    n.style.setProperty('--fill', `${clamp((t - a) / (b - a)) * 100}%`);
  });
}

/* ---------- player ---------- */
const filming = new URLSearchParams(location.search).has('render');
const toggle = $('#toggle');
let t = 0, playing = !matchMedia('(prefers-reduced-motion:reduce)').matches, last = 0, visible = true;
const label = () => { toggle.textContent = t >= LENGTH ? 'Replay' : playing ? 'Pause' : 'Play'; };
function tick(now) {
  const dt = Math.min(.1, (now - last) / 1000 || 0);
  last = now;
  if (playing && visible && t < LENGTH) { t = Math.min(LENGTH, t + dt); label(); }
  if (visible) draw(t);
  requestAnimationFrame(tick);
}
toggle.addEventListener('click', () => { if (t >= LENGTH) { t = 0; playing = true; } else playing = !playing; label(); });
bars.forEach((n, i) => n.addEventListener('click', () => { t = CHAPTERS[i] + (playing ? 0 : 2.6); label(); }));
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(stage);
if (filming) {
  document.body.classList.add('filming');
  window.seek = draw;
  draw(0);
} else {
  if (!playing) t = LENGTH;
  label();
  requestAnimationFrame(tick);
}

/* ---------- booking ---------- */
$('#wa').addEventListener('click', e => {
  e.preventDefault();
  const variety = document.querySelector('input[name=v]:checked').value;
  const text = encodeURIComponent(`Namaste! I want to rent a ${variety} mango tree for the 2027 season.`);
  window.open(`https://wa.me/${WHATSAPP}?text=${text}`, '_blank', 'noopener');
});
