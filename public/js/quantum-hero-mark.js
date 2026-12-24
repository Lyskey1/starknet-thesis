/* QUANTUM hero centrepiece: main's funnel wireframe, rebuilt in dust.

   THIS IS THE SAME ENGINE as js/strk-hero-mark.js / js/btcfi-hero-mark.js /
   js/digest-hero-mark.js (the static-page ports of the landing hero's WebGL
   orb): the same THREE.Points pipeline, the same additive point material and
   fragment disc, the same world-y gradient computed in the vertex shader
   (accent at the bottom through warm to chalk at the top, pinned to the
   frame however the object moves), the same SPEED-scaled clock, drift sines,
   density/size discipline (uSz trim, uPix cap, uH scaling), IO visibility
   gating, document.hidden pause and reduced-motion single frame.

   WHAT CHANGED IS ONLY THE GEOMETRY SOURCE. The other marks sample a raster
   glyph mask; this one is PARAMETRIC: main's quantum hero funnel (stacked
   horizontal ellipses narrowing downward into a single bright point; see
   main's .qh-chandelier svg) sampled straight from its equations:
     - 9 rings, top ring diameter 2*R_TOP, bottom ring 0.133x the top
       (the brief's 0.12-of-column against the 0.9-of-column top ring),
       radius profile r(s) = R_TOP * 0.133^s, rings on the top 82% of the
       height, apex at the bottom; height = 1.6x the top ring width.
     - 10 meridians of FLOWING dust: each particle carries (theta, s0) and
       the VERTEX SHADER moves it down the funnel surface, s = fract(s0 +
       t/T_FALL), converging to r=0 at the apex and respawning at the top:
       a slow collapse, ~40s per full cycle in real time.
     - the whole funnel turns about its vertical axis at the same angular
       speed as the strk mark's outer ring (0.055 rad per SPEED-scaled
       second); nodes are translated by the group transform, never rotated.
     - the APEX is one bright particle cluster pulsing at the halo cadence
       the other devices use (5.2s), the most saturated point by gradient.
   THE OUTER RING ORBIT IS DROPPED on purpose: the annulus reads as a rival
   to the funnel's own top ring and flattens the taper. Reported.

   Mount is #qhStage, the hero's right-column box (the strk stage geometry).
   The renderer stays alpha/transparent over js/eco-backdrop.js.
   strk20 palette only: accent #c53400, warm #e07a4a, chalk #fafafa.

   2026-09-08: THE ENGINE MOVED TO js/hero-mark-engine.js (renderer,
   material, point builder, fit/loop/gating, the shared vertex program).
   This file keeps only what is the funnel's own: its constants, its
   per-frame motion (the GLSL move hook), its three fills, its fit and its
   draw. The landing hero's convergence runs on the same engine file. */
/* 2026-12-24, THE AI SQUEEZE (option B of the quantum hero mockup, chosen
   by the owner). Opt-in, so the landing's pillar funnel, which mounts this
   same module through mountQuantumFunnel(el), renders exactly as before:
     - every SWEEP_PERIOD real seconds a cool blue-white band runs down the
       funnel from the top ring to the apex in SWEEP_DUR seconds; as it
       passes, each ring drops a little toward the apex and tightens, then
       eases back more slowly, and the meridian dust speeds up (x4 at the
       peak). No new particles, no new draw call: a few uniforms, a longer
       move hook and a tail hook (js/hero-mark-engine.js) that tints the
       particles the band touches.
     - the colour is written straight to the output like the rest of the
       material (#a8c9ff as raw 0..1 values; the palette's hex colours reach
       the shader through THREE.Color, i.e. linear, and nothing converts
       back, which is the live look this matches).
     - SIGNALS: the page's dated callouts (#qhSigs) are tied by hairlines to
       rings 1 to 6 and follow them as the sweep moves them. See
       attachSignals below. */
import { createMark, vertexShader, rnd } from './hero-mark-engine.js';

