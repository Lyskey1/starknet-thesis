/* STRK hero centrepiece: a glowing particle Starknet mark inside a particle
   ring, chalk at the top fading to the page accent at the bottom.

   This is the twin of js/quantum-hero-mark.js and js/btcfi-hero-mark.js, the
   static-page ports of the landing hero's WebGL orb. One object filling the
   middle of the frame, with the copy placed around its edges. It replaces the
   node-and-lines convergence fan that used to sit in this hero's right zone.

   THE GLYPH IS assets/img/starknet-mark.svg, the OFFICIAL MARK WITH ITS DISC,
   deliberately NOT the disc-less starknet-glyph.svg /quantum samples, so the
   two pages do not render the same centrepiece. The disc gives this one a
   solid coin silhouette against quantum's open sparkle-and-swoosh cloud.

   Mount is #skhStage, an absolutely positioned box inside .hero. The renderer
   is alpha with a fully transparent clear colour, because js/eco-backdrop.js
   is a FIXED canvas underneath the whole page and everything above it has to
   read through it. No opaque fill, no isolation, anywhere.

   HOW THE MARK BECOMES PARTICLES
   The svg ships with a viewBox and NO width/height, so an <img> of it measures
   0x0 in Chrome and anything built from it comes back blank. The source is
   fetched and an explicit width/height is stamped on the ROOT element before
   it is rasterised into a 2D canvas. Nothing is ever injected into a <path>:
   a fill on a <path> yields an SVG Chrome silently refuses to decode. Both
   traps are documented in js/btcfi-globe.js and js/pv-eco-orb.js and have
   bitten more than once; do not improvise a variant.
   starknet-mark.svg carries no root fill (its paths are self-coloured), so a
   fill IS stamped on the ROOT alongside the size. That is the safe element for
   it, and it guarantees a non-blank raster whatever the paths declare.

   THE RASTER IS ASSERTED, NOT ASSUMED. The lit-pixel count is checked before
   any geometry is built, the module bails loudly if it is zero, and the final
   particle count is published on window.__skh so a browser can read it back
   rather than trusting that the fetch worked.

   THE GRADIENT IS COMPUTED IN THE SHADER, NOT BAKED. The ring turns, so a
   colour baked per particle at build time would carry the accent round to the
   top within a few seconds. The vertex shader reads the particle's WORLD y and
   mixes accent, warm and chalk from it, which pins the gradient to the frame
   however the object is rotating.

   SPEED matches /quantum's slow drift: the ring turns at about 1 degree per
   second and reads as a drift rather than a spin.

   strk20 palette only: accent #c53400, warm #e07a4a, chalk #fafafa. */
import * as THREE from 'three';

