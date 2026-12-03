// SOURCE OF TRUTH for the vault SVG in quantum.html, section 03
// chapter 02 (the <svg id="vtSvg"> block). One vanishing point governs
// every receding edge so the parallels genuinely converge; hand-editing
// the SVG quietly breaks the projection, so change THIS file and
// regenerate instead:
//   node tools/vault-gen.js   -> writes vault-inner.svg.txt
// then replace the inner markup of <svg id="vtSvg"> with the output.
// Line weights: silhouette 2.6 / structure 1.7 / detail 1.05 /
// hairline 0.6, one hierarchy for the whole drawing.
const fs = require('fs');
const VP = { x: 1400, y: -180 };
const T = 0.1; // recede fraction for the vault body
const r = (p, t = T) => [p[0] + (VP.x - p[0]) * t, p[1] + (VP.y - p[1]) * t];
const f = (n) => +n.toFixed(1);
const pts = (a) => a.map((p) => f(p[0]) + ',' + f(p[1])).join(' ');

// ---- vault body
const FTL = [44, 150], FTR = [314, 150], FBR = [314, 500], FBL = [44, 500];
const BTL = r(FTL), BTR = r(FTR), BBR = r(FBR);
// depth interpolators on the side face
const sideTop = (u) => [FTR[0] + (BTR[0] - FTR[0]) * u, FTR[1] + (BTR[1] - FTR[1]) * u];
const sideBot = (u) => [FBR[0] + (BBR[0] - FBR[0]) * u, FBR[1] + (BBR[1] - FBR[1]) * u];
const sideP = (u, s) => { const t = sideTop(u), b = sideBot(u); return [t[0], t[1] + s * (b[1] - t[1])]; };
const topFront = (v) => [FTL[0] + (FTR[0] - FTL[0]) * v, 150];
const topBack = (v) => [BTL[0] + (BTR[0] - BTL[0]) * v, BTL[1] + (BTR[1] - BTL[1]) * v];

// ---- plinth (deeper recede so the vault's back corner lands on it)
const PT = 0.12;
const PFL = [20, 516], PFR = [372, 516], PBRy = [372, 564];
const PBL = r(PFL, PT), PBR = r(PFR, PT), PBRb = r(PBRy, PT);

let s = [];
const L = (x1, y1, x2, y2, cls, extra = '') => s.push(`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="${cls}"${extra}/>`);
const P = (d, cls, extra = '') => s.push(`<path d="${d}" class="${cls}"${extra}/>`);
const PL = (arr, cls, extra = '') => s.push(`<polygon points="${pts(arr)}" class="${cls}"${extra}/>`);
const PLl = (arr, cls, extra = '') => s.push(`<polyline points="${pts(arr)}" class="${cls}"${extra}/>`);

// ================= PLINTH (emerald from the start) =================
s.push('<g class="vtPlinth">');
PL([PFL, PFR, PBR, PBL], 'vtP2');                       // top face
PL([PFL, PFR, [372, 564], [20, 564]], 'vtP1');          // front face
PL([PFR, PBR, PBRb, [372, 564]], 'vtP2');               // side face
L(20, 540, 372, 540, 'vtPh');                            // front face reveal line
s.push(`<text x="196" y="547" class="vtPlab">STARKNET</text>`);
s.push(`<text x="196" y="586" class="vtPnote">STARK PROOFS: HASH-BASED, POST-QUANTUM BY CONSTRUCTION</text>`);
s.push('</g>');

// ================= SHELL (blue before, emerald after) =================
s.push('<g class="vtShell">');
// top face ribs (detail) + side ribs
for (const v of [0.22, 0.42, 0.62, 0.82]) { const a = topFront(v), b = topBack(v); L(a[0], a[1], b[0], b[1], 'vtD'); }
for (const u of [0.34, 0.64]) { const a = sideTop(u), b = sideBot(u); L(a[0], a[1], b[0], b[1], 'vtD'); }
// vent on the side face: frame + 4 slats along the depth direction
{
  const c = [[0.18, 0.42], [0.72, 0.42], [0.72, 0.58], [0.18, 0.58]].map(([u, sv]) => sideP(u, sv));
  PL(c, 'vtD');
  for (const sv of [0.452, 0.484, 0.516, 0.548]) L(...sideP(0.22, sv), ...sideP(0.68, sv), 'vtH');
}
// structure edges
PL([FTL, FTR, BTR, BTL], 'vtS');                         // top face
PL([FTR, BTR, BBR, FBR], 'vtS');                         // side face
// door + inner frame
s.push(`<rect x="88" y="178" width="202" height="294" rx="10" class="vtS"/>`);
s.push(`<rect x="96" y="186" width="186" height="278" rx="7" class="vtH"/>`);
// hinges: two assemblies, three knuckles each, pin line through
for (const hy of [214, 388]) {
  L(76, hy - 4, 76, hy + 52, 'vtD');                     // pin
  for (let k = 0; k < 3; k++) s.push(`<rect x="${k % 2 ? 70 : 66}" y="${hy + k * 16}" width="12" height="13" rx="2.5" class="vtD"/>`);
}
// rivets seated on the front frame band
for (const [rx, ry] of [[54, 162], [304, 162], [54, 488], [176, 160], [54, 325], [176, 490]]) {
  s.push(`<circle cx="${rx}" cy="${ry}" r="2.6" class="vtD"/><circle cx="${rx}" cy="${ry}" r="0.9" class="vtH"/>`);
}
// silhouette last, heaviest
PL([FTL, BTL, BTR, BBR, FBR, FBL], 'vtSil');
L(FTL[0], FTL[1], FTR[0], FTR[1], 'vtSil');
L(FTR[0], FTR[1], FBR[0], FBR[1], 'vtSil');
s.push('</g>');

// ================= GLASS + ASSETS (gray, never change) =================
s.push('<g class="vtAssets">');
s.push(`<rect x="118" y="200" width="138" height="114" rx="12" class="vtGf"/>`);
L(129, 306, 159, 208, 'vtGl'); L(145, 308, 175, 210, 'vtGl');   // glints

