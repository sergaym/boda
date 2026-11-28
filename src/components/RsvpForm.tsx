"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

/* Formulario de confirmación. Todavía no envía a ningún sitio: igual que el
   original, registra los datos en consola y enseña el "Gracias". */
export function RsvpForm({ thanks }: { thanks: string }) {
  const [nota, setNota] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const okRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (done) okRef.current?.focus();
  }, [done]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const val = (id: string) => ((f.elements.namedItem(id) as HTMLInputElement | null)?.value || "").trim();
    const nombre = val("nombre");
    if (!nombre) {
      setNota("Escribe tu nombre para poder confirmar.");
      (f.elements.namedItem("nombre") as HTMLInputElement).focus();
      return;
    }
    const datos = {
      fecha: new Date().toISOString(),
      nombre,
      personas: val("personas") || "1",
      autobus: (f.querySelector('input[name="bus"]:checked') as HTMLInputElement | null)?.value || "",
      alergias: val("alergias") || "Ninguna",
      mensaje: val("mensaje"),
    };
    console.log("RSVP (sin endpoint configurado):", datos);
    setDone(nombre);
  }

  if (done) {
    return (
      <div className="rsvp-ok" ref={okRef} tabIndex={-1}>
        <p className="hand rsvp-ok-title">Gracias, {done.split(" ")[0]}.</p>
        <p>{thanks}</p>
      </div>
    );
  }

  return (
    <form className="form" id="rsvp" noValidate onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="nombre">Nombre y apellidos</label>
        <input type="text" id="nombre" name="nombre" autoComplete="name" required />
      </div>

      <div id="si-bloque">
        <div className="row">
          <div className="field">
            <label htmlFor="personas">Personas en total, contigo</label>
            <input type="number" id="personas" name="personas" min={1} max={10} defaultValue={1} inputMode="numeric" />
          </div>
          <fieldset className="field">
            <legend>¿Necesitáis autobús?</legend>
            <div className="choices">
              <label><input type="radio" name="bus" value="Sí" /> Sí</label>
              <label><input type="radio" name="bus" value="No" defaultChecked /> No</label>
            </div>
          </fieldset>
        </div>
        <div className="field" style={{ marginTop: "1.4rem" }}>
          <label htmlFor="alergias">Alergias o dietas especiales</label>
          <input type="text" id="alergias" name="alergias" placeholder="Ninguna" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="mensaje">Un mensaje para nosotros (opcional)</label>
        <textarea id="mensaje" name="mensaje" rows={2} />
      </div>

      <div className="actions">
        <button type="submit" className="btn lemon">Confirmar</button>
        <p className="note" id="nota" aria-live="polite">{nota}</p>
      </div>
    </form>
  );
}