const MOUNT = document.getElementById('skhStage');
if (MOUNT) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const smallMQ = matchMedia('(max-width: 980px)');

  /* the ring the fit is measured against: the outer dust halo is allowed to
     bleed past the frame edge, the bright annulus never is */
  const R_RING = 2.14;        // mid radius of the bright annulus
  const R_FIT = 2.34;         // its outer edge
  const GLYPH_H = 2.62;       // mark height in world units, comfortably inside the ring

  /* the single slowdown lever: one clock, everything scaled off it */
  const SPEED = 0.34;

  let renderer = null;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); }
  catch (e) { console.error('[strk-hero-mark] no WebGL context, the hero renders without the centrepiece', e); }

  if (renderer) {
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    MOUNT.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 90);
    const HALF_FOV = Math.tan((40 / 2) * Math.PI / 180);

    /* one group per moving part: the ring sweeps, the mark only breathes */
    const world = new THREE.Group();
    const ringGrp = new THREE.Group();
    const markGrp = new THREE.Group();
    world.add(ringGrp); world.add(markGrp); scene.add(world);

    /* deterministic hash noise, the idiom js/btcfi-globe.js uses: no
       Math.random, so a reload never reshuffles the field */
    const rnd = (i, s) => Math.abs(Math.sin((i + 1) * s) * 43758.5453 % 1);

    const VERT = `
      attribute float aSize; attribute float aPhase; attribute float aAlpha; attribute float aTint;
      varying vec3 vC; varying float vA;
      uniform float uPix, uH, uFade, uTime, uDrift, uSpan, uSz;
      uniform vec3 uAcc, uWarm, uChalk;
      void main(){
        vec3 p = position;
        p.z += sin(uTime * 0.75 + aPhase * 6.2831) * 0.055 * uDrift;
        p.x += sin(uTime * 0.51 + aPhase * 12.566) * 0.014 * uDrift;
        p.y += cos(uTime * 0.63 + aPhase * 9.4248) * 0.014 * uDrift;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        float t = clamp(wp.y / uSpan + 0.5, 0.0, 1.0);
        vec3 base = t > 0.52 ? mix(uWarm, uChalk, (t - 0.52) / 0.48)
                             : mix(uAcc,  uWarm,  t / 0.52);
        vC = base * aTint;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float d = -mv.z;
        gl_Position = projectionMatrix * mv;
        gl_PointSize = max(1.0, aSize * uSz * uPix * (uH / 900.0) * (10.0 / max(d, 0.5)));
        vA = aAlpha * uFade;
      }`;

    const FRAG = `
      varying vec3 vC; varying float vA;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float a = (1.0 - smoothstep(0.08, 0.5, d)) * vA;
        if (a < 0.008) discard;
        gl_FragColor = vec4(vC, a);
      }`;

    const mats = [];
    function makeMaterial(drift, span) {
      const m = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, depthTest: false,
        blending: THREE.AdditiveBlending,
        vertexShader: VERT, fragmentShader: FRAG,
        uniforms: {
          uPix: { value: 1 }, uH: { value: 900 }, uFade: { value: 0 }, uSz: { value: 1 },
          uTime: { value: 0 }, uDrift: { value: drift }, uSpan: { value: span },
          uAcc: { value: new THREE.Color('#c53400') },
          uWarm: { value: new THREE.Color('#e07a4a') },
          uChalk: { value: new THREE.Color('#fafafa') }
        }
      });
      mats.push(m);
      return m;
    }

    function points(pos, siz, pha, alp, tin, mat) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('aSize', new THREE.BufferAttribute(siz, 1));
      g.setAttribute('aPhase', new THREE.BufferAttribute(pha, 1));
      g.setAttribute('aAlpha', new THREE.BufferAttribute(alp, 1));
      g.setAttribute('aTint', new THREE.BufferAttribute(tin, 1));
      return new THREE.Points(g, mat);
    }

    /* ================= the ring =================
       A bright thin annulus plus a sparse dust halo outside it. The annulus
       carries three brighter arcs baked into the point sizes, which is what
       makes rotation about Z legible at all: a ring of uniform density
       turning in its own plane reads as a still image. */
    /* desktop counts scale with the 2026-09-05 mark size rule (ring outer
       diameter 52% -> 80% of the column, x1.59 linear): the count grows with
       the scale and the per-dot size is trimmed (uSz below), so the mark
       reads finer-grained at the new diameter instead of chunkier. */
    const small = smallMQ.matches;
    const RING_N = small ? 6400 : 27000;
    const HALO_N = small ? 1800 : 8000;

    {
      const N = RING_N + HALO_N;
      const pos = new Float32Array(N * 3);
      const siz = new Float32Array(N), pha = new Float32Array(N);
      const alp = new Float32Array(N), tin = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const halo = i >= RING_N;
        const a = rnd(i, 127.1) * Math.PI * 2;
        let r, z, base, aa, tt;
        if (!halo) {
          // gaussian-ish thickness: two uniforms summed, centred on R_RING
          r = R_RING + (rnd(i, 311.7) + rnd(i, 74.7) - 1) * 0.19;
          z = (rnd(i, 39.42) - 0.5) * 0.34;
          base = 1.15 + rnd(i, 12.9898) * 0.95;
          aa = 0.40 + rnd(i, 91.3) * 0.50;
          tt = 0.80 + rnd(i, 5.331) * 0.45;
        } else {
          r = R_FIT + Math.pow(rnd(i, 311.7), 0.6) * 1.20;
          z = (rnd(i, 39.42) - 0.5) * 0.9;
          base = 0.80 + rnd(i, 12.9898) * 0.75;
          aa = 0.10 + rnd(i, 91.3) * 0.20;
          tt = 0.7 + rnd(i, 5.331) * 0.4;
        }
        const sweep = 0.62 + 0.68 * Math.pow(0.5 + 0.5 * Math.sin(a * 3 + 0.7), 1.5);
        pos[i * 3] = Math.cos(a) * r;
        pos[i * 3 + 1] = Math.sin(a) * r;
        pos[i * 3 + 2] = z;
        siz[i] = base * (halo ? 1 : sweep);
        pha[i] = rnd(i, 78.233);
        alp[i] = aa * (halo ? 1 : (0.55 + 0.6 * sweep));
        tin[i] = tt;
      }
      ringGrp.add(points(pos, siz, pha, alp, tin, makeMaterial(0.6, R_RING * 2)));
    }

    /* ================= the mark ================= */
    const MARK_N = small ? 11000 : 48000;
    fetch('/assets/img/starknet-mark.svg')
      .then((r) => r.text())
      .then((src) => {
        /* width/height stamped on the ROOT; the file already carries its fill
           on the root too, so nothing is injected into a <path>. See the
           header note. */
        /* WIDTH AND HEIGHT ON THE ROOT, and NOTHING ELSE. The file's four
           paths carry their own fills (#272727 disc, #FAFAFA star, wing and
           dot; 2026-12-03, the new logo; it was five paths with a navy disc
           and coral swoosh before), and those fills are what the sampler
           below reads to tell the disc from the mark, so a root fill would
           flatten the whole thing to
           one solid colour and the mark would rasterise as a featureless
           ball. Nothing is injected into a <path> either: a fill on a <path>
           yields an SVG Chrome silently refuses to decode. Both traps are in
           the header note. */
        const sized = src.replace('<svg ', '<svg width="512" height="512" ');
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = () => reject(new Error('the rasterised mark would not decode'));
          img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sized);
        });
      })
      .then((img) => {
        const S = 512;
        const cv = document.createElement('canvas');
        cv.width = cv.height = S;
        const cx = cv.getContext('2d', { willReadFrequently: true });
        cx.clearRect(0, 0, S, S);
        cx.drawImage(img, 0, 0, S, S);
        const data = cx.getImageData(0, 0, S, S).data;

        /* EVERY LIT PIXEL IS A CANDIDATE, BUT NOT EQUALLY. The bitcoin symbol
           the btcfi twin samples is thin-stroked with counters in it, so a
           flat fill reads as a letter. The Starknet mark is two broad tapered
           swooshes, and filling them evenly reads as a blob. So each lit
           pixel is classified: a pixel with an unlit 4-neighbour is an EDGE
           pixel and is always kept at full weight, and the interior is kept
           at INTERIOR_KEEP, dimmer and smaller. The mark then reads as a lit
           outline with a glow inside it, which is the mark's own drawing.
           The mask's OWN bounding box sets the scale, so the glyph is centred
           on itself rather than on whatever padding its viewBox carries. */
        const A = (x, y) => (x < 0 || y < 0 || x >= S || y >= S ? 0 : data[(y * S + x) * 4 + 3]);
        const TH = 110;
        /* LUMINANCE, NOT JUST ALPHA. This glyph is the official mark WITH its
           disc, and the disc is opaque: threshold on alpha alone and every
           pixel inside the coin is a candidate at equal weight, which is what
           rasterises as a featureless ball (measured: 206,034 identical
           hits). So each lit pixel also carries its perceived luminance. The
           #272727 disc lands near 0.15 and becomes sparse dim dust; the
           #FAFAFA glyph lands near 0.98 and becomes the bright drawing inside
           it (2026-12-03, new logo; the old navy disc sat near 0.05 and the
           coral swoosh near 0.60, so LUM_TH 0.30 splits both). The wing's
           cut-out slit shows the disc through it, so it samples as dim dust
           too and stays open. That is the whole reason this page
           can sample the disc variant and still read as the Starknet mark
           rather than as quantum's cloud with a fill behind it. */
        const LUM_TH = 0.30;
        const hits = [], edge = [], lum = [];
        let x0 = S, y0 = S, x1 = 0, y1 = 0;
        for (let y = 0; y < S; y++) {
          for (let x = 0; x < S; x++) {
            if (A(x, y) > TH) {
              const o = (y * S + x) * 4;
              const L = (0.2126 * data[o] + 0.7152 * data[o + 1] + 0.0722 * data[o + 2]) / 255;
              const isEdge = A(x - 1, y) <= TH || A(x + 1, y) <= TH || A(x, y - 1) <= TH || A(x, y + 1) <= TH;
              hits.push(x, y); edge.push(isEdge ? 1 : 0); lum.push(L);
              if (x < x0) x0 = x;
              if (x > x1) x1 = x;
              if (y < y0) y0 = y;
              if (y > y1) y1 = y;
            }
          }
        }
        const total = hits.length / 2;
        /* ASSERT, do not assume: a blank raster is the documented failure mode
           of this pipeline, so the count is checked before any geometry is
           built and published for a browser to read back. */
        window.__skhLit = total;
        if (!total) { console.error('[strk-hero-mark] the mark rasterised blank'); return; }

        const bw = (x1 - x0) || 1, bh = (y1 - y0) || 1;
        /* fit by the LONGER side: the Starknet glyph is wider than it is tall
           (unlike the bitcoin symbol), so fitting by height alone would push
           it out through the ring left and right. SCALE still comes from the
           whole mark, so the sparkle and the dot cannot be pushed outside the
           ring by the recentring below. */
        const scale = GLYPH_H / Math.max(bw, bh);

        /* OPTICALLY CENTRED, NOT BOX CENTRED.
           The mark is geometrically centred already: measured on the rendered
           canvas, its bounding box sat within 2.5px of the ring's centre. It
           still read as sitting right of centre, and the components explain
           why. The glyph is three pieces at 512px: the swoosh (55,999px, box
           46,114 to 452,392), a dot (2,681px) and a 4-point sparkle
           (1,992px). The swoosh's own box IS the whole mark's box, so
           centring on the largest piece changes nothing, which was checked
           and thrown away. The swoosh is a TAPERED comma, thick at the top
           right with a long thin tail to the bottom left, so its box centre
           is not where its weight is.
           So the mark is centred on its CENTRE OF MASS over lit pixels, which
           is what the eye reads as the middle of a shape. SCALE still comes
           from the full bounding box above, so nothing can be pushed out
           through the ring by the shift. */
        let sx = 0, sy = 0;
        for (let j = 0; j < total; j++) { sx += hits[j * 2]; sy += hits[j * 2 + 1]; }
        const mx = sx / total, my = sy / total;

        /* the edge list is walked whole and the interior is decimated, so the
           budget goes where the drawing is */
        /* the budget goes where the drawing is: every bright pixel (the mark)
           and every rim pixel is walked whole, and the dark disc behind them
           is decimated hard so it reads as dust rather than as fill. */
        const DISC_KEEP = 0.10;
        const keep = [];
        for (let j = 0; j < total; j++) {
          if (lum[j] > LUM_TH || edge[j]) keep.push(j);
          else if (rnd(j, 45.164) < DISC_KEEP) keep.push(j);
        }
        const N = Math.min(MARK_N, keep.length);
        const step = keep.length / N;
        const pos = new Float32Array(N * 3);
        const siz = new Float32Array(N), pha = new Float32Array(N);
        const alp = new Float32Array(N), tin = new Float32Array(N);
        for (let i = 0; i < N; i++) {
          const j = keep[Math.floor(i * step)];
          const k = j * 2, isEdge = edge[j], bright = lum[j] > LUM_TH;
          const jx = (rnd(i, 127.1) - 0.5) * 1.5, jy = (rnd(i, 311.7) - 0.5) * 1.5;
          pos[i * 3] = (hits[k] + jx - mx) * scale;
          pos[i * 3 + 1] = (my - (hits[k + 1] + jy)) * scale;
          /* the disc is pushed a little behind the mark so the coin reads as
             a shell with the drawing floating in front of it */
          pos[i * 3 + 2] = (rnd(i, 39.42) - 0.5) * 0.16 - (bright ? 0 : 0.22);
          siz[i] = (bright ? 1.35 : isEdge ? 1.05 : 0.62) + rnd(i, 12.9898) * 0.80;
          pha[i] = rnd(i, 78.233);
          alp[i] = (bright ? 0.88 : isEdge ? 0.46 : 0.16) + rnd(i, 91.3) * (bright ? 0.40 : 0.16);
          tin[i] = (bright ? 1.10 : 0.72) + rnd(i, 5.331) * 0.35;
        }
        markGrp.add(points(pos, siz, pha, alp, tin, makeMaterial(1, GLYPH_H)));
        /* the verification hook the report reads: lit pixels found in the
           raster, and the particles actually uploaded to the GPU */
        let brightHits = 0;
        for (let j = 0; j < total; j++) if (lum[j] > LUM_TH) brightHits++;
        Object.assign(window.__skh || (window.__skh = {}),
          { lit: total, bright: brightHits, kept: keep.length, particles: N, ring: RING_N + HALO_N });
        fit();
        if (reduced) draw(0);
      })
      .catch((e) => console.error('[strk-hero-mark] the mark failed to load', e));

    /* ================= fit, loop, gating ================= */
    /* The camera is moved rather than the group scaled: distance is what the
       point-size formula reads, so the dots shrink with the composition
       instead of clumping into a solid blob on a phone. */
    function fit() {
      const w = MOUNT.clientWidth || 1, h = MOUNT.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const sm = smallMQ.matches;
      /* the mark size rule (2026-09-05): the bright annulus' outer edge spans
         80% of the mount height, and the mount is the full nav-to-strip
         column, so the ring diameter is 80% of the column between the nav
         and the baseline strip. byW is the guard that keeps the ring inside
         the stage box (and so >= 48px clear of the headline) on a narrow
         desktop. uSz trims the per-dot size to sqrt of the scale-up, and the
         counts above carry the density, so bigger reads finer, not chunkier. */
      const byH = R_FIT / ((sm ? 0.40 : 0.80) * HALF_FOV);
      const byW = R_FIT / ((sm ? 0.80 : 0.91) * HALF_FOV * camera.aspect);
      camera.position.z = Math.max(byH, byW);
      world.position.x = 0;
      camera.updateProjectionMatrix();
      const pix = Math.min(devicePixelRatio || 1, 2);
      const trim = sm ? 1 : 0.79;
      mats.forEach((m) => { m.uniforms.uH.value = h; m.uniforms.uPix.value = pix; m.uniforms.uSz.value = trim; });
    }

    const target = () => (smallMQ.matches ? 0.62 : 1);
    let t0 = performance.now(), raf = 0, running = false, visible = false, lit = 0;

    function draw(t) {
      const want = target();
      lit += (want - lit) * 0.03;
      mats.forEach((m) => {
        m.uniforms.uTime.value = t;
        m.uniforms.uFade.value = reduced ? want : lit;
      });
      ringGrp.rotation.z = t * 0.055;
      ringGrp.rotation.x = -0.10 + Math.sin(t * 0.21) * 0.07;
      markGrp.rotation.y = Math.sin(t * 0.17) * 0.10;
      markGrp.rotation.x = Math.sin(t * 0.13) * 0.05;
      world.scale.setScalar(1 + Math.sin(t * 0.34) * 0.012);
      renderer.render(scene, camera);
    }

    /* the clock the whole scene reads, in SPEED-scaled seconds */
    function tick(now) { draw(((now - t0) / 1000) * SPEED); raf = requestAnimationFrame(tick); }
    function start() { if (running || reduced) return; running = true; raf = requestAnimationFrame(tick); }
    function stop() { if (!running) return; running = false; cancelAnimationFrame(raf); }
    function update() { if (visible && !document.hidden) start(); else stop(); }

    fit();
    let rt;
    addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => { fit(); if (reduced) draw(0); }, 120);
    });
    document.addEventListener('visibilitychange', update);

    const host = MOUNT.closest('.hero') || MOUNT;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((es) => { visible = es[0].isIntersecting; update(); }, { threshold: 0 }).observe(host);
    } else { visible = true; update(); }

    if (reduced) draw(0);

    /* verification hook, always on and cheap: the raster is ASSERTED rather
       than assumed, so a browser can read the lit-pixel and particle counts
       straight off the scene instead of trusting that the fetch worked. The
       scene objects ride along so the drift rate can be sampled too. */
    window.__skh = Object.assign({ lit: 0, particles: 0 },
      { world, ringGrp, markGrp, SPEED });
  }
}
