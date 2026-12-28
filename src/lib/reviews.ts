/**
 * 5-star reviews from the Google Business profile
 * "Dr. Victor Vazquez - Cirujano Plástico" (Zapopan), collected Dec 2026.
 * Names are shortened to first name + initial. Text is kept as written by
 * the patient; very long reviews are excerpted (ending in "…").
 * Relative dates ("Hace …") are as shown on Google at collection time.
 */
export type Review = {
  name: string;
  date: string;
  text: string;
  /** Google profile photo (only for reviewers who have one). */
  photo?: string;
};

export const GOOGLE_REVIEWS_URL = "https://share.google/GM6ccfxWrzfZUgf9o";

export const REVIEWS: Review[] = [
  {
    name: "Karla G.",
    date: "Hace 4 meses",
    text: "Quiero agradecer al Dr Victor Vázquez y a todo su equipo por la excelente atención que he recibido durante todo mi proceso. Desde la primera consulta me hicieron sentir en confianza y siempre han estado pendientes de mi recuperación, respondiendo todas mis dudas. El doctor es muy dedicado, transmite seguridad y realmente se preocupa por el bienestar de sus pacientes.",
  },
  {
    name: "Brenda P.",
    date: "Hace 3 meses",
    text: "Excelente cirujano, muy profesional y ético en su trabajo. Desde la primera consulta transmite confianza y explica todo con claridad. Los resultados superaron mis expectativas. Sin duda, lo recomiendo ampliamente.",
  },
  {
    name: "Viviana D.",
    date: "Hace un año",
    text: "¡Recientemente me sometí a una abdominoplastia con el Dr. Víctor Vázquez y no podría estar más feliz con los resultados! Su equipo, desde el primer día, ha estado en constante comunicación conmigo y siempre responden rápidamente a todas mis preguntas postoperatorias…",
  },
  {
    name: "Mariana G.",
    date: "Hace 8 meses",
    text: "Excelente cirujano certificado, excelente servició, te acompaña su equipo en todo el proceso, me realice la Rinoplastia y me encantó el resultado, también me realicé 3 sesiones del tratamiento de láser CO2 para tratar cicatrices de acné y poros abiertos, Lo recomiendo 100%",
  },
  {
    name: "Paulina D.",
    date: "Hace 2 años",
    text: "El mejor Dr del mundo, quedé muy satisfecha con mi lipo 360 y lipotrasferencia a mis glúteos, es muy paciente y resuelve todas mis dudas y su equipo súper profesional, muy recomendado",
  },
  {
    name: "María M.",
    date: "Hace 3 meses",
    text: "Tuve valoración online, me fue muy bien y la información fue muy clara y la atención excelente. Me gustaron mis resultados, me operé al año pasado y quede hermosa.",
  },
  {
    name: "Estefanía B.",
    date: "Hace 2 años",
    photo: "/images/reviews/estefania-b.png",
    text: "Yo me puse implantes mamarios con el Dr. Vázquez hace un año y me encanta mi resultado 🤩 súper atento el y sobre todo su equipo me dio una atención personalizada, recomendado",
  },
  {
    name: "Fernanda Z.",
    date: "Hace un año",
    text: "Súper recomendado, súper profesional, me súper encantó el resultado, estoy muy feliz y agradecida, el equipo súper amable, las mejores atenciones",
  },
  {
    name: "Ignacio L.",
    date: "Hace 2 años",
    photo: "/images/reviews/ignacio-l.png",
    text: "Lo recomiendo ampliamente me hice una rino la cual me encanto el resultado, y tambien me hice el tratamiento morpheus el cual me ayudo mucho a quitar las marcas de acne que tenia, de lo unico que me arrepiento es de no haber ido antes.",
  },
];