/* mountQuantumFunnel(mount, opts): the funnel on any stage box; returns the
   engine mark (dispose() included) or null without WebGL. The page
   self-runs it on #qhStage with the squeeze and the signals unless a host
   (the landing) sets window.QH_MARK_MANUAL first; a host that passes no
   opts gets the funnel exactly as it was.
     opts.squeeze  true: the AI sweep
     opts.signals  the callout root (#qhSigs) to lay out beside the rings;
                   it also switches the sub-980 fit to the stacked stage
                   (the funnel sits under the copy there, not behind it) */
export function mountQuantumFunnel(MOUNT, opts = {}) {
  const SQUEEZE = !!opts.squeeze;
  const SIG_ROOT = opts.signals || null;
  /* the funnel the fit is measured against: full height 2*R_FIT, top ring
     width = height / 1.6 (main's proportions) */
  const FUN_H = 4.0;                 // world height of the funnel
  const R_FIT = FUN_H / 2;           // fit semantics: half-height, like a radius
  const R_TOP = FUN_H / 1.6 / 2;     // top ring radius (width = H / 1.6)
  const TAPER = 0.133;               // bottom ring / top ring (0.12 / 0.9)
  const RING_BAND = 0.82;            // rings live on the top 82% of the height
  const N_RINGS = 9, N_MER = 10;
  const TOP_Y = FUN_H / 2;

  /* the single slowdown lever: one clock, everything scaled off it */
  const SPEED = 0.34;
  /* flow: ~40 real seconds per full top-to-apex cycle, in clock units */
  const FLOW_R = 1 / (40 * SPEED);
  /* apex pulse at the halo cadence used elsewhere (5.2s real) */
  const PULSE_W = (2 * Math.PI) / (5.2 * SPEED);

  /* the squeeze, in REAL seconds (the mockup's B values) */
  const SWEEP_PERIOD = 5, SWEEP_DUR = 1.7, SQUEEZE_K = 0.13, SWEEP_DELAY = 0.3;
  const AI_RGB = [0.66, 0.79, 1.0];

  const ringS = (k) => k / (N_RINGS - 1) * RING_BAND;
  const ringR = (s) => R_TOP * Math.pow(TAPER, s);

  const mark = createMark({ mount: MOUNT, tag: 'quantum-hero-mark', speed: SPEED });
  if (!mark) return null;
  {
    const { world, points, makeMaterial, smallMQ, THREE } = mark;

    /* the funnel's own motion: the collapse rides each meridian down the
       surface; the apex cluster pulses. Without the squeeze this is the
       original hook, character for character. */
    const PLAIN = vertexShader({
      attributes: 'attribute float aMode; attribute float aTheta; attribute float aS;',
      uniforms: 'uniform float uRTop, uTopY, uFunH, uFlowR, uPulseW;',
      move: `
        if (aMode > 0.5 && aMode < 1.5) {
          /* the collapse: this particle rides its meridian down the funnel */
          float s = fract(aS + uTime * uFlowR);
          float r = uRTop * pow(0.133, s) * clamp((1.0 - s) / 0.12, 0.0, 1.0);
          p = vec3(r * cos(aTheta), uTopY - s * uFunH, r * sin(aTheta));
          fadeFlow = smoothstep(0.0, 0.05, s);
        }
        pulse = aMode > 1.5 ? (0.85 + 0.35 * sin(uTime * uPulseW)) : 1.0;
        alphaPulse = aMode > 1.5 ? (0.8 + 0.2 * sin(uTime * uPulseW)) : 1.0;`
    });
    /* the squeeze: a ring at depth s (its aS) is pulled to s2 = 1-(1-s)(1-c)
       while the band passes it (c = SQUEEZE_K * envelope), which both lowers
       it and narrows it along the funnel's own radius profile; the flow
       reads its phase from uFlowPhase, integrated in JS so the sweep can
       speed it up; `cool` and `boost` carry the band to the tail hook */
    const SQUEEZED = vertexShader({
      attributes: 'attribute float aMode; attribute float aTheta; attribute float aS;',
      uniforms: `uniform float uRTop, uTopY, uFunH, uFlowR, uPulseW;
      uniform float uFlowPhase, uSweepT, uSweepDur, uSqueeze, uBand, uApexBoost;
      uniform vec3 uAI;
      float qEnv(float tau){ if (tau <= 0.0) return 0.0; return smoothstep(0.0, 0.35, tau) * exp(-max(tau - 0.35, 0.0) / 1.3); }
      float qBand(float tau){ float q = tau / 0.16; return exp(-q * q); }`,
      move: `
        float cool = 0.0; float boost = 0.0;
        if (aMode < 0.5) {
          float tau = uSweepT - aS * uSweepDur;
          float c = uSqueeze * qEnv(tau);
          float s2 = 1.0 - (1.0 - aS) * (1.0 - c);
          p.xz *= pow(0.133, s2 - aS);
          p.y -= (s2 - aS) * uFunH;
          float band = uBand * qBand(tau);
          cool = band; boost = 1.5 * band;
        } else if (aMode < 1.5) {
          float s = fract(aS + uFlowPhase);
          float tau = uSweepT - s * uSweepDur;
          float c = uSqueeze * qEnv(tau);
          float s2 = 1.0 - (1.0 - s) * (1.0 - c);
          float r = uRTop * pow(0.133, s2) * clamp((1.0 - s2) / 0.12, 0.0, 1.0);
          p = vec3(r * cos(aTheta), uTopY - s2 * uFunH, r * sin(aTheta));
          fadeFlow = smoothstep(0.0, 0.05, s);
          float band = uBand * qBand(tau);
          cool = band; boost = 2.2 * band;
        }
        pulse = aMode > 1.5 ? (0.85 + 0.35 * sin(uTime * uPulseW)) : 1.0;
        alphaPulse = aMode > 1.5 ? (0.8 + 0.2 * sin(uTime * uPulseW)) : 1.0;
        if (aMode > 1.5) {
          float band = uBand * qBand(uSweepT - uSweepDur);
          pulse *= 1.0 + 0.6 * band + uApexBoost; cool = 0.5 * band;
        }`,
      tail: `
        vC = mix(vC, uAI, clamp(cool, 0.0, 1.0));
        vA *= 1.0 + boost;`
    });
    const FUNNEL_U = { uRTop: R_TOP, uTopY: TOP_Y, uFunH: FUN_H, uFlowR: FLOW_R, uPulseW: PULSE_W };
    if (SQUEEZE) {
      Object.assign(FUNNEL_U, {
        uFlowPhase: 0, uSweepT: -10, uSweepDur: SWEEP_DUR, uSqueeze: SQUEEZE_K, uBand: 1, uApexBoost: 0,
        uAI: new THREE.Vector3(AI_RGB[0], AI_RGB[1], AI_RGB[2])
      });
    }
    const ATTRS = ['aMode', 'aTheta', 'aS'];
    const mat = (drift) => makeMaterial(SQUEEZE ? SQUEEZED : PLAIN, FUNNEL_U, drift, FUN_H);

    /* density at the strk discipline, desktop / sub-980 */
    const small = smallMQ.matches;
    const RINGS_N = small ? 9000 : 26000;
    const FLOW_N = small ? 5000 : 14000;
    const APEX_N = 48;

    /* ---- the 9 rings: static dust on the ellipse stack; the group's own
       Y-rotation is the spin, exactly as the strk ring turns in its plane.
       With the squeeze each ring particle also carries its ring's depth
       (aS), which the sweep reads; without it aS stays 0 as before. */
    world.add(points(RINGS_N, function (i, pos, siz, pha, alp, tin, x) {
      /* rings weighted by circumference so density reads even */
      const w = rnd(i, 91.7);
      const ring = Math.floor(Math.pow(w, 1.35) * N_RINGS);
      const sRing = ring / (N_RINGS - 1) * RING_BAND;
      const r0 = R_TOP * Math.pow(TAPER, sRing);
      const a = rnd(i, 127.1) * Math.PI * 2;
      /* gaussian-ish thickness, the strk annulus idiom */
      const rr = r0 * (1 + (rnd(i, 311.7) + rnd(i, 74.7) - 1) * 0.05);
      const y = TOP_Y - sRing * FUN_H + (rnd(i, 39.42) - 0.5) * 0.05;
      pos[i * 3] = Math.cos(a) * rr;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(a) * rr;
      siz[i] = 0.95 + rnd(i, 12.9898) * 0.85;
      pha[i] = rnd(i, 78.233);
      alp[i] = 0.32 + rnd(i, 91.3) * 0.42;
      tin[i] = 0.85 + rnd(i, 5.331) * 0.4;
      x.aMode[i] = 0; x.aTheta[i] = 0; x.aS[i] = SQUEEZE ? sRing : 0;
    }, mat(0.6), ATTRS, FUN_H));

    /* ---- the meridian flow: dust riding 10 curves down to the apex ---- */
    world.add(points(FLOW_N, function (i, pos, siz, pha, alp, tin, x) {
      const mer = i % N_MER;
      const theta = mer / N_MER * Math.PI * 2 + (rnd(i, 45.164) - 0.5) * 0.22;
      x.aMode[i] = 1; x.aTheta[i] = theta; x.aS[i] = rnd(i, 17.23);
      pos[i * 3] = 0; pos[i * 3 + 1] = 0; pos[i * 3 + 2] = 0; /* shader-driven */
      siz[i] = 0.8 + rnd(i, 12.9898) * 0.7;
      pha[i] = rnd(i, 78.233);
      alp[i] = 0.30 + rnd(i, 91.3) * 0.38;
      tin[i] = 0.9 + rnd(i, 5.331) * 0.4;
    }, mat(0.5), ATTRS, FUN_H));

    /* ---- the apex: one bright particle (a tight pulsing cluster) ---- */
    world.add(points(APEX_N, function (i, pos, siz, pha, alp, tin, x) {
      const a = rnd(i, 127.1) * Math.PI * 2, r = Math.pow(rnd(i, 311.7), 1.6) * 0.06;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = TOP_Y - FUN_H + (rnd(i, 39.42) - 0.5) * 0.05;
      pos[i * 3 + 2] = Math.sin(a) * r;
      siz[i] = i === 0 ? 4.6 : 1.3 + rnd(i, 12.9898) * 1.1;
      pha[i] = rnd(i, 78.233);
      alp[i] = i === 0 ? 1 : 0.5 + rnd(i, 91.3) * 0.4;
      tin[i] = 1.35;
      x.aMode[i] = 2; x.aTheta[i] = 0; x.aS[i] = 0;
    }, mat(0.25), ATTRS, FUN_H));

    /* ---- the sweep clock, in real seconds from the engine's clock ---- */
    const sweep = { last: -1, flow: 0, st: -10 };
    const envJS = (tau) => {
      if (tau <= 0) return 0;
      const x = Math.min(Math.max(tau / 0.35, 0), 1), sm = x * x * (3 - 2 * x);
      return sm * Math.exp(-Math.max(tau - 0.35, 0) / 1.3);
    };
    function stepSweep(t) {
      const real = t / SPEED;
      const dt = sweep.last < 0 ? 0 : Math.min(Math.max(real - sweep.last, 0), 0.05);
      sweep.last = real;
      const u = real - SWEEP_DELAY;
      sweep.st = u < 0 ? -10 : (u % SWEEP_PERIOD);
      const g = sweep.st < 0 ? 0 : envJS(sweep.st - 0.5 * SWEEP_DUR);
      sweep.flow = (sweep.flow + FLOW_R * SPEED * (1 + 3 * g) * dt) % 1;
      mark.mats.forEach((m) => {
        m.uniforms.uSweepT.value = sweep.st;
        m.uniforms.uApexBoost.value = 0.4 * g;
        m.uniforms.uFlowPhase.value = sweep.flow;
      });
    }
    /* where ring k sits right now, as depth s along the funnel */
    const ringNow = (k) => {
      const s = ringS(k);
      if (!SQUEEZE) return s;
      const c = SQUEEZE_K * envJS(sweep.st - s * SWEEP_DUR);
      return 1 - (1 - s) * (1 - c);
    };

    /* the verification hook the report reads, the twins' idiom */
    window.__qh = { particles: RINGS_N + FLOW_N + APEX_N, rings: RINGS_N, flow: FLOW_N, apex: APEX_N, world, SPEED, squeeze: SQUEEZE };

    const sig = SIG_ROOT ? attachSignals(mark, MOUNT, SIG_ROOT, { TOP_Y, FUN_H, ringR, ringS, ringNow }) : null;

    mark.run({
      /* the mark size rule: the funnel's full height spans 80% of the mount
         (the nav-to-strip column); byW guards the top ring against the
         stage box on a narrow desktop, 0.91 like the twins.
         WITH SIGNALS the desktop funnel is the mockup's 76% and moves left
         inside its stage, just enough that the widest labelled ring leaves
         a label column on its right; on a stage too narrow for that it
         shrinks in 2% steps (never under 50%). Under 980 the stage is its
         own box under the copy, so the funnel fills it (74%, the mockup's
         stacked fit) and the labels become a list below it. */
      fit({ camera, aspect, small: sm, HALF_FOV, w, h }) {
        if (sig) sig.invalidate();
        if (!sig) {
          const byH = R_FIT / ((sm ? 0.40 : 0.80) * HALF_FOV);
          const byW = R_TOP / ((sm ? 0.40 : 0.455) * HALF_FOV * aspect);
          camera.position.z = Math.max(byH, byW);
          world.position.x = 0;
          return sm ? 1 : 0.89;
        }
        if (sm) {
          const byH = R_FIT / (0.74 * HALF_FOV), byW = 1.75 / (0.96 * HALF_FOV * aspect);
          camera.position.z = Math.max(byH, byW);
          world.position.x = 0;
          return 1;
        }
        const LW = sig.labelWidth();
        const reach = ringR(ringS(1)) * 1.2 + 0.1; /* the widest labelled ring's leader end */
        let z = 0, k = 1, d = 0;
        for (let f = 0.76; f >= 0.4999; f -= 0.02) {
          const byH = R_FIT / (f * HALF_FOV);
          const byW = R_TOP / (0.455 * HALF_FOV * aspect);
          z = Math.max(byH, byW);
          k = (h / 2) / (z * HALF_FOV);         /* px per world unit on the z=0 plane */
          d = Math.max(0, reach * k + 16 + LW + 6 - w / 2);
          if (d <= w / 2 - R_TOP * k * 1.06 - 12) break;
        }
        camera.position.z = z;
        world.position.x = -d / k;
        return 0.89;
      },
      target: (sm) => (sig ? (sm ? 0.9 : 1) : (sm ? 0.62 : 1)),
      /* the whole funnel turns about its vertical axis at the strk outer
         ring's angular speed; a gentle breath, the twins' cadence */
      draw(w, t) {
        w.rotation.y = t * 0.055;
        w.scale.setScalar(1 + Math.sin(t * 0.34) * 0.012);
        if (SQUEEZE) stepSweep(t);
        if (sig) sig.frame();
      }
    });
  }
  return mark;
}

