"use client";

import { useEffect, useRef } from "react";

/* Hoja pautada y doblada detrás de la carta. Las líneas se ajustan al
   interlineado real del texto para que la letra apoye en la pauta. */

const FOLD: [string, string, string][] = [
  ["0", "#000", ".03"],
  [".499", "#000", ".0"],
  [".499", "#000", ".14"],
  [".502", "#fff", ".7"],
  [".506", "#fff", "0"],
  ["1", "#000", ".02"],
];

export function LetterPaper() {
  const svg = useRef<SVGSVGElement>(null);
  const pat = useRef<SVGPatternElement>(null);
  const line = useRef<SVGLineElement>(null);

  useEffect(() => {
    const el = svg.current?.parentElement;
    if (!el) return;
    function sizeRules() {
      const p = el!.querySelector("p");
      if (!p || !pat.current || !line.current) return;
      const lh = parseFloat(getComputedStyle(p).lineHeight) || 34;
      const top = p.getBoundingClientRect().top - el!.getBoundingClientRect().top;
      pat.current.setAttribute("height", String(lh));
      line.current.setAttribute("y1", String(lh - 0.5));
      line.current.setAttribute("y2", String(lh - 0.5));
      pat.current.setAttribute("y", String((top % lh) - lh * 0.28));
    }
    sizeRules();
    window.addEventListener("resize", sizeRules);
    document.fonts?.ready.then(sizeRules);
    return () => window.removeEventListener("resize", sizeRules);
  }, []);

  return (
    <svg ref={svg} className="paper" aria-hidden="true">
      <defs>
        <pattern ref={pat} id="ruled0" patternUnits="userSpaceOnUse" width="40" height="34">
          <line ref={line} className="rule" x1={0} x2={40} y1={33.5} y2={33.5} strokeWidth="1" />
        </pattern>
        <linearGradient id="fold0" x1={0} y1={0} x2={0} y2={1}>
          {FOLD.map(([offset, color, opacity], i) => (
            <stop key={i} offset={offset} stopColor={color} stopOpacity={opacity} />
          ))}
        </linearGradient>
      </defs>
      <g filter="url(#letter-edge)">
        <rect className="base" x={0} y={0} width="100%" height="100%" filter="url(#sheet-grain)" />
        <rect x={0} y={0} width="100%" height="100%" fill="url(#ruled0)" />
        <rect x={0} y={0} width="100%" height="100%" fill="url(#fold0)" />
      </g>
    </svg>
  );
}