// ================= THE HOARD =================
// The chamber is a vault filling up, not a tray of samples. It runs
// 200-314 now (was 206-306), and the pile inside it stands ~80px tall
// against the ~35px it used to: the visible coin mass is what grew,
// more than the frame did.
// NOTHING HERE ANIMATES, measured rather than asserted: across a full
// send sequence the coin mass changes 65 pixels out of 30,912, which
// is antialiasing. Measure it with the CHAMBER FRAME EXCLUDED (x
// 124-250, y 230-308, inside the glass rect's own edges): the frame
// recolours blue to emerald on send, and including its edges inflated
// the first reading to 682 before that was caught. Re-measure that way
// after any change here rather than trusting the eye.
// WHY THE WINDOW STOPS AT THE CARD, decided on measured geometry, not
// taste: extending the glass to the full plate height would add 124px
// of chamber, but the signature-verifier card (116-258 x 334-392) is
// WIDER than the window and covers it edge to edge, and a gauge plate
// large enough to carry the dial and its label (124-240 x 402-456)
// covers 84% of the remaining width. Only about 21% of that added
// chamber could ever be seen, in two thin bands and two narrow
// columns, so the hoard would read chopped. Stopping at the card's top
// edge instead leaves the card and the gauge on solid black, which is
// exactly the ground they have today: their contrast is unchanged by
// construction rather than defended by darkening coins behind them.
// THE THREE MARKS RIDE COINS now, front rank, face-on, resting on the
// floor at d=0.05, drawn last so nothing occludes them. MR=14.5
// against neighbours of r=8-11: larger, and deliberately so, because
// at the front rank's own radius a mark would sit on a 16-22px disc
// and the glyphs stop reading. A silver dollar among dimes is what a
// hoard looks like anyway.
// KNOWN, MEASURED COST: at 375 the whole drawing scales by 0.546, so a
// marked coin lands at 15.8px across against the 18px the separate
// hero discs used to give. A real regression on mobile, accepted
// rather than hidden. MR is the only dial: 26px gave 14.2px and read
// worse, and 29px was chosen to hold as much of the 18 as the pile's
// own scale allows. If the crop ever fails, raise MR against a
// screenshot at 375, not against this comment.
// PACKING is a real drop simulation: every coin falls until it lands
// on the floor quad or on the highest already-placed coin that
// overlaps it within its own depth layer. That is what builds a heap
// instead of a scatter, and it makes the invariant below checkable.
const CH = { x0: 120, y0: 202, x1: 310 };
const FT = 0.075;
const floorY = (d) => CH.x1 + (VP.y - CH.x1) * FT * d;
const floorL = (d) => CH.x0 + (VP.x - CH.x0) * FT * d;
const floorR = (d) => Math.min(254 + (VP.x - 254) * FT * d, 254);
// THE CREST IS A MOUND CURVE, BY DESIGN. Do not simplify it back to a
// constant. A flat cap was tried and the hoard read as a box filled to
// a line, which is not what a heap looks like; the limit curves
// instead, highest at the chamber's middle and falling toward both
// walls, and the profile then emerges from the packing rather than
// being drawn. Only a screenshot catches this: change it and look, or
// do not change it.
const CREST = (x) => 250 - 22 * Math.sin(Math.PI * Math.max(0, Math.min(1, (x - 118) / 138)));
const OVER = 1.3;             // how far a coin settles into the one below
let _s = 20260820;
const rnd = () => (_s = (_s * 1103515245 + 12345) % 2147483648) / 2147483648;
const rr = (a, b) => a + (b - a) * rnd();

const coins = [];
// where a coin of radius r at depth d would come to rest if dropped at
// x: the floor, or the top of the highest already-placed coin in its
// own depth layer that it overlaps. Computing this WITHOUT committing
// is what lets the packer choose.
function landing(x, d, r) {
  let baseY = floorY(d), on = 'floor';
  for (const c of coins) {
    if (c.hero) continue;                              // nothing piles on the marked coins: they are the front rank
    if (Math.abs(c.d - d) > 0.24) continue;            // only the same depth layer can support
    if (Math.abs(c.x - x) > (c.r + r) * 0.72) continue;
    const cand = c.baseY - 2 * c.ry + OVER;
    if (cand < baseY) { baseY = cand; on = c; }
  }
  return { baseY, on };
}
function commit(x, d, r, ry, cls, land, hero) {
  const coin = { x, d, r, ry, cls, baseY: land.baseY, on: land.on, hero: !!hero };
  coins.push(coin);
  return coin;
}
// GREEDY DENSEST LANDING, AND THIS IS WHAT TURNED A SCATTER INTO A
// MASS. Do not simplify it back to a single random drop. Dropping at
// one uniformly random x builds TOWERS WITH HOLLOWS between them,
// because a coin that happens to land on an existing stack stays
// there, and the drawing then reads as scattered bubbles with dark
// gaps. Trying SIXTEEN positions and committing the one that lands
// LOWEST fills the valleys first, which is how a heap actually forms.
// This and the mound curve above were both failures a screenshot
// found, not requirements from the brief.
function bestDrop(d, r, ry, cls) {
  const lo = floorL(d), hi = floorR(d);
  if (hi - lo < r * 1.4) return null;
  let best = null;
  for (let t = 0; t < 16; t++) {
    const x = rr(lo + r * 0.15, hi - r * 0.15);
    const land = landing(x, d, r);
    if (land.baseY - 2 * ry < CREST(x)) continue;      // would overtop the mound
    if (!best || land.baseY > best.land.baseY) best = { x, land };
  }
  return best ? commit(best.x, d, r, ry, cls, best.land) : null;
}
// the three marked coins go in FIRST so the heap packs around them,
// but they are rendered last so they sit in front of everything
const MR = 14.5;
const MARKED = [{ x: 145, m: 'btc' }, { x: 187, m: 'eth' }, { x: 229, m: 'strk' }];
for (const h of MARKED) h.coin = commit(h.x, 0.05, MR, MR, 'vtCoin1', landing(h.x, 0.05, MR), true);
// then the bank, back to front; counts follow each band's own floor
// width, which narrows as the floor recedes right
function band(n, d0, d1, r0, r1, cls) {
  for (let i = 0; i < n; i++) {
    const r = rr(r0, r1), k = rnd();
    const ry = k < 0.32 ? r * 0.3 : (k < 0.55 ? r * 0.66 : r);
    bestDrop(rr(d0, d1), r, ry, cls);
  }
}
band(16, 0.72, 0.98, 5.0, 6.5, 'vtCoin3');
band(26, 0.38, 0.70, 6.5, 8.5, 'vtCoin2');
band(34, 0.04, 0.36, 8.0, 11.0, 'vtCoin1');

