export const wedding = {
  couple: {
    partnerOne: "Ana Belén",
    partnerTwo: "Sergio",
  },
  date: new Date("2027-11-06T17:00:00"),
  dateLabel: "6 de noviembre de 2027",
  location: {
    city: "Murcia",
    venue: "La Cañada Honda",
    mapsUrl: "https://maps.google.com/?q=La+Ca%C3%B1ada+Honda+Murcia",
  },
  images: {
    facade: { src: "/fachada.jpg", width: 2088, height: 1394 },
    stairs: { src: "/escalera.png", width: 2090, height: 1390 },
    gardens: { src: "/jardines.jpeg", width: 1920, height: 2560 },
    setup: { src: "/montaje.jpg", width: 1068, height: 1600 },
  },
  hero: {
    tagline: "Nos casamos",
  },
  message:
    "Nos hace especial ilusión poder celebrar este día con vosotros. Gracias por acompañarnos y formar parte de este momento.",
  story: {
    title: "Nuestra historia",
    paragraphs: [
      "Nos conocimos con 14 años y desde entonces no nos hemos separado. Hemos crecido juntos, hemos aprendido juntos y hemos construido una vida entera de la mano.",
      "Después de toda una vida compartida, hemos decidido celebrarlo. No queremos una gran boda: queremos un día íntimo, rodeados solo de la gente que de verdad importa.",
      "Si estás leyendo esto es porque formas parte de esa historia. Gracias por acompañarnos.",
    ],
  },
  logistics: {
    title: "Detalles del día",
    items: [
      {
        label: "Ceremonia",
        value: "17:00 h · La Cañada Honda",
      },
      {
        label: "Cómo llegar",
        value: "A las afueras de Murcia. Hay aparcamiento en el recinto.",
      },
    ],
  },
  rsvp: {
    deadlineLabel: "Confirma tu asistencia",
    email: "anabelenysergio@example.com",
  },
} as const;
