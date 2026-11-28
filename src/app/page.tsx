import { Chapter } from "@/components/Chapter";
import { Countdown } from "@/components/Countdown";
import { DrawOnScroll } from "@/components/DrawOnScroll";
import { LetterPaper } from "@/components/LetterPaper";
import { RawSvg } from "@/components/RawSvg";
import { RsvpForm } from "@/components/RsvpForm";
import { StoryThread } from "@/components/StoryThread";
import { wedding } from "@/config/wedding";

const { hero, letter, signature, chapters, arrive, day, rsvp, footer } = wedding;

/* Pliego de algodón con barbas: el papel va detrás, como primer hijo. */
function SheetPaper() {
  return (
    <svg className="paper" aria-hidden="true">
      <rect x={0} y={0} width="100%" height="100%" filter="url(#sheet-paper)" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* filtros (lápiz, papel, trazo) y símbolos (hoja, limón, azahar) compartidos */}
      <RawSvg name="defs" />

      <header className="hero">
        <div className="wrap">
          <div className="sheet">
            <SheetPaper />
            <RawSvg name="branch" />
            <RawSvg name="stamp" />

            <h1 className="names press">
              {hero.one}
              <span className="y">
                <span className="amp" aria-hidden="true">&amp;</span>
                <span className="sr-y">{" y "}</span>
              </span>
              {hero.two}
            </h1>
            <p className="date press">{hero.date}</p>
            <p className="where">{hero.where}</p>
            <Countdown target={hero.countdownTo} />

            <nav className="nav" aria-label="Secciones">
              <a href="#historia">Nuestra historia</a>
              <a href="#programa">El día</a>
              <a href="#confirmar">Confirmar asistencia</a>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <div className="story" id="story">
          <StoryThread />

          <section className="prologue">
            <div className="wrap">
              <div className="letter">
                <LetterPaper />
                <RawSvg name="sprig" />
                {letter.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
                <span className="sign hand" data-anchor="start">{signature}</span>
              </div>
            </div>
          </section>

          <section id="historia" className="chapters" aria-label="Nuestra historia">
            <div className="wrap" id="chapters">
              {chapters.map((c, i) => (
                <Chapter key={i} c={c} i={i} />
              ))}
            </div>
          </section>

          <section id="programa">
            <div className="wrap">
              <div className="arrive">
                <span className="hand" data-anchor="end">{arrive}</span>
              </div>
              <h2 className="title press">{day.title}</h2>
              <p className="lead">{day.lead}</p>

              <div className="places">
                {day.places.map((pl) => (
                  <article className="place" key={pl.title}>
                    <RawSvg name={pl.drawing} />
                    <h3 className="press">{pl.title}</h3>
                    <p className="when">{pl.when}</p>
                    <p>{pl.text}</p>
                    <div className="map">
                      <a className="btn" href={pl.map} target="_blank" rel="noopener">Ver en el mapa</a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>

        <section id="confirmar">
          <div className="wrap">
            <h2 className="title press">{rsvp.title}</h2>
            <p className="lead">{rsvp.lead}</p>
            <RsvpForm thanks={rsvp.thanks} />
          </div>
        </section>
      </main>

      <footer>
        <RawSvg name="footer" />
        {footer}
      </footer>

      <DrawOnScroll />
    </>
  );
}