// ---- assertions: on the floor quad, or landed on a placed coin ----
// THESE ARE LOAD-BEARING. They are not a formality: during authoring
// they refused this file's own crest coins, which were perching past
// the edge of the supports they were meant to rest on, and the fix was
// to CLAMP the placement to the invariant rather than widen the
// tolerance. If a coin will not fit, move the coin; relaxing a bound
// here buys a floating coin that no screenshot will catch, because a
// heap hides its own mistakes.
let onFloor = 0, stacked = 0;
for (const c of coins) {
  if (c.on === 'floor') {
    if (Math.abs(c.baseY - floorY(c.d)) > 0.01) throw new Error('coin base off its floor baseline');
    if (c.x < floorL(c.d) - c.r * 0.2 || c.x > floorR(c.d) + c.r * 0.2) throw new Error('coin base outside the floor quad');
    onFloor++;
  } else {
    const sup = c.on;
    if (Math.abs(c.baseY - (sup.baseY - 2 * sup.ry + OVER)) > 0.01) throw new Error('coin not resting on its support');
    if (Math.abs(c.x - sup.x) > (sup.r + c.r) * 0.72) throw new Error('coin overhangs its support');
    if (Math.abs(c.d - sup.d) > 0.24) throw new Error('coin resting across depth layers');
    stacked++;
  }
  if (c.baseY - 2 * c.ry < CREST(c.x) - 0.01) throw new Error('pile overtops the mound');
}
const crest = Math.min.apply(null, coins.map((c) => c.baseY - 2 * c.ry));
console.log('hoard: ' + coins.length + ' coins (' + onFloor + ' on the floor quad, ' + stacked + ' stacked), 3 of them marked; crest y=' + crest.toFixed(1) + ', floor y=' + floorY(0).toFixed(0));

