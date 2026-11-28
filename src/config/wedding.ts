/* Todo el contenido editable de la web. Los textos entre [corchetes] se pintan
   en cursiva gris como pendientes de escribir. */

export type FrameShape = "oval" | "window" | "arch" | "portal";
export type Vignette = "murcia" | "madrid";

export type Photo = {
  /** Ruta en /public (p. ej. "/fotos/2008.jpg") o URL https. Vacío = hueco "foto". */
  src: string;
  alt?: string;
  /** Inclinación del marco en grados. */
  r: number;
};

export type Chapter =
  | {
      quiet?: false;
      when: string;
      title: string;
      frame: FrameShape;
      vignette?: Vignette;
      text: string[];
      photos: Photo[];
      caption?: string;
    }
  | { quiet: true; text: string[] };

export const wedding = {
  title: "Ana Belén y Sergio · 6 de noviembre de 2027",
  hero: {
    one: "Ana Belén",
    two: "Sergio",
    date: "Sábado, 6 de noviembre de 2027",
    where: "Catedral de Murcia y La Cañada Honda, Librilla",
    /** Hasta dónde cuenta la cuenta atrás (hora de Murcia). Ajustar cuando se confirme la hora de la ceremonia. */
    countdownTo: "2027-11-06T12:00:00+01:00",
  },
  letter: [
    "Llevamos juntos casi toda la vida. Muchos de vosotros habéis estado en buena parte de ella, en los momentos buenos y en los que no lo fueron tanto.",
    "El 6 de noviembre de 2027 nos casamos, y queremos celebrarlo con vosotros.",
  ],
  signature: "Ana Belén y Sergio",
  chapters: [
    {
      when: "Murcia, [años]",
      title: "Desde pequeños",
      frame: "oval",
      vignette: "murcia",
      text: ["[Cómo y dónde os conocisteis. Dos o tres líneas.]"],
      photos: [
        { src: "", r: -3 },
        { src: "", r: 4 },
      ],
      caption: "[Pie de foto, lugar y año]",
    },
    {
      when: "[Lugar], [años]",
      title: "[Título del capítulo]",
      frame: "window",
      text: ["[La adolescencia: el instituto, los amigos, lo que recordáis de esa época.]"],
      photos: [
        { src: "", r: 2 },
        { src: "", r: -4 },
      ],
      caption: "[Pie de foto]",
    },
    {
      when: "[Lugar], [año]",
      title: "[Cuando empezasteis]",
      frame: "window",
      text: ["[El momento en que pasasteis a ser pareja.]"],
      photos: [
        { src: "", r: -2 },
        { src: "", r: 3 },
        { src: "", r: -5 },
      ],
      caption: "[Pie de foto]",
    },
    {
      when: "Madrid, [años]",
      title: "De un sitio a otro",
      frame: "arch",
      vignette: "madrid",
      text: ["[Las mudanzas, los estudios, los trabajos. A dónde os llevó la vida y cómo lo vivisteis juntos.]"],
      photos: [
        { src: "", r: 3 },
        { src: "", r: -3 },
      ],
      caption: "[Pie de foto]",
    },
    {
      quiet: true,
      text: [
        "También hubo años difíciles. No hace falta contarlos aquí, porque muchos de vosotros estuvisteis con nosotros en ellos.",
      ],
    },
    {
      when: "[Lugar], [años]",
      title: "[Nuestra casa]",
      frame: "arch",
      text: ["[El presente: dónde vivís, cómo es vuestro día a día.]"],
      photos: [
        { src: "", r: -2 },
        { src: "", r: 4 },
      ],
      caption: "[Pie de foto]",
    },
    {
      when: "[Lugar], [fecha]",
      title: "[La pedida]",
      frame: "portal",
      text: ["[Cómo fue la pedida.]"],
      photos: [{ src: "", r: 0 }],
      caption: "[Pie de foto]",
    },
  ] satisfies Chapter[] as Chapter[],
  arrive: "Y hasta aquí hemos llegado.",
  day: {
    title: "El día",
    lead: "Nos casamos por la mañana en la Catedral y lo celebramos después, todo el día, en La Cañada Honda.",
    places: [
      {
        drawing: "catedral",
        title: "Ceremonia",
        when: "Catedral de Santa María, Murcia",
        text: "Plaza del Cardenal Belluga. Hora por confirmar.",
        map: "https://www.google.com/maps/search/?api=1&query=Catedral+de+Murcia",
      },
      {
        drawing: "canada-honda",
        title: "Celebración",
        when: "La Cañada Honda, Librilla",
        text: "Después de la ceremonia, comida y fiesta en la finca, a unos 25 km de Murcia.",
        map: "https://www.google.com/maps/search/?api=1&query=La+Ca%C3%B1ada+Honda+Librilla+Murcia",
      },
    ],
  },
  rsvp: {
    title: "Confirmar asistencia",
    lead: "Déjanos tus datos y los de quien venga contigo para tenerlo todo organizado.",
    thanks: "Tenemos tu confirmación. Nos vemos el 6 de noviembre.",
  },
  footer: "Ana Belén y Sergio, Murcia, 2027",
};
