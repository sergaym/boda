import { Countdown } from "@/components/Countdown";
import { wedding } from "@/config/wedding";

const { couple, dateLabel, location, hero, message, story, logistics, rsvp } =
  wedding;

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-8 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.35em] text-muted">
        {hero.tagline}
      </p>

      <h1 className="mt-10 font-script text-6xl leading-tight text-foreground">
        {couple.partnerOne}
        <span className="my-2 block text-4xl text-accent">&amp;</span>
        {couple.partnerTwo}
      </h1>

      <Wave />

      <p className="mt-10 font-script text-2xl text-accent">{dateLabel}</p>
      <p className="mt-1 text-sm uppercase tracking-[0.25em] text-muted">
        {location.venue} · {location.city}
      </p>

      <p className="mt-12 max-w-sm text-lg font-light leading-relaxed text-foreground/80">
        {message}
      </p>
      <p className="mt-6 font-script text-2xl text-foreground">
        {couple.partnerOne} &amp; {couple.partnerTwo}
      </p>

      <div className="mt-16">
        <Countdown date={new Date(wedding.date)} />
      </div>

      <Wave className="mt-20" />

      <section className="mt-20">
        <h2 className="font-script text-4xl text-accent">{story.title}</h2>
        <div className="mt-8 space-y-6">
          {story.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="text-lg font-light leading-relaxed text-foreground/80"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <Wave className="mt-20" />

      <section className="mt-20 w-full">
        <h2 className="font-script text-4xl text-accent">{logistics.title}</h2>
        <dl className="mt-8 space-y-8 text-left">
          {logistics.items.map((item) => (
            <div key={item.label}>
              <dt className="text-xs uppercase tracking-[0.25em] text-muted">
                {item.label}
              </dt>
              <dd className="mt-2 text-lg font-light leading-relaxed text-foreground/80">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
        <a
          href={location.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center text-sm uppercase tracking-[0.2em] text-accent underline underline-offset-4 transition-colors hover:text-foreground"
        >
          Ver ubicación en el mapa
        </a>
      </section>

      <Wave className="mt-20" />

      <section className="mt-20">
        <p className="text-lg font-light leading-relaxed text-foreground/80">
          {rsvp.deadlineLabel}
        </p>
        <a
          href={`mailto:${rsvp.email}?subject=Confirmación de asistencia`}
          className="mt-6 inline-flex items-center justify-center rounded-full border border-accent px-8 py-3 text-xs uppercase tracking-[0.25em] text-accent transition-colors hover:bg-accent hover:text-background"
        >
          Confirmar
        </a>
      </section>
    </main>
  );
}

function Wave({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 16"
      className={`h-4 w-28 text-accent/70 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M2 10c6-8 12-8 18 0s12 8 18 0 12-8 18 0 12 8 18 0 12-8 18 0 12 8 18 0" />
    </svg>
  );
}
