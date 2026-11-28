import { readFileSync } from "node:fs";
import path from "node:path";
import type { CSSProperties, SVGProps } from "react";

/* Pinta inline un SVG de src/drawings tal cual. Tiene que ir inline (no <img>)
   porque el CSS anima sus trazos y los colorea con var(--pen). Se lee en el
   servidor, así que no añade nada al JS del cliente. */

const DIR = path.join(process.cwd(), "src/drawings");

function toStyle(s: string): CSSProperties {
  const out: Record<string, string> = {};
  for (const decl of s.split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const k = decl.slice(0, i).trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out[k] = decl.slice(i + 1).trim();
  }
  return out as CSSProperties;
}

function load(name: string) {
  const raw = readFileSync(path.join(DIR, `${name}.svg`), "utf8").trim();
  const m = raw.match(/^<svg([^>]*)>([\s\S]*)<\/svg>$/);
  if (!m) throw new Error(`src/drawings/${name}.svg no es un <svg> válido`);
  const props: Record<string, unknown> = {};
  for (const [, k, v] of m[1].matchAll(/([\w:-]+)="([^"]*)"/g)) {
    if (k === "class") props.className = v;
    else if (k === "style") props.style = toStyle(v);
    else props[k] = v;
  }
  return { props: props as SVGProps<SVGSVGElement>, inner: m[2] };
}

export function RawSvg({ name }: { name: string }) {
  const { props, inner } = load(name);
  return <svg {...props} dangerouslySetInnerHTML={{ __html: inner }} />;
}
