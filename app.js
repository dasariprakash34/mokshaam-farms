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
  const g = el(s, 'g', { fill: 'none', stroke: '#4a3d28', 'stroke-width': 1.5, 'stroke-linecap': 'round', filter: 'url(#wobble)', opacity: .62 });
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

/* ---------- aamras dripping from the top ---------- */
(function drips() {
  let d = 'M0 0 H1600 V56';
  const lens = [40, 120, 55, 30, 92, 48, 36, 70, 34, 150, 52, 30, 100, 44, 62, 190];
  for (let i = lens.length - 1; i >= 0; i--) {
    const x = i * 100 + 50, L = 56 + lens[i], w = 13;
    d += ` C${x + 48} 56 ${x + w} 40 ${x + w} 80 L${x + w} ${L} C${x + w} ${L + 22} ${x - w} ${L + 22} ${x - w} ${L} L${x - w} 80 C${x - w} 40 ${x - 48} 56 ${x - 50} 56`;
  }
  const s = $('#drips');
  el(s, 'path', { d: d + ' Z', fill: '#f8b431' });
  [[1550, 232], [150, 196], [950, 226]].forEach(([x, y]) => el(s, 'circle', { cx: x, cy: y, r: 8, fill: '#f8b431' }));
})();

/* ---------- hero artwork ---------- */
const hero = $('#hero');
const defs = el(hero, 'defs');
const radial = (id, stops, cx = '38%', cy = '32%', r = '75%') => {
  const g = el(defs, 'radialGradient', { id, cx, cy, r });
  stops.forEach(([o, c]) => el(g, 'stop', { offset: o, 'stop-color': c }));
};
radial('ripe', [[0, '#fff0a0'], [.35, '#ffd23e'], [.72, '#f6a21e'], [1, '#c9650f']]);
radial('kesar', [[0, '#ffe08a'], [.35, '#ffab2e'], [.75, '#ee7a16'], [1, '#a8430a']]);
radial('dash', [[0, '#f4f29a'], [.4, '#dcd244'], [.78, '#a9a82c'], [1, '#6d7418']]);
radial('kalasa', [[0, '#e8f6a8'], [.4, '#bcd85a'], [.75, '#88ac34'], [1, '#4d7020']]);
radial('raw', [[0, '#d8ee8c'], [.45, '#8fb93c'], [1, '#3f6a1d']]);
radial('shade', [[0, 'rgba(70,40,10,.38)'], [1, 'rgba(70,40,10,0)']], '50%', '50%', '50%');

const MANGO = 'M0 -128 C62 -142 118 -98 122 -22 C126 52 92 112 36 140 C12 152 -6 148 -26 134 C-84 96 -118 28 -108 -40 C-100 -98 -56 -118 0 -128 Z';
function mango(parent, fill = 'ripe', stalk = true) {
  const g = el(parent, 'g');
  if (stalk) {
    el(g, 'path', { d: 'M-4 -126 C-6 -148 2 -166 14 -178', fill: 'none', stroke: '#5a3a22', 'stroke-width': 11, 'stroke-linecap': 'round' });
    el(g, 'path', { d: 'M12 -158 C42 -206 110 -210 146 -188 C116 -142 56 -132 12 -158 Z', fill: '#2f6b32' });
    el(g, 'path', { d: 'M14 -158 Q80 -178 140 -188', fill: 'none', stroke: '#a9cf4b', 'stroke-width': 2.5 });
  }
  el(g, 'path', { d: MANGO, fill: `url(#${fill})` });
  for (let i = 0; i < 70; i++) { const a = rnd(0, 6.28), q = Math.sqrt(rnd()); el(g, 'circle', { cx: Math.cos(a) * q * 92, cy: Math.sin(a) * q * 108, r: rnd(.8, 2.2), fill: '#7a4a0c', opacity: .28 }); }
  el(g, 'ellipse', { cx: -48, cy: -58, rx: 20, ry: 40, fill: '#fff', opacity: .38, transform: 'rotate(32 -48 -58)' });
  return g;
}

const shadow = el(hero, 'ellipse', { cx: 500, cy: 885, rx: 240, ry: 34, fill: 'url(#shade)' });

/* tree */
const treeG = el(hero, 'g');
el(treeG, 'path', { d: 'M330 892 Q380 838 500 836 Q620 838 670 892 Q500 914 330 892 Z', fill: '#a4502a' });
for (let i = 0; i < 60; i++) el(treeG, 'circle', { cx: rnd(375, 625), cy: rnd(855, 890), r: rnd(1.5, 4.5), fill: '#7d3418' });
const trunk = el(treeG, 'g', { fill: 'none', stroke: '#6b4423', 'stroke-linecap': 'round' });
[['M500 858 C492 760 512 690 496 560', 40], ['M500 690 C450 640 410 610 345 540', 22], ['M502 660 C560 610 600 580 668 510', 22], ['M496 580 C480 500 460 450 430 380', 18], ['M498 590 C530 500 560 440 580 370', 18]]
  .forEach(([d, w]) => el(trunk, 'path', { d, 'stroke-width': w }));
