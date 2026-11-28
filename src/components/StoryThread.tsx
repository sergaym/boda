"use client";

import { useEffect, useRef } from "react";

/* El hilo que une la carta, los capítulos y "El día". Pasa por cada elemento
   con data-anchor dentro de #story y se va dibujando con el scroll. */

function rnd(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export function StoryThread() {
  const svgRef = useRef<SVGSVGElement>(null);
  const p1Ref = useRef<SVGPathElement>(null);
  const p2Ref = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const svg = svgRef.current, p1 = p1Ref.current, p2 = p2Ref.current, tip = tipRef.current;
    const story = svg?.parentElement;
    if (!svg || !p1 || !p2 || !tip || !story) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let L = 0, startY = 0, endY = 1;

    function update() {
      if (!L) return;
      const sr = story!.getBoundingClientRect(), vh = window.innerHeight || 800;
      const prog = reduce ? 1 : Math.max(0, Math.min(1, (vh * 0.62 - sr.top - startY) / Math.max(1, endY - startY)));
      const off = L * (1 - prog);
      p1!.style.strokeDashoffset = String(off);
      p2!.style.strokeDashoffset = String(off * 1.01);
      if (prog > 0 && prog < 1) {
        const pt = p1!.getPointAtLength(L * prog);
        tip!.setAttribute("cx", String(pt.x));
        tip!.setAttribute("cy", String(pt.y));
        tip!.style.opacity = "1";
      } else tip!.style.opacity = "0";
    }

    function build() {
      const sr = story!.getBoundingClientRect(), W = sr.width, wide = window.innerWidth >= 820;
      svg!.setAttribute("viewBox", `0 0 ${W} ${sr.height}`);
      const pts: [number, number][] = [];
      story!.querySelectorAll("[data-anchor]").forEach((a) => {
        const r = a.getBoundingClientRect(), kind = a.getAttribute("data-anchor");
        const y = r.top - sr.top;
        let x: number;
        if (kind === "start") { pts.push([r.left - sr.left + r.width / 2, y + r.height + 14]); return; }
        if (kind === "end") { pts.push([r.left - sr.left + r.width / 2, y - 14]); return; }
        if (!wide) { x = 16; pts.push([x + (pts.length % 2 ? 8 : -2), y + r.height * 0.5]); return; }
        if (kind === "left") x = r.left - sr.left + 46;
        else if (kind === "right") x = r.right - sr.left - 46;
        else x = r.left - sr.left - 36;
        pts.push([x, y + r.height * 0.5]);
      });
      if (pts.length < 2) return;
      startY = pts[0][1];
      endY = pts[pts.length - 1][1];
      const make = (off: number) => {
        let d = `M${pts[0][0] + off} ${pts[0][1]}`;
        for (let i = 1; i < pts.length; i++) {
          const a = pts[i - 1], b = pts[i], dy = b[1] - a[1];
          const sw = wide ? (rnd(i) - 0.5) * 60 : (rnd(i) - 0.5) * 10;
          const mx = (a[0] + b[0]) / 2 + sw, my = (a[1] + b[1]) / 2;
          d += ` C${a[0] + off} ${a[1] + dy * 0.3} ${mx + off} ${my - dy * 0.18} ${mx + off} ${my}`;
          d += ` S${b[0] + off} ${b[1] - dy * 0.3} ${b[0] + off} ${b[1]}`;
        }
        return d;
      };
      p1!.setAttribute("d", make(0));
      p2!.setAttribute("d", make(1.4));
      L = p1!.getTotalLength();
      for (const p of [p1!, p2!]) p.style.strokeDasharray = `${L} ${L}`;
      update();
    }

    let tick = false;
    const onScroll = () => {
      if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; update(); }); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", build);
    const ro = window.ResizeObserver ? new ResizeObserver(build) : null;
    ro?.observe(story);
    document.fonts?.ready.then(build);
    build();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", build);
      ro?.disconnect();
    };
  }, []);

  return (
    <svg ref={svgRef} className="thread" id="thread" aria-hidden="true">
      <path ref={p1Ref} className="t1" />
      <path ref={p2Ref} className="t2" />
      <circle ref={tipRef} r="2.6" cx="-10" cy="-10" />
    </svg>
  );
}