s.push('<clipPath id="vtChamber"><rect x="119" y="201" width="136" height="112" rx="11"/></clipPath>');
s.push('<g clip-path="url(#vtChamber)">');
PLl([[CH.x0, CH.x1], [floorL(1), floorY(1)]], 'vtFloor');
PLl([[floorL(1), floorY(1)], [floorR(1), floorY(1)]], 'vtFloor');
for (const c of coins) {
  if (c.hero) continue;
  const cy = c.baseY - c.ry;
  if (Math.abs(c.ry - c.r) < 0.01) s.push(`<circle cx="${f(c.x)}" cy="${f(cy)}" r="${f(c.r)}" class="${c.cls}"/>`);
  else s.push(`<ellipse cx="${f(c.x)}" cy="${f(cy)}" rx="${f(c.r)}" ry="${f(c.ry)}" class="${c.cls}"/>`);
}
// the marked coins, in front of the mass. Opaque bodies so no coin
// shows through a mark; Bitcoin and Starknet bring their own rim,
// Ethereum is a bare glyph and gets the rim that makes it the same
// object as the other two.
const HY = MARKED[0].coin.baseY - MR;
for (const h of MARKED) s.push(`<circle cx="${h.x}" cy="${f(HY)}" r="${MR}" class="vtHeroDisc"/>`);
s.push(`<circle cx="187" cy="${f(HY)}" r="${MR}" class="vtEthRing"/>`);
// BITCOIN: public domain, path data verbatim from
// assets/img/bitcoin-logo.svg (itself verbatim from bitcoin.org's
// press-kit logotop.svg). Disc as a gray outline instead of the orange
// fill, the B as gray ink. Not redrawn. Fitted to the 26px coin.
{
  const sc = (MR * 2) / 39.119, tx = 145 - MR - 0.893 * sc, ty = HY - MR - 0.469 * sc;
  s.push(`<g transform="translate(${f(tx)},${f(ty)}) scale(${sc.toFixed(6)})"><g transform="matrix(0.61129216,0,0,0.61129216,-118.80398,-25.96802)">`);
  s.push('<path d="m258.845 82.989c-4.274 17.143-21.637 27.576-38.782 23.301-17.138-4.274-27.571-21.638-23.295-38.78 4.272-17.145 21.635-27.579 38.775-23.305 17.144 4.274 27.576 21.64 23.302 38.784z" class="vtBtcDisc"/>');
  s.push('<path d="m241.91 70.689c0.637-4.258-2.605-6.547-7.038-8.074l1.438-5.768-3.511-0.875-1.4 5.616c-0.923-0.23-1.871-0.447-2.813-0.662l1.41-5.653-3.509-0.875-1.439 5.766c-0.764-0.174-1.514-0.346-2.242-0.527l0.004-0.018-4.842-1.209-0.934 3.75c0 0 2.605 0.597 2.55 0.634 1.422 0.355 1.679 1.296 1.636 2.042l-1.638 6.571c0.098 0.025 0.225 0.061 0.365 0.117-0.117-0.029-0.242-0.061-0.371-0.092l-2.296 9.205c-0.174 0.432-0.615 1.08-1.609 0.834 0.035 0.051-2.552-0.637-2.552-0.637l-1.743 4.019 4.569 1.139c0.85 0.213 1.683 0.436 2.503 0.646l-1.453 5.834 3.507 0.875 1.439-5.772c0.958 0.26 1.888 0.5 2.798 0.726l-1.434 5.745 3.511 0.875 1.453-5.823c5.987 1.133 10.489 0.676 12.384-4.739 1.527-4.36-0.076-6.875-3.226-8.515 2.294-0.529 4.022-2.038 4.483-5.155zm-8.022 11.249c-1.085 4.36-8.426 2.003-10.806 1.412l1.928-7.729c2.38 0.594 10.012 1.77 8.878 6.317zm1.086-11.312c-0.99 3.966-7.1 1.951-9.082 1.457l1.748-7.01c1.982 0.494 8.365 1.416 7.334 5.553z" class="vtBtcB"/>');
  s.push('</g></g>');
}
// ETHEREUM: no branded asset file is copied; the octahedron is DRAWN
// from the mark's canonical proportions (fractions of its own height:
// width 0.61404, upper waist 0.50927, upper inner vertex 0.69069,
// lower shoulders 0.56747, lower inner vertex 0.74879), monoline, gray.
// LICENCE POSITION, checked 2026-08-20 (not legal advice, just what the
// pages say): ethereum.org/en/assets carries the downloadable logo
// files with NO licence statement on the page. ethereum.org's terms of
// use license non-code content, "such as data files, text, music,
// audio files or other sounds, photographs, videos, or other images",
// under CC BY 4.0, but reserve marks separately: "the Foundation logo
// and all related names, logos, product and service names, designs and
// slogans" ... "You must not use such marks without the prior written
// permission of the Foundation." So the permissive content licence and
// the reserved-marks clause point opposite ways for a logo file, and
// we hold no written permission. Hence the shape is drawn from
// geometry rather than lifted from their file, which is also why this
// stays a monoline gray glyph and never the brand colorway. Bitcoin
// (public domain) and Starknet (ours) are lifted verbatim; only this
// one is drawn.
{
  const H = MR * 2 * 0.846, cx = 187, top = HY - H / 2, hw = 0.30702 * H;
  const y = (fr) => top + fr * H;
  PLl([[cx, y(0)], [cx + hw, y(0.50927)], [cx, y(0.69069)], [cx - hw, y(0.50927)], [cx, y(0)]], 'vtMk');
  L(cx, y(0), cx, y(0.69069), 'vtMkh');
  PLl([[cx - hw, y(0.56747)], [cx, y(0.74879)], [cx + hw, y(0.56747)]], 'vtMk');
  PLl([[cx - hw, y(0.56747)], [cx, y(1)], [cx + hw, y(0.56747)]], 'vtMk');
  L(cx, y(0.74879), cx, y(1), 'vtMkh');
}
// STARKNET: ours, rendered in the neutral asset gray. SETTLED
// 2026-08-22, do not reopen: never the brand colorway, because one
// exception for our own logo would break the neutral-assets rule that
// makes the colour argument legible (same rule as Xanadu's
// colour-delegating logo).
// 2026-12-03: the NEW Starknet logo (star, wing with its cut-out slit,
// dot). Glyph paths are the ones in assets/img/starknet-glyph.svg, a
// TRACE of the owner's picture, not an official vector (Starknet had not
// published one yet; the 2023 navy-and-coral paths that sat here were
// lifted verbatim from starknet.io). The new logo is one colour, so all
// three pieces take the ink treatment (vtStrkSw retired) and the slit is
// a second subpath of the wing under evenodd. The disc outline is the
// same coin circle as before (r 19.747 about the viewBox centre).
{
  const sc = (MR * 2) / 40, tx = 229 - MR - 0.041 * sc, ty = HY - MR - 0.813 * sc;
  s.push(`<g transform="translate(${f(tx)},${f(ty)}) scale(${sc.toFixed(6)})" class="vtStrk">`);
  s.push('<path d="M0.294 20.813A19.747 19.747 0 1 0 39.788 20.813A19.747 19.747 0 1 0 0.294 20.813Z" class="vtStrkDisc"/>');
  s.push('<path d="M11.071 16.113C11.151 16.053 11.211 15.903 11.331 15.523C11.371 15.353 11.441 15.153 11.471 15.083C11.501 15.013 11.551 14.843 11.591 14.713C11.751 14.153 11.961 13.953 12.531 13.793C12.681 13.743 12.861 13.693 12.931 13.663C13.001 13.633 13.221 13.573 13.411 13.513C13.831 13.393 13.901 13.363 13.951 13.263C14.051 13.073 13.951 12.993 13.431 12.823C13.191 12.753 12.851 12.633 12.651 12.573C11.931 12.333 11.771 12.173 11.591 11.533C11.551 11.393 11.481 11.153 11.431 11.013C11.381 10.873 11.311 10.643 11.281 10.513C11.201 10.233 11.131 10.143 10.991 10.133C10.831 10.133 10.811 10.163 10.391 11.473C10.151 12.213 10.061 12.303 9.281 12.553C7.981 12.963 7.991 12.953 7.951 13.083C7.911 13.233 8.031 13.323 8.401 13.443C8.541 13.483 8.751 13.553 8.881 13.593C9.001 13.633 9.241 13.713 9.401 13.763C10.111 13.983 10.101 13.973 10.591 15.543C10.791 16.173 10.871 16.273 11.071 16.113Z" class="vtStrkInk"/>');
  s.push('<path fill-rule="evenodd" clip-rule="evenodd" d="M15.831 31.333C16.351 31.293 17.001 31.213 17.251 31.163C18.111 30.973 18.991 30.703 19.531 30.473C19.671 30.413 19.791 30.363 19.801 30.363C19.841 30.363 20.541 30.023 20.661 29.943C20.731 29.903 20.901 29.813 21.021 29.753C21.581 29.483 22.761 28.693 23.371 28.183C25.281 26.573 26.801 24.803 28.231 22.503C28.491 22.083 28.801 21.593 28.931 21.403C29.001 21.293 29.141 21.073 29.231 20.923C31.241 17.833 32.801 16.233 34.581 15.423C35.291 15.103 35.311 14.993 34.821 14.213C33.501 12.103 31.701 10.673 29.641 10.093C29.471 10.053 29.251 9.983 29.161 9.963C28.921 9.893 28.701 9.843 28.271 9.793C25.371 9.403 23.061 9.963 20.941 11.573C20.141 12.183 19.341 12.993 18.371 14.173C18.181 14.413 17.901 14.773 17.621 15.163C17.161 15.773 17.091 15.883 16.881 16.173C16.771 16.323 16.641 16.503 16.591 16.573C16.541 16.643 16.331 16.933 16.131 17.213C15.921 17.493 15.681 17.823 15.591 17.933C15.501 18.053 15.391 18.203 15.351 18.263C15.231 18.413 14.621 19.163 14.421 19.403C13.821 20.123 12.711 21.123 11.971 21.633C10.251 22.793 8.041 23.303 5.881 23.053C5.201 22.973 4.601 22.883 4.461 22.853C3.971 22.723 3.721 22.963 3.881 23.413C4.251 24.513 5.541 26.433 6.701 27.633C7.351 28.303 7.881 28.753 8.711 29.353C9.141 29.653 10.131 30.213 10.521 30.373C10.611 30.403 10.761 30.473 10.871 30.523C10.971 30.573 11.131 30.633 11.221 30.663C11.301 30.693 11.481 30.753 11.611 30.803C12.721 31.213 14.501 31.433 15.831 31.333ZM14.251 30.593C13.181 30.443 12.781 30.363 12.131 30.173C11.831 30.083 11.541 29.983 11.491 29.963C11.441 29.943 11.301 29.873 11.171 29.833C10.701 29.643 10.611 29.503 10.751 29.203C10.881 28.923 10.951 28.903 11.641 28.923C14.541 29.013 17.221 28.033 19.411 26.063C20.751 24.863 21.471 24.033 23.621 21.163C24.151 20.473 24.611 19.853 24.651 19.803C27.061 16.763 28.481 15.643 30.651 15.073C31.101 14.963 31.401 14.933 32.111 14.923L32.761 14.923L32.831 14.993C33.101 15.243 33.021 15.443 32.431 15.893C31.961 16.273 31.301 16.913 30.791 17.513C29.941 18.503 29.211 19.543 28.051 21.373C27.281 22.593 27.291 22.563 26.941 23.103C26.751 23.393 26.681 23.493 26.291 24.013C25.571 24.973 24.821 25.823 24.021 26.583C23.481 27.103 23.211 27.333 22.491 27.913C21.661 28.583 20.101 29.463 19.111 29.823C19.011 29.863 18.871 29.923 18.791 29.953C18.661 30.003 17.931 30.233 17.641 30.303C17.461 30.343 16.801 30.473 16.351 30.543C15.971 30.603 14.581 30.633 14.251 30.593Z" class="vtStrkInk"/>');
  s.push('<path d="M27.841 29.363A2.25 2.25 0 1 0 32.341 29.363A2.25 2.25 0 1 0 27.841 29.363Z" class="vtStrkInk"/>');
  s.push('</g>');
}
s.push('</g>');
// no contents caption here any more (deleted 2026-08-22). The band
// between the glass (bottom 314) and the card (top 334) is now 20px of
// bare plate, crossed only by the right stile's run, which matches the
// 14px of bare plate below the card: the plate keeps a rhythm of
// module, gap, module rather than module, label, module.
s.push('</g>');