const canopy = el(treeG, 'g');
const greens = ['#1f4d2b', '#2c6630', '#3d8038', '#569b3c', '#7ab240'];
const leaf = (parent, x, y, len, ang, fill) =>
  el(parent, 'path', { d: `M0 0 C${len * .3} ${-len * .24} ${len * .75} ${-len * .18} ${len} 0 C${len * .75} ${len * .2} ${len * .3} ${len * .22} 0 0 Z`, fill, transform: `translate(${x} ${y}) rotate(${ang})` });
for (let i = 0; i < 620; i++) {
  const t = i / 620, a = rnd(0, 6.28), q = Math.sqrt(rnd());
  const x = 500 + Math.cos(a) * q * 270, y = 400 + Math.sin(a) * q * 210;
  const lit = clamp(t * .75 + (500 - x + 400 - y) / 900);
  leaf(canopy, x, y, rnd(48, 78), rnd(40, 140) + (x - 500) * -.18, greens[Math.min(4, Math.floor(lit * 5))]);
}

/* blossom panicles */
const SPOTS = [[352, 345], [468, 268], [600, 300], [668, 420], [545, 425], [405, 465], [300, 425], [600, 520], [478, 365]];
const flowers = SPOTS.map(([x, y]) => {
  const g = el(hero, 'g');
  el(g, 'path', { d: 'M0 20 L0 -66', stroke: '#b9803a', 'stroke-width': 4, fill: 'none' });
  for (let i = 0; i < 110; i++) {
    const h = rnd(), w = 36 * (h * .85 + .15);
    el(g, 'circle', { cx: rnd(-w, w), cy: -70 + h * 92, r: rnd(2.5, 5.5), fill: ['#fff4c2', '#f7dc78', '#eec65a', '#fffbe8'][Math.floor(rnd(0, 4))] });
  }
  return { g, x, y };
});

/* fruit on the tree */
const fruits = SPOTS.map(([x, y], i) => {
  const outer = el(hero, 'g');
  el(outer, 'path', { d: `M0 0 Q6 28 0 ${44 + (i % 3) * 12}`, stroke: '#6b7a2a', 'stroke-width': 4, fill: 'none' });
  const holder = el(outer, 'g', { transform: `translate(0 ${96 + (i % 3) * 12}) scale(.4)` });
  const green = mango(holder, 'raw', false), gold = mango(holder, 'ripe', false);
  return { outer, green, gold, x, y: y - 40 };
});

