"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

/**
 * The hero object's shell (2026-12-24): the stage div, the visibility and
 * reduced-motion gating, and nothing from three.js. The torus itself (the
 * Canvas, the camera rig and the orb) lives in hero-torus-canvas.tsx, loaded
 * with next/dynamic after mount so three.js and react-three-fiber leave the
 * landing's first-load JavaScript. The server HTML is unchanged: the canvas
 * was only ever rendered on the client, after mount. See hero-torus-canvas.tsx
 * for what the torus is and how it is fitted.
 */
const HeroTorusCanvas = dynamic(() => import("./hero-torus-canvas").then((m) => m.HeroTorusCanvas), { ssr: false });

export const HeroTorus = () => {
  const mount = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setMounted(true);
    setReduced(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = mount.current;
    if (!el) return;
    const host = el.closest(".hero") || el;
    const io = new IntersectionObserver((es) => setVisible(es[0].isIntersecting), { threshold: 0 });
    io.observe(host);
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const frameloop = reduced ? "demand" : visible && !hidden ? "always" : "never";

  return (
    <div ref={mount} className="qh-stage" id="qhStage" aria-hidden="true">
      {mounted && <HeroTorusCanvas frameloop={frameloop} reduced={reduced} />}
    </div>
  );
};