// ================= BOLTS + SOCKETS =================
s.push('<g class="vtBolts">');
for (const [i, by] of [216, 286, 356, 426].entries()) {
  s.push(`<path d="M300 ${by - 8} h10 v16 h-10" class="vtSock"/>`);            // socket bracket
  s.push(`<rect x="278" y="${by - 4.5}" width="30" height="9" rx="3.5" class="vtBolt vtBolt${i}"/>`);
}
s.push('</g>');

// ================= GAUGE =================
s.push('<g class="vtGauge">');
s.push(`<circle cx="150" cy="430" r="22" class="vtD"/>`);
s.push(`<circle cx="150" cy="430" r="18.5" class="vtH"/>`);
{
  const cx = 150, cy = 430;
  for (let i = 0; i <= 10; i++) {
    const a = (-215 + i * 25) * Math.PI / 180;
    const r1 = i % 5 === 0 ? 13.2 : 15.2, r2 = 17.6;
    L(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), cx + r2 * Math.cos(a), cy + r2 * Math.sin(a), i % 5 === 0 ? 'vtD' : 'vtH');
  }
  const arc = (a1, a2, cls) => {
    const p1 = [cx + 20 * Math.cos(a1 * Math.PI / 180), cy + 20 * Math.sin(a1 * Math.PI / 180)];
    const p2 = [cx + 20 * Math.cos(a2 * Math.PI / 180), cy + 20 * Math.sin(a2 * Math.PI / 180)];
    P(`M${f(p1[0])} ${f(p1[1])} A20 20 0 0 1 ${f(p2[0])} ${f(p2[1])}`, cls);
  };
  arc(-215, -160, 'vtGr');   // red zone, start of the sweep
  arc(-20, 35, 'vtGg');      // emerald zone, end of the sweep
}
s.push(`<line x1="150" y1="430" x2="150" y2="415.5" class="vtNeedle"/>`);
s.push(`<circle cx="150" cy="430" r="2.2" class="vtD"/>`);
// GAUGE LABEL BAND: y 404-421, x 180-232, and it is threading a gap.
// Bounds, so the next person to move it knows what is around it:
// the card slot's bottom edge at y=392 above, the plinth's receding
// top-face edge at y=432 below (it crosses this area THROUGH the
// transparent shell, which a screenshot caught after a first attempt
// at y=427/438 landed on it), the bolt column at x=278 to the right,
// and the dial itself out to x=172 on the left. The original centered
// position at y=463 ran into the door's inner frame line at y=464.
// Two short lines instead of one long one keeps the right margin.
// the label carries the TENSE, and it is the drawing's only hedge on it
// since the Q-day stamp and the contents caption were deleted. The dial
// reads the shell's condition, so saying WHEN it reads is what a gauge
// label is for, and it dates the fractures by implication instead of by
// disclaimer. Same slot, same two lines, same width envelope as
// VERIFIER / INTEGRITY (9 and 8 characters against 8 and 9), so the
// keep-out rect is unchanged. The card's SHOR-BREAKABLE tag was the
// alternative and was rejected: it would break the before/after
// parallel with the new card's LATTICE.
s.push(`<text x="180" y="410" class="vtNote vtNoteL">INTEGRITY</text>`);
s.push(`<text x="180" y="421" class="vtNote vtNoteL">AT Q-DAY</text>`);
s.push('</g>');