/* rain and drip */
const rain = el(hero, 'g', { stroke: '#4f8fb5', 'stroke-width': 5, 'stroke-linecap': 'round' });
const drops = Array.from({ length: 46 }, () => ({ n: el(rain, 'line'), x: rnd(150, 850), y: rnd(0, 700), v: rnd(.7, 1.3) }));
const drip = el(hero, 'g');
el(drip, 'path', { d: 'M80 868 C240 850 340 884 452 868', stroke: '#2b2417', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' });
const dripDrops = [0, 1, 2].map(() => el(drip, 'path', { d: 'M0 -14 C8 -2 11 2 11 7 A11 11 0 0 1 -11 7 C-11 2 -8 -2 0 -14 Z', fill: '#4f8fb5' }));
const wet = el(drip, 'ellipse', { cx: 452, cy: 888, rx: 50, ry: 9, fill: '#5d2410', opacity: .5 });

/* six month dial */
const dial = el(hero, 'g');
el(dial, 'circle', { cx: 850, cy: 250, r: 92, fill: '#fffaf0', stroke: '#1f4d2b', 'stroke-width': 4 });
const C = 2 * Math.PI * 74;
const arc = el(dial, 'circle', { cx: 850, cy: 250, r: 74, fill: 'none', stroke: '#f6a21e', 'stroke-width': 15, 'stroke-dasharray': C, transform: 'rotate(-90 850 250)' });
const monthNo = el(dial, 'text', { x: 850, y: 281, 'text-anchor': 'middle', 'font-family': 'Fraunces, serif', 'font-size': 64, 'font-weight': 700, fill: '#1f4d2b' });
el(dial, 'text', { x: 850, y: 222, 'text-anchor': 'middle', 'font-family': 'Poppins, sans-serif', 'font-size': 19, fill: '#2b2417' }).textContent = 'month';

/* the big mango (hero + finale) and the variety line-up */
const big = el(hero, 'g'); mango(big);
const line = el(hero, 'g');
const kinds = [['ripe', 'Banganapalli', 'బంగాణపల్లి', 1.08, 1], ['dash', 'Dasheri', 'దషేరి', .8, 1.22], ['kesar', 'Kesar', 'కేసరి', .92, .98], ['kalasa', 'Panchadara Kalasa', 'పంచదార కలశ', .8, 1]]
  .map(([fill, en, te, w, h], i) => {
    const g = el(line, 'g'), m = el(g, 'g');
    mango(m, fill).setAttribute('transform', `scale(${w * .74} ${h * .74})`);
    const label = (txt, y, size, font, colour) => { el(g, 'text', { x: 0, y, 'text-anchor': 'middle', 'font-size': size, 'font-family': font, 'font-weight': 700, fill: colour, stroke: '#fbf3e2', 'stroke-width': 8, 'paint-order': 'stroke' }).textContent = txt; };
    label(en, 172, 28, 'Fraunces, serif', '#1f4d2b');
    label(te, 214, 26, '"Noto Serif Telugu", serif', '#a8480b');
    return g;
  });

/* crate */
const crateBack = el(hero, 'g');
el(crateBack, 'path', { d: 'M215 640 L785 640 L760 700 L240 700 Z', fill: '#7a4a22' });
const heap = el(hero, 'g');
const pile = [[320, 650, -30], [440, 645, 12], [560, 652, -14], [678, 646, 28], [380, 595, 20], [505, 590, -22], [625, 598, 8], [445, 535, -10], [560, 538, 24]]
  .map(([x, y, r], i) => { const g = el(heap, 'g'); mango(g, i % 4 === 2 ? 'kesar' : 'ripe', i > 6); return { g, x, y, r }; });
const crate = el(hero, 'g');
el(crate, 'path', { d: 'M215 668 L785 668 L752 880 L248 880 Z', fill: '#b97a3d' });
[668, 742, 816].forEach((y, i) => el(crate, 'path', { d: `M${215 + i * 11.5} ${y} L${785 - i * 11.5} ${y} L${774 - i * 11.5} ${y + 58} L${226 + i * 11.5} ${y + 58} Z`, fill: '#cf9150', stroke: '#8a5526', 'stroke-width': 4 }));
el(crate, 'circle', { cx: 500, cy: 774, r: 78, fill: '#fffaf0', stroke: '#8a5526', 'stroke-width': 5 });
el(crate, 'image', { href: 'mark.svg', x: 447, y: 706, width: 106, height: 136 });

/* ---------- scroll choreography ---------- */
const story = $('#story'), copies = [...document.querySelectorAll('.copy')];
const mobile = matchMedia('(max-width:820px)');
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const set = (n, x, y, s = 1, r = 0) => n.setAttribute('transform', `translate(${x} ${y}) rotate(${r}) scale(${s})`);
const grow = (n, ox, oy, s) => n.setAttribute('transform', `translate(${ox} ${oy}) scale(${Math.max(s, .001)}) translate(${-ox} ${-oy})`);
const show = (n, o) => { n.style.opacity = o; n.style.display = o < .01 ? 'none' : ''; };
let p = 0, target = 0, raining = 0, scene = -1;

function read() {
  const r = story.getBoundingClientRect();
  const travel = r.height - innerHeight;                   // 0 while the window has no size yet
  target = travel > 0 ? clamp(-r.top / travel) * 6 : 0;    // 0..6, one unit per scene
}

function draw(time) {
  // intro: big mango rolls in, then shrinks into the soil where the tree grows
  const intro = calm.matches ? 1 : ease(time / 1400);
  const sink = span(p, .15, .85);
  show(big, 1 - span(p, .65, .9));
  set(big, 500 + (1 - intro) * -520, 600 + sink * 250 + (calm.matches ? 0 : Math.sin(time / 900) * 8 * (1 - sink)), 1.75 - sink * 1.55, (1 - intro) * -320 + sink * 90);

  const treeIn = span(p, .55, 1.05), treeOut = span(p, 4.5, 4.85);
  show(treeG, treeIn * (1 - treeOut));
  grow(treeG, 500, 880, .35 + treeIn * .65);
  grow(trunk, 500, 858, .5 + span(p, .6, 1.2) * .5);
  grow(canopy, 500, 520, .3 + span(p, .7, 1.45) * .7);

  flowers.forEach((f, i) => {
    const s = span(p, 1.5 + i * .04, 1.85 + i * .04), gone = span(p, 3.35, 3.75);
    show(f.g, s * (1 - gone));
    set(f.g, f.x, f.y, s * 1.15);
  });
  fruits.forEach((f, i) => {
    const s = span(p, 3.4 + i * .02, 4.2 + i * .02), gold = span(p, 4.05, 4.45);
    show(f.outer, s * (1 - treeOut));
    set(f.outer, f.x, f.y, .35 + s * .65, calm.matches ? 0 : Math.sin(time / 800 + i) * 3);
    f.green.style.opacity = 1; f.gold.style.opacity = gold;
  });

  raining = span(p, 2.55, 2.8) * (1 - span(p, 3.0, 3.2));
  show(rain, raining);
  drops.forEach(d => {
    const y = calm.matches ? d.y : (d.y + time * .45 * d.v) % 700;
    d.n.setAttribute('x1', d.x); d.n.setAttribute('y1', y + 120); d.n.setAttribute('x2', d.x - 6); d.n.setAttribute('y2', y + 148);
  });
  show(drip, span(p, 3.0, 3.2) * (1 - span(p, 3.45, 3.65)));
  dripDrops.forEach((n, i) => set(n, 452, 862 + ((time / 700 + i / 3) % 1) * 22, .9));
  wet.setAttribute('rx', 40 + Math.sin(time / 500) * 8);

  show(dial, span(p, 3.55, 3.8) * (1 - treeOut));
  const months = span(p, 3.6, 4.45);
  arc.setAttribute('stroke-dashoffset', C * (1 - months));
  monthNo.textContent = Math.max(1, Math.ceil(months * 6));
  dial.setAttribute('transform', mobile.matches ? 'translate(-70 -40)' : '');
  $('#dusk').setAttribute('opacity', (span(p, 2.45, 2.75) - span(p, 3.0, 3.3)) * .55);

  const varIn = span(p, 4.6, 5.0), varOut = span(p, 5.45, 5.8);
  show(line, varIn * (1 - varOut));
  kinds.forEach((g, i) => {
    const wide = [[170, 520], [390, 520], [610, 520], [840, 520]][i];
    const tall = [[330, 350], [670, 350], [330, 750], [670, 750]][i];
    const [x, y] = mobile.matches ? tall : wide;
    set(g, 500 + (x - 500) * varIn, y + Math.sin(time / 900 + i * 1.6) * (calm.matches ? 0 : 8), mobile.matches ? 1.02 : .92);
  });

  const box = span(p, 5.5, 5.8);
  [crateBack, crate].forEach(n => { show(n, box); n.setAttribute('transform', `translate(0 ${(1 - box) * 260})`); });
  pile.forEach((m, i) => {
    const s = span(p, 5.65 + i * .028, 5.82 + i * .028);
    show(m.g, s > 0 ? 1 : 0);
    set(m.g, m.x, m.y - (1 - s) * 700, .62, m.r + (1 - s) * 180);
  });

  shadow.setAttribute('rx', 170 + treeIn * 120);
  show(shadow, 1 - varIn * (1 - varOut));
}

function frame(time) {
  p = calm.matches ? target : p + (target - p) * .14;
  const now = Math.min(6, Math.floor(p + .45));
  if (now !== scene) { scene = now; copies.forEach(c => c.classList.toggle('on', +c.dataset.s === scene)); }
  $('.rail i').style.height = (p / 6 * 100) + '%';
  $('.hint').textContent = scene === 6 ? 'start again ↑' : 'tap ↓';
  if (story.getBoundingClientRect().bottom > 0) draw(time);
  requestAnimationFrame(frame);
}
addEventListener('scroll', read, { passive: true });
addEventListener('resize', read);
read(); p = target; requestAnimationFrame(frame);

/* ---------- tap to move one scene ---------- */
let goal = 0, tapped = -1e4;
$('.stage').addEventListener('click', e => {
  if (e.target.closest('a')) return;
  const travel = story.offsetHeight - innerHeight;
  read();                                    // use where the page is right now
  const from = e.timeStamp - tapped < 1200 ? goal : Math.floor(target + .05);   // quick taps keep moving on
  const next = from >= 6 ? 0 : from + 1;
  goal = next; tapped = e.timeStamp;
  scrollTo({ top: story.offsetTop + next / 6 * travel, behavior: calm.matches ? 'auto' : 'smooth' });
});

/* ---------- booking ---------- */
$('#wa').addEventListener('click', e => {
  e.preventDefault();
  const variety = document.querySelector('input[name=v]:checked').value;
  const text = encodeURIComponent(`Namaste! I want to rent a ${variety} mango tree for the 2027 season.`);
  window.open(`https://wa.me/${WHATSAPP}?text=${text}`, '_blank', 'noopener');
});