/* ================= SIGNALS: the dated callouts beside the rings =========
   The markup is the page's (#qhSigs): an <ol> of six links, each li
   carrying data-ring (1..6), a leader <svg> and a legend. CSS owns two
   layouts: above 980px the root is a box over the stage and the list is a
   plain column on its right (what a reader sees with no JS or no WebGL);
   at 980 and below it is a list under the funnel. This only moves the
   items above 980, and only with TRANSFORMS measured from their own
   column position, so their layout box never moves (no layout shift):
     - each label's anchor is its ring's right edge (x 1.2 r + 0.1), the
       labels stack downward in ring order with a 12px gap and are pulled
       up as a block if they would leave the stage;
     - the hairline runs from the ring (as the sweep moves it) to the
       label's first line, every frame. */
function attachSignals(mark, stage, root, G) {
  const { THREE, camera, world, smallMQ } = mark;
  const svg = root.querySelector('svg');
  const items = [].slice.call(root.querySelectorAll('li[data-ring]'));
  const SVGNS = 'http://www.w3.org/2000/svg';
  const lines = [], dots = [];
  items.forEach(() => {
    const ln = document.createElementNS(SVGNS, 'line'); svg.appendChild(ln); lines.push(ln);
    const dt = document.createElementNS(SVGNS, 'circle'); dt.setAttribute('r', '2'); svg.appendChild(dt); dots.push(dt);
  });
  let dirty = true, float = false, ox = 0, oy = 0, W = 1, H = 1;
  const boxes = [];
  const v = new THREE.Vector3();
  function proj(x, y) {
    v.set(x, y, 0).project(camera);
    return [(v.x * 0.5 + 0.5) * W, (-v.y * 0.5 + 0.5) * H];
  }
  function layout() {
    dirty = false;
    float = !smallMQ.matches && items.length > 0;
    root.classList.toggle('is-float', float);
    if (!float) { items.forEach((li) => { li.style.transform = ''; }); return; }
    W = stage.clientWidth || 1; H = stage.clientHeight || 1;
    const sr = stage.getBoundingClientRect(), rr = root.getBoundingClientRect();
    ox = sr.left - rr.left; oy = sr.top - rr.top;
    camera.updateMatrixWorld();
    const sc = world.scale.x, wx = world.position.x;
    const tops = [], hs = [], xs = [];
    items.forEach((li) => {
      const k = +li.getAttribute('data-ring');
      const s = G.ringS(k), y = G.TOP_Y - s * G.FUN_H;
      const e = proj(wx + (G.ringR(s) * 1.2 + 0.1) * sc, y * sc);
      const LW = li.offsetWidth;
      xs.push(Math.min(e[0] + 16, W - 6 - LW));
      tops.push(e[1] - 8); hs.push(li.offsetHeight);
    });
    const GAP = 12, n = tops.length;
    for (let i = 1; i < n; i++) tops[i] = Math.max(tops[i], tops[i - 1] + hs[i - 1] + GAP);
    const limit = H - 10;
    if (tops[n - 1] + hs[n - 1] > limit) {
      tops[n - 1] = limit - hs[n - 1];
      for (let j = n - 2; j >= 0; j--) tops[j] = Math.min(tops[j], tops[j + 1] - GAP - hs[j]);
    }
    const minTop = 40; /* below the legend */
    if (tops[0] < minTop) { const sh = minTop - tops[0]; for (let q = 0; q < n; q++) tops[q] += sh; }
    /* each item's own column position, read with its transform cleared
       (one synchronous pass, nothing paints in between) */
    items.forEach((li) => { li.style.transform = ''; });
    const home = items.map((li) => { const r = li.getBoundingClientRect(); return [r.left - rr.left, r.top - rr.top]; });
    items.forEach((li, i) => {
      boxes[i] = { x: xs[i], y: tops[i] };
      const dx = xs[i] + ox - home[i][0], dy = tops[i] + oy - home[i][1];
      li.style.transform = 'translate(' + Math.round(dx) + 'px,' + Math.round(dy) + 'px)';
    });
  }
  function leaders() {
    const sc = world.scale.x, wx = world.position.x;
    items.forEach((li, i) => {
      const b = boxes[i]; if (!b) return;
      const s2 = G.ringNow(+li.getAttribute('data-ring'));
      const e = proj(wx + G.ringR(s2) * sc, (G.TOP_Y - s2 * G.FUN_H) * sc);
      const x1 = (e[0] + 4 + ox).toFixed(1), y1 = (e[1] + oy).toFixed(1);
      lines[i].setAttribute('x1', x1); lines[i].setAttribute('y1', y1);
      lines[i].setAttribute('x2', (b.x - 7 + ox).toFixed(1)); lines[i].setAttribute('y2', (b.y + 8 + oy).toFixed(1));
      dots[i].setAttribute('cx', x1); dots[i].setAttribute('cy', y1);
    });
  }
  function frame() {
    if (dirty) layout();
    if (float) leaders();
  }
  /* web fonts change the label heights: lay out again once they are in */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { dirty = true; if (mark.reduced) mark.draw(0); });
  }
  return {
    invalidate() { dirty = true; },
    labelWidth() { return items.length ? items[0].offsetWidth : 0; },
    frame
  };
}

if (!window.QH_MARK_MANUAL) {
  const stage = document.getElementById('qhStage');
  if (stage) mountQuantumFunnel(stage, { squeeze: true, signals: document.getElementById('qhSigs') });
}
