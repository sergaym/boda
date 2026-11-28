"use client";

import { useEffect, useState } from "react";

/* Cuenta atrás de la portada. Se calcula en el cliente para no desfasar la
   hora del servidor. Cada cifra cambia por separado: la vieja cae y se
   difumina mientras la nueva entra desde arriba. */

type Left = { d: number; h: number; m: number; s: number } | "today" | "past";

const DAY = 86_400_000;

function compute(target: number): Left {
  const ms = target - Date.now();
  if (ms <= 0) return ms > -DAY ? "today" : "past";
  return {
    d: Math.floor(ms / DAY),
    h: Math.floor((ms / 3_600_000) % 24),
    m: Math.floor((ms / 60_000) % 60),
    s: Math.floor((ms / 1000) % 60),
  };
}

const UNITS = [
  ["d", "días"],
  ["h", "horas"],
  ["m", "minutos"],
  ["s", "segundos"],
] as const;

function Digit({ ch }: { ch: string }) {
  const [cur, setCur] = useState(ch);
  const [prev, setPrev] = useState<string | null>(null);
  if (ch !== cur) {
    setPrev(cur);
    setCur(ch);
  }
  return (
    <span className="cd-d">
      <span key={`in-${cur}`} className="cd-in">{cur}</span>
      {prev !== null && (
        <span key={`out-${prev}-${cur}`} className="cd-out" aria-hidden="true">{prev}</span>
      )}
    </span>
  );
}

export function Countdown({ target }: { target: string }) {
  const [left, setLeft] = useState<Left | null>(null);

  useEffect(() => {
    const t = new Date(target).getTime();
    const tick = () => setLeft(compute(t));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  if (left === "past") return null;
  if (left === "today") {
    return <p className="countdown-today hand">¡Hoy nos casamos!</p>;
  }

  const label = left
    ? `Faltan ${left.d} días, ${left.h} horas y ${left.m} minutos`
    : "Cuenta atrás";

  return (
    <div className={`countdown${left ? " is-ready" : ""}`} role="timer" aria-label={label}>
      {UNITS.map(([k, name]) => {
        if (!left) {
          // hueco provisional hasta tener la hora del cliente; las cifras reales entran animadas
          return (
            <div className="cd-unit" key={k} aria-hidden="true">
              <span className="cd-n"><span className="cd-d"><span className="cd-in">0</span></span><span className="cd-d"><span className="cd-in">0</span></span></span>
              <span className="cd-l hand">{name}</span>
            </div>
          );
        }
        const text = k === "d" ? String(left[k]) : String(left[k]).padStart(2, "0");
        // las cifras se alinean por la derecha para que el cambio de 100 a 99 días no las baraje
        const digits = text.split("").reverse();
        return (
          <div className="cd-unit" key={k} aria-hidden="true">
            <span className="cd-n">
              {digits
                .map((ch, i) => <Digit key={i} ch={ch} />)
                .reverse()}
            </span>
            <span className="cd-l hand">{name}</span>
          </div>
        );
      })}
    </div>
  );
}