// ================= VERIFIER CARD SLOT =================
s.push('<g class="vtSlotG">');
s.push(`<rect x="116" y="334" width="142" height="58" rx="8" class="vtD"/>`);
s.push(`<clipPath id="vtClip"><rect x="118" y="336" width="138" height="54" rx="7"/></clipPath>`);
s.push('<g clip-path="url(#vtClip)">');
s.push(`<g class="vtCard vtCardOld"><rect x="124" y="342" width="126" height="42" rx="5" class="vtCr"/><rect x="132" y="350" width="11" height="8" rx="1.5" class="vtCrH"/><text x="150" y="357.5" class="vtCwho">SIGNATURE VERIFIER</text><text x="132" y="376" class="vtCname vtCnameR">ECDSA</text><text x="248" y="376" class="vtCtag vtCtagR">SHOR-BREAKABLE</text></g>`);
s.push(`<g class="vtCard vtCardNew"><rect x="124" y="342" width="126" height="42" rx="5" class="vtCg"/><rect x="132" y="350" width="11" height="8" rx="1.5" class="vtCgH"/><text x="150" y="357.5" class="vtCwho">SIGNATURE VERIFIER</text><text x="132" y="376" class="vtCname vtCnameG">FALCON-512</text><text x="248" y="376" class="vtCtag vtCtagG">LATTICE</text></g>`);
s.push('</g></g>');

