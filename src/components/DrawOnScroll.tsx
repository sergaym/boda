"use client";

import { useEffect } from "react";

/* Los dibujos a pluma (.draw) se trazan grupo a grupo según entran en
   pantalla; el relleno a lápiz aparece al final. */
export function DrawOnScroll() {
  useEffect(() => {
    const svgs = Array.from(document.querySelectorAll<SVGSVGElement>(".draw"));
    if (!svgs.length || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const sets = svgs.map((svg) => ({
      svg,
      groups: Array.from(svg.querySelectorAll<SVGGElement>("g.b")),
      fills: svg.querySelector<SVGGElement>(".fills"),
    }));
    const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
    let ticking = false;
    function update() {
      ticking = false;
      const vh = window.innerHeight || 800;
      for (const s of sets) {
        const r = s.svg.getBoundingClientRect();
        const p = clamp((vh - r.top - vh * 0.08) / (r.height * 0.85 + vh * 0.2));
        const n = s.groups.length;
        s.groups.forEach((g, k) => {
          const local = clamp((p - (k / n) * 0.72) / 0.28);
          g.style.strokeDashoffset = (1 - local).toFixed(4);
          g.style.visibility = local <= 0.001 ? "hidden" : "visible";
        });
        if (s.fills) s.fills.style.opacity = p > 0.92 ? "1" : "0";
      }
    }
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return null;
}
