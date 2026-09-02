"use client";

import { useEffect, useState } from "react";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function diff(target: Date): TimeLeft {
  const total = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(total / 86_400_000),
    hours: Math.floor((total / 3_600_000) % 24),
    minutes: Math.floor((total / 60_000) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}

const units: { key: keyof TimeLeft; label: string }[] = [
  { key: "days", label: "días" },
  { key: "hours", label: "horas" },
  { key: "minutes", label: "min" },
  { key: "seconds", label: "seg" },
];

export function Countdown({ date }: { date: Date }) {
  const [left, setLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const tick = () => setLeft(diff(date));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [date]);

  return (
    <div className="flex flex-col items-center">
      <p className="font-script text-2xl text-foreground/80">Faltan...</p>
      <div className="mt-4 flex items-start justify-center gap-6 sm:gap-8">
        {units.map(({ key, label }) => (
          <div key={key} className="flex w-12 flex-col items-center">
            <span className="font-script text-3xl text-foreground sm:text-4xl">
              {left ? String(left[key]).padStart(2, "0") : "--"}
            </span>
            <span className="mt-2 text-[0.6rem] uppercase tracking-[0.25em] text-muted">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