// ================= FRACTURES + DISPLACED PLATE (red) =================
s.push('<g class="vtWeak">');
// ================= FRACTURES, third increase (2026-08-22) =========
// The first two passes put hairlines on the top face, the side face and
// the front face's left margin, and the drawing stopped reading more
// damaged because THE DOOR PLATE, its largest surface and where the eye
// actually rests, was nearly clean. This pass works the plate: the
// stiles either side of the window, the top rail above it, the band
// below the card, and the lower plate around the gauge.
// FEWER, LONGER RUNS, deliberately, and this is a judgement not a
// compliance: short cracks accumulate into surface texture, while a run
// that travels 260px down a stile reads as structural failure. So this
// added FOUR long mains and six capillaries instead of a dozen short
// scratches, and each stile now carries one full-height fracture.
// THE PRINCIPLE HAS PAID TWICE. The second time was merging the left
// stile: the count went from 11 mains to 10 while total main length
// went UP, 1,128px to 1,149px. Fewer paths carrying more fracture is
// the shape to aim for here, every time.
// NOT ONE on the STARKNET plinth (y > 516): the base layer was never
// the weak part, and that is the whole colour argument.
//
// STOP LINE. THE PLATE IS AT ITS LIMIT AND FRACTURES END HERE. Three
// reasons, and a fourth increase has to argue against them rather than
// around them. (1) The ground still clean is only narrow bands: 14px
// below the card, 12px at the bottom rail, 20px in the caption band.
// Cracks there can only be SHORT, and short cracks read as wear and
// texture, not as damage. (2) The card and the window are now framed by
// fracture on all four sides; more crowds them instead of damaging the
// plate. (3) THE NUMBER: the ECDSA card is down to 35% of the red ink
// on the plate (2,335px of 6,684), from nearly all of it before this
// pass. It still wins the eye because it carries a fill where cracks
// are hairlines, but it wins by less, and it is the most important
// element in the drawing. Fewer and longer was the right shape for
// this pass precisely because a run the height of a stile reads as
// structural failure where ten short ones read as wear.
//
// THE LATTICE IS NOT AFFECTED BY ANY OF THIS, so do not re-raise it.
// It was raised and then measured: cracks retract 0.9s to 1.35s (see
// .vt-on .vtCrack, with capillaries 80ms ahead at .82s) and the FIRST
// lattice stroke does not land until 2.4s. Red ink on the plate reads
// 6,684px before the send, 127px at 2.0s, and 128px at 3.2s with the
// weave in progress; the residual is the dial's own red zone, which is
// scale marking and not damage. So the payoff arrives on a healed
// plate, ~98% of the red already gone, and a busier before-state makes
// the healed after-state read as a BIGGER change, not a smaller one.
//
// ENFORCEMENT, and none of it is by eye. Each crack declares the face
// it lives on and every vertex is asserted inside that face's own quad
// (front 44-314 x 150-500; top 44,150 / 314,150 / 422.6,117 /
// 179.6,117; side 314,150 / 422.6,117 / 422.6,432 / 314,500). Every
// SEGMENT is then tested against the protected regions: the window, the
// card body, the gauge dial, the gauge label, the contents caption and
// the three marked coins. Segment-versus-rectangle and
// segment-versus-circle, not vertex containment, because a crack can
// step over a small target without either end landing in it. The check
// paid for itself by failing a PRE-EXISTING capillary that ended at
// (120,220), four pixels inside the window. It had been there since
// the SECOND increase and no screenshot had caught it, because four
// pixels of hairline inside a glass panel is invisible to the eye and
// obvious to a segment test. Note WHY it was caught: the test is
// segment-versus-rectangle, not vertex containment. A vertex test only
// asks whether an endpoint landed in a protected shape, and a crack
// can step clean over a small target with both ends outside it.
// And the check was PROVEN rather than trusted: run against the old
// data it throws 'crack segment 111,216->120,220 crosses the window',
// and a probe aimed at the dial throws 'crosses the dial face'. If you
// change this file, re-run those two probes; a check nobody has seen
// fail is a check nobody should believe.
const FACES = {
  front: [FTL, FTR, FBR, FBL],
  top: [FTL, FTR, BTR, BTL],
  side: [FTR, BTR, BBR, FBR],
};
const KEEP = [
  { n: 'window', x0: 118, y0: 200, x1: 256, y1: 314 },
  { n: 'card body', x0: 116, y0: 334, x1: 258, y1: 392 },
  { n: 'gauge label', x0: 178, y0: 402, x1: 234, y1: 426 },
];
const KEEPC = [
  { n: 'dial face', x: 150, y: 430, r: 24 },
  { n: 'BTC coin', x: 145, y: HY, r: MR + 1 },
  { n: 'ETH coin', x: 187, y: HY, r: MR + 1 },
  { n: 'STRK coin', x: 229, y: HY, r: MR + 1 },
];
function inPoly(p, poly) {
  let sign = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const cr = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
    if (Math.abs(cr) < 0.5) continue;
    const sg = cr > 0 ? 1 : -1;
    if (!sign) sign = sg; else if (sg !== sign) return false;
  }
  return true;
}
function segSeg(a, b, c, d) {
  const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
  return o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b);
}
function segRect(p, q, R) {
  if (Math.max(p[0], q[0]) < R.x0 || Math.min(p[0], q[0]) > R.x1) return false;
  if (Math.max(p[1], q[1]) < R.y0 || Math.min(p[1], q[1]) > R.y1) return false;
  const inside = (t) => t[0] > R.x0 && t[0] < R.x1 && t[1] > R.y0 && t[1] < R.y1;
  if (inside(p) || inside(q)) return true;
  const c = [[R.x0, R.y0], [R.x1, R.y0], [R.x1, R.y1], [R.x0, R.y1]];
  for (let i = 0; i < 4; i++) if (segSeg(p, q, c[i], c[(i + 1) % 4])) return true;
  return false;
}
function segCircle(p, q, C) {
  const dx = q[0] - p[0], dy = q[1] - p[1], L2 = dx * dx + dy * dy;
  let t = L2 ? ((C.x - p[0]) * dx + (C.y - p[1]) * dy) / L2 : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(p[0] + t * dx - C.x, p[1] + t * dy - C.y) < C.r;
}
const CRACKS = [
  // ---- mains already on the object ----
  { f: 'front', hair: 0, name: 'front upper right', p: [[290, 152], [281, 164], [288, 173], [276, 187], [281, 196], [270, 203]] },
  { f: 'front', hair: 0, name: 'front lower left', p: [[46, 452], [60, 443], [57, 433], [73, 425], [71, 416], [84, 410]] },
  // the left stile, ONE CONTINUOUS RUN top to bottom (merged 2026-08-22).
  // THE SPLIT WAS A SCAR, NOT A DECISION. It used to be two runs, upper
  // 196-312 and lower 331-458, and the only reason was that the
  // contents caption's keep-out sat across y 317-330; the gap described
  // nothing about the door. Deleting the caption exposed it, and the
  // two are now joined, so the plate carries a full-height fracture on
  // each stile, which is what a door under load would actually do.
  // Worth looking for elsewhere: a keep-out that moves or disappears
  // leaves geometry shaped around something that is no longer there.
  { f: 'front', hair: 0, name: 'left stile, full height', p: [[100, 196], [109, 207], [103, 216], [111, 226], [105, 248], [112, 270], [104, 292], [110, 312], [103, 334], [110, 356], [102, 378], [109, 400], [101, 422], [108, 444], [102, 460]] },
  { f: 'side', hair: 0, name: 'side upper', p: [[338, 176], [348, 189], [343, 198], [355, 213]] },
  { f: 'side', hair: 0, name: 'side below the vent', p: [[352, 380], [360, 389], [356, 397], [365, 407]] },
  { f: 'top', hair: 0, name: 'wraps onto the top face', p: [[292, 149], [306, 144], [302, 138], [318, 133]] },
  { f: 'top', hair: 0, name: 'top face over the ribs', p: [[236, 146], [248, 137], [244, 130], [258, 124]] },
  // ---- new mains, all on the door plate ----
  // the right stile, top rail to bottom rail. Held to x 261-276 so it
  // clears the window (256) and the card (258) on one side and the
  // inner frame (282) on the other.
  // REROUTED 2026-08-22: it used to be pushed out to x>=268 through
  // y 312-336 to pass right of the contents caption. The caption is
  // gone, so that dogleg was avoiding empty space; it is back in the
  // corridor and the jog is an even ~7px all the way down instead of
  // an 11px kink at a label band that no longer exists.
  { f: 'front', hair: 0, name: 'right stile, full height', p: [[272, 192], [266, 214], [273, 238], [265, 262], [271, 288], [264, 312], [271, 336], [263, 360], [270, 386], [262, 410], [269, 436], [264, 456]] },
  // below the card, then down the lower right plate. Threads the 14px
  // band between the card's bottom (392) and the dial's keep-out top
  // (406), stays above the label (402) until it is clear of x=234, then
  // falls to the bottom rail.
  { f: 'front', hair: 0, name: 'below the card, into the lower plate', p: [[98, 396], [116, 401], [134, 395], [152, 400], [170, 394], [190, 398], [212, 394], [234, 398], [250, 414], [258, 438], [266, 458]] },
  // the top rail, above the window
  { f: 'front', hair: 0, name: 'top rail', p: [[138, 188], [158, 197], [178, 189], [198, 196], [218, 188]] },
  // ---- capillaries: hairline branches off the mains ----
  { f: 'front', hair: 1, p: [[288, 173], [279, 177], [273, 174]] },
  { f: 'front', hair: 1, p: [[270, 203], [262, 211]] },
  { f: 'front', hair: 1, p: [[74, 424], [80, 432], [88, 435]] },
  { f: 'side', hair: 1, p: [[348, 198], [357, 203]] },
  { f: 'side', hair: 1, p: [[360, 397], [368, 392]] },
  { f: 'top', hair: 1, p: [[244, 130], [253, 136]] },
  // was [[111,216],[120,220]] until this pass: the second point sat
  // inside the window and the new segment check caught it. Turned away
  // from the glass instead of being trimmed to the edge.
  { f: 'front', hair: 1, p: [[111, 216], [103, 221]] },
  { f: 'top', hair: 1, p: [[306, 138], [311, 131]] },
  // ---- new capillaries off the new mains ----
  { f: 'front', hair: 1, p: [[266, 214], [259, 209]] },
  { f: 'front', hair: 1, p: [[262, 410], [253, 406]] },
  { f: 'front', hair: 1, p: [[250, 414], [243, 423]] },
  { f: 'front', hair: 1, p: [[266, 458], [274, 451]] },
  { f: 'front', hair: 1, p: [[102, 378], [94, 382]] },
  { f: 'front', hair: 1, p: [[108, 444], [117, 451]] },
];
let mains = 0, hairs = 0;
for (const c of CRACKS) {
  const poly = FACES[c.f];
  for (const pt of c.p) {
    if (!inPoly(pt, poly)) throw new Error('crack vertex ' + pt + ' is off the ' + c.f + ' face' + (c.name ? ' (' + c.name + ')' : ''));
  }
  for (let i = 0; i < c.p.length - 1; i++) {
    for (const R of KEEP) {
      if (segRect(c.p[i], c.p[i + 1], R)) throw new Error('crack segment ' + c.p[i] + '->' + c.p[i + 1] + ' crosses the ' + R.n + (c.name ? ' (' + c.name + ')' : ''));
    }
    for (const C of KEEPC) {
      if (segCircle(c.p[i], c.p[i + 1], C)) throw new Error('crack segment ' + c.p[i] + '->' + c.p[i + 1] + ' crosses the ' + C.n + (c.name ? ' (' + c.name + ')' : ''));
    }
  }
  const d = 'M' + c.p.map((q) => f(q[0]) + ' ' + f(q[1])).join(' L');
  P(d, c.hair ? 'vtCrack vtCrackH' : 'vtCrack', ' pathLength="1"');
  if (c.hair) hairs++; else mains++;
}
const plateLen = CRACKS.filter((c) => !c.hair).reduce((t, c) => {
  let L = 0;
  for (let i = 0; i < c.p.length - 1; i++) L += Math.hypot(c.p[i + 1][0] - c.p[i][0], c.p[i + 1][1] - c.p[i][1]);
  return t + L;
}, 0);
console.log('fractures: ' + mains + ' mains + ' + hairs + ' capillaries = ' + (mains + hairs) + ' paths; total main length ' + Math.round(plateLen) + 'px');
// displaced corner plate on the DOOR's top-right corner: the seat
// outline stays put, the plate itself sits shifted and slightly turned,
// and the displacement stays inside the front face so the silhouette
// is never broken
PL([[236, 188], [280, 188], [280, 238], [236, 231]], 'vtSeat');
s.push(`<g class="vtPlate"><polygon points="236,188 280,188 280,238 236,231" class="vtPlateP"/></g>`);
s.push('</g>');

