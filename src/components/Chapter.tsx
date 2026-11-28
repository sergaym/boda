import type { CSSProperties } from "react";
import type { Chapter as ChapterData } from "@/config/wedding";
import { RawSvg } from "./RawSvg";

const isTodo = (t: string) => /^\[.*\]$/.test(t);

export function Chapter({ c, i }: { c: ChapterData; i: number }) {
  if (c.quiet) {
    return (
      <article className="chapter quiet">
        <div className="text" data-anchor="outside">
          {c.text.map((t, k) => (
            <p key={k} className="press">{t}</p>
          ))}
        </div>
      </article>
    );
  }

  const flip = i % 2 === 1;
  const w = c.photos.length === 1 ? "62%" : c.photos.length === 2 ? "54%" : "42%";

  return (
    <article className={`chapter${flip ? " flip" : ""}`}>
      <div className={`photos ${c.frame}`} data-anchor={flip ? "left" : "right"}>
        <div className="cluster">
          {c.photos.map((ph, k) => (
            <figure key={k} className="frame" style={{ "--r": `${ph.r}deg`, "--w": w } as CSSProperties}>
              {ph.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="ph" src={ph.src} alt={ph.alt ?? ""} loading="lazy" />
              ) : (
                <div className="ph"><span>foto</span></div>
              )}
            </figure>
          ))}
        </div>
        {c.caption && <p className="cap hand">{c.caption}</p>}
      </div>
      <div className="text">
        {c.vignette && <RawSvg name={`vig-${c.vignette}`} />}
        <p className="when hand">{c.when}</p>
        <h3 className="press">{c.title}</h3>
        {c.text.map((t, k) => (
          <p key={k} className={isTodo(t) ? "todo" : undefined}>{t}</p>
        ))}
      </div>
    </article>
  );
}
