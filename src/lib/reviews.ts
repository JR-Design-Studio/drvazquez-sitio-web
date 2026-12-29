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
  /** Our translation, shown on the English site. */
  en: { date: string; text: string };
  /** Google profile photo (only for reviewers who have one). */
  photo?: string;
};

export const GOOGLE_REVIEWS_URL = "https://share.google/GM6ccfxWrzfZUgf9o";

export const REVIEWS: Review[] = [
  {
    name: "Karla G.",
    date: "Hace 4 meses",
    text: "Quiero agradecer al Dr Victor Vázquez y a todo su equipo por la excelente atención que he recibido durante todo mi proceso. Desde la primera consulta me hicieron sentir en confianza y siempre han estado pendientes de mi recuperación, respondiendo todas mis dudas. El doctor es muy dedicado, transmite seguridad y realmente se preocupa por el bienestar de sus pacientes.",
    en: {
      date: "4 months ago",
      text: "I want to thank Dr. Victor Vázquez and his whole team for the excellent care I have received throughout my process. From the first consultation they made me feel at ease, and they have always kept track of my recovery, answering all my questions. The doctor is very dedicated, conveys confidence and truly cares about his patients’ well-being.",
    },
  },
  {
    name: "Brenda P.",
    date: "Hace 3 meses",
    text: "Excelente cirujano, muy profesional y ético en su trabajo. Desde la primera consulta transmite confianza y explica todo con claridad. Los resultados superaron mis expectativas. Sin duda, lo recomiendo ampliamente.",
    en: {
      date: "3 months ago",
      text: "Excellent surgeon, very professional and ethical in his work. From the first consultation he inspires trust and explains everything clearly. The results exceeded my expectations. Without a doubt, I highly recommend him.",
    },
  },
  {
    name: "Viviana D.",
    date: "Hace un año",
    text: "¡Recientemente me sometí a una abdominoplastia con el Dr. Víctor Vázquez y no podría estar más feliz con los resultados! Su equipo, desde el primer día, ha estado en constante comunicación conmigo y siempre responden rápidamente a todas mis preguntas postoperatorias…",
    en: {
      date: "A year ago",
      text: "I recently had a tummy tuck with Dr. Víctor Vázquez and I couldn’t be happier with the results! From day one, his team has been in constant communication with me and always responds quickly to all my postoperative questions…",
    },
  },
  {
    name: "Mariana G.",
    date: "Hace 8 meses",
    text: "Excelente cirujano certificado, excelente servició, te acompaña su equipo en todo el proceso, me realice la Rinoplastia y me encantó el resultado, también me realicé 3 sesiones del tratamiento de láser CO2 para tratar cicatrices de acné y poros abiertos, Lo recomiendo 100%",
    en: {
      date: "8 months ago",
      text: "Excellent certified surgeon, excellent service, his team is with you throughout the whole process. I had a rhinoplasty and loved the result. I also had 3 CO2 laser sessions to treat acne scars and open pores. I recommend him 100%",
    },
  },
  {
    name: "Paulina D.",
    date: "Hace 2 años",
    text: "El mejor Dr del mundo, quedé muy satisfecha con mi lipo 360 y lipotrasferencia a mis glúteos, es muy paciente y resuelve todas mis dudas y su equipo súper profesional, muy recomendado",
    en: {
      date: "2 years ago",
      text: "The best doctor in the world. I was very satisfied with my lipo 360 and fat transfer to my buttocks. He is very patient and answers all my questions, and his team is super professional, highly recommended",
    },
  },
  {
    name: "María M.",
    date: "Hace 3 meses",
    text: "Tuve valoración online, me fue muy bien y la información fue muy clara y la atención excelente. Me gustaron mis resultados, me operé al año pasado y quede hermosa.",
    en: {
      date: "3 months ago",
      text: "I had an online evaluation, it went very well, the information was very clear and the service was excellent. I liked my results; I had my surgery last year and I look beautiful.",
    },
  },
  {
    name: "Estefanía B.",
    date: "Hace 2 años",
    photo: "/images/reviews/estefania-b.png",
    text: "Yo me puse implantes mamarios con el Dr. Vázquez hace un año y me encanta mi resultado 🤩 súper atento el y sobre todo su equipo me dio una atención personalizada, recomendado",
    en: {
      date: "2 years ago",
      text: "I got breast implants with Dr. Vázquez a year ago and I love my result 🤩 He is super attentive, and above all his team gave me personalized care, recommended",
    },
  },
  {
    name: "Fernanda Z.",
    date: "Hace un año",
    text: "Súper recomendado, súper profesional, me súper encantó el resultado, estoy muy feliz y agradecida, el equipo súper amable, las mejores atenciones",
    en: {
      date: "A year ago",
      text: "Super recommended, super professional, I absolutely loved the result. I am very happy and grateful, the team is super kind, the best care",
    },
  },
  {
    name: "Ignacio L.",
    date: "Hace 2 años",
    photo: "/images/reviews/ignacio-l.png",
    text: "Lo recomiendo ampliamente me hice una rino la cual me encanto el resultado, y tambien me hice el tratamiento morpheus el cual me ayudo mucho a quitar las marcas de acne que tenia, de lo unico que me arrepiento es de no haber ido antes.",
    en: {
      date: "2 years ago",
      text: "I highly recommend him. I had a rhinoplasty and loved the result, and I also had the Morpheus treatment, which helped me a lot to remove the acne marks I had. The only thing I regret is not having gone sooner.",
    },
  },
];