// ================= LATTICE (Falcon is lattice-based; the mesh IS the =====
// replacement for the elliptic curve, never remove it as ornament) =======
// clip: the two shell faces MINUS the window, the card slot and the
// gauge, so the mesh never crosses anything that must stay readable
s.push(`<clipPath id="vtFaces"><path clip-rule="evenodd" d="M${pts([FTL, FTR, FBR, FBL])} Z M${pts([FTR, BTR, BBR, FBR])} Z M114,198 h146 v118 h-146 Z M112,330 h150 v66 h-150 Z M120,404 h118 v52 h-118 Z"/></clipPath>`);
s.push('<g class="vtLattice" clip-path="url(#vtFaces)">');
let li = 0;
for (let k = -6; k <= 3; k++) L(44 + k * 52, 560, 44 + k * 52 + 460, 100, `vtLat vtLat${li++}`, ' pathLength="1"');
for (let k = 0; k <= 9; k++) L(-16 + k * 52, 100, -16 + k * 52 + 460, 560, `vtLat vtLat${li++}`, ' pathLength="1"');
s.push('</g>');

// ================= ANNOTATION =================
// NO TITLE IN HERE, deliberately. It lived in this drawing first as a
// 7.5px corner annotation and then briefly as a 16px centred heading,
// and both were wrong for the same reason: the other labels scale with
// the drawing because they ANNOTATE it, while a heading sits ABOVE it.
// At 375 the drawing scales by 0.546 and a 16px title rendered at
// 8.7px, which is not a title. It is HTML now (.th-vt-title in
// quantum.html), alongside the status line and the button, so it holds
// its size at every width. The viewBox was cropped from '0 0 500 620'
// to '0 92 500 528' when the title left, because the headroom it had
// been sitting in would otherwise have become a gap: nothing is drawn
// above y=117, the top face's back edge.
// SHOWN AS OF Q-DAY is gone too (2026-08-22). The tense rides the gauge
// label now, and the status line's tail names the account's state:
// quantum-vulnerable, a susceptibility rather than a present injury.

fs.writeFileSync('vault-inner.svg.txt', s.join('\n      '));
console.log('lines:', s.length, 'lattice strokes:', li, 'bytes:', s.join('').length);
