/*
 * Body of every blog article, keyed by the article id in `blog.tsx`.
 * BORRADORES: texts written for the launch of the site, pending review and
 * approval by Dr. Vázquez before they are published.
 */

export type ArticleSection = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
};

export const ARTICLE_CONTENT: Record<string, ArticleSection[]> = {
  "que-es-quantum": [
    {
      paragraphs: [
        "Si estás investigando una liposucción, seguro ya viste la palabra Quantum. Y seguro también te preguntaste si es un extra innecesario o si de verdad cambia el resultado. La respuesta corta: cambia cómo se ve tu piel después.",
        "La liposucción retira grasa, pero no retira piel. Cuando el volumen baja, la piel tiene que adaptarse al nuevo contorno, y no todas las pieles lo hacen igual. Ahí es donde entra esta tecnología.",
      ],
    },
    {
      heading: "¿Qué es Quantum?",
      paragraphs: [
        "Es una tecnología de radiofrecuencia que se aplica por debajo de la piel, a través de incisiones muy pequeñas. La energía calienta el tejido de forma controlada para favorecer su contracción y estimular la formación de colágeno en las semanas y meses siguientes.",
        "No sustituye a la liposucción: la complementa. La lipo da forma; la radiofrecuencia ayuda a que la piel acompañe esa forma.",
      ],
    },
    {
      heading: "¿Para quién puede ser buena opción?",
      list: [
        "Personas con flacidez leve o moderada en la zona a tratar.",
        "Zonas donde la piel suele ser más delgada, como brazos, abdomen o cara interna de los muslos.",
        "Quienes han tenido cambios de peso y conservan una calidad de piel razonable.",
      ],
    },
    {
      heading: "¿Cuándo no es suficiente?",
      paragraphs: [
        "Si hay mucha piel sobrante, estrías extensas o separación de los músculos del abdomen, la radiofrecuencia no reemplaza a una cirugía que retire piel, como la abdominoplastia. Decirlo a tiempo evita expectativas que ninguna tecnología puede cumplir.",
      ],
    },
    {
      heading: "Recuperación y riesgos",
      paragraphs: [
        "La recuperación suele ir de la mano con la de la liposucción: inflamación, moretones, uso de faja y regreso gradual a la actividad. La retracción de la piel no es inmediata; se aprecia poco a poco durante varios meses.",
        "Como todo procedimiento, tiene riesgos: quemaduras, cambios de sensibilidad, irregularidades, acumulación de líquido o infección. Por eso importa quién lo realiza y que exista una valoración previa.",
      ],
    },
    {
      heading: "Preguntas para tu valoración",
      list: [
        "¿Mi flacidez se puede tratar con radiofrecuencia o necesito retirar piel?",
        "¿En qué zonas la recomienda y en cuáles no?",
        "¿Qué cambio es realista esperar en mi caso?",
      ],
    },
  ],

  "lipo-o-ribxcar": [
    {
      paragraphs: [
        "Las dos buscan una cintura más definida, pero trabajan sobre cosas distintas. Entender esa diferencia es lo que te ayuda a saber cuál tiene sentido para ti.",
      ],
    },
    {
      heading: "La liposucción trabaja sobre la grasa",
      paragraphs: [
        "Retira depósitos de grasa localizada en abdomen, cintura y espalda para mejorar el contorno. Funciona mejor cuando lo que ensancha la cintura es grasa y la piel tiene buena elasticidad.",
        "No es un método para bajar de peso, y no modifica los huesos ni la musculatura.",
      ],
    },
    {
      heading: "Ribxcar trabaja sobre las costillas",
      paragraphs: [
        "Es una técnica de remodelación costal: se actúa sobre las últimas costillas, sin extraerlas, para que cicatricen en una posición más cerrada. Después se necesita un corsé durante semanas o meses, porque es lo que guía la nueva forma.",
        "Se considera cuando la cintura es ancha por la estructura ósea y no por la grasa.",
      ],
    },
    {
      heading: "¿Cómo saber cuál es para ti?",
      list: [
        "Si puedes pellizcar grasa en la cintura, probablemente la conversación empiece por la liposucción.",
        "Si eres delgada y aun así tu cintura es recta, puede tratarse de tu estructura ósea.",
        "Si hay piel sobrante, quizá ninguna de las dos sea suficiente por sí sola.",
        "En algunos casos pueden combinarse, siempre que tu salud lo permita.",
      ],
    },
    {
      heading: "Recuperación y riesgos",
      paragraphs: [
        "Tras una liposucción es normal tener inflamación, moretones y usar faja. Entre sus riesgos están las irregularidades, la acumulación de líquido, la infección y los coágulos.",
        "En la remodelación costal el dolor al moverte o respirar profundo puede ser mayor, y el apego al corsé es indispensable. Sus riesgos incluyen asimetrías, dolor persistente y lesión de la membrana que cubre el pulmón. Es una técnica más reciente, por lo que hay menos información a largo plazo.",
      ],
    },
    {
      heading: "La decisión se toma en consulta",
      paragraphs: [
        "Una foto no distingue entre grasa, piel y hueso. La exploración física sí. En la valoración se revisa qué está definiendo tu cintura, tu historial de salud y qué resultado es realista.",
      ],
    },
  ],

  "guia-implantes": [
    {
      paragraphs: [
        "“¿Cuántos cc me pongo?” es la pregunta más común, y rara vez es la mejor para empezar. El mismo implante puede verse discreto en una persona y muy proyectado en otra. El tamaño correcto parte de tu cuerpo, no de un número.",
      ],
    },
    {
      heading: "Qué se toma en cuenta",
      list: [
        "El ancho de tu tórax y de la base de tu pecho, que marca qué tan ancho puede ser el implante.",
        "La cantidad de tejido propio, que ayuda a cubrir los bordes.",
        "La elasticidad de tu piel y si existe caída.",
        "Tu estatura, tus hombros y tu cadera, para conservar la proporción.",
        "Tu estilo de vida: deporte, trabajo y ropa que usas.",
      ],
    },
    {
      heading: "Volumen no es lo mismo que proyección",
      paragraphs: [
        "Dos implantes con los mismos centímetros cúbicos pueden tener distinta base y distinta proyección. Uno más ancho reparte el volumen; uno más proyectado lo lleva hacia adelante. Por eso comparar solo los cc de una amiga no te dice cómo se verá en ti.",
      ],
    },
    {
      heading: "¿Implantes, levantamiento o ambos?",
      paragraphs: [
        "El implante da volumen, pero no corrige por sí solo una caída importante. Si el pezón está por debajo del pliegue del pecho o hay piel sobrante, puede hacer falta una mastopexia, con o sin implante.",
      ],
    },
    {
      heading: "Piensa también a largo plazo",
      paragraphs: [
        "Un implante más grande pesa más y exige más a tu piel con los años. Además, los implantes no son para toda la vida: necesitan seguimiento y es posible que en algún momento requieran un cambio o una nueva cirugía.",
        "Entre los riesgos que debes platicar con tu cirujano están la contractura capsular, la ruptura, la infección, los cambios de sensibilidad y otras complicaciones poco frecuentes asociadas a los implantes.",
      ],
    },
    {
      heading: "Cómo prepararte para la consulta",
      list: [
        "Lleva dos o tres fotos de referencia y di qué te gusta de cada una.",
        "Cuéntale al doctor si piensas embarazarte o si esperas cambios de peso.",
        "Comparte tus antecedentes, incluidos los familiares de cáncer de mama.",
        "Pregunta qué tamaño no te recomienda y por qué.",
      ],
    },
  ],

  "checklist-viaje": [
    {
      paragraphs: [
        "Viajar para operarte requiere un poco más de planeación que unas vacaciones. Usa esta lista como punto de partida y ajústala con las indicaciones que recibas de tu equipo médico.",
      ],
    },
    {
      heading: "Documentos",
      list: [
        "Identificación oficial o pasaporte vigente y, si aplica, tu visa.",
        "Resultados de tus estudios preoperatorios, impresos y en tu celular.",
        "Lista de medicamentos, dosis, alergias y cirugías previas.",
        "Datos de un contacto de emergencia y de tu hospedaje.",
      ],
    },
    {
      heading: "Ropa cómoda",
      list: [
        "Blusas o camisas que abran por el frente, para no levantar los brazos.",
        "Pantalones holgados con cintura suave.",
        "Ropa interior cómoda de algodón.",
        "Zapatos sin agujetas y con suela antiderrapante.",
        "La faja o el brasier quirúrgico que te hayan indicado.",
      ],
    },
    {
      heading: "Para tu recuperación",
      list: [
        "Tus medicamentos habituales en su empaque original y en el equipaje de mano.",
        "Almohada de viaje y cargador con cable largo.",
        "Artículos de higiene sin fragancia.",
        "Termo con popote y snacks ligeros.",
      ],
    },
    {
      heading: "Antes de salir de casa",
      list: [
        "Confirma con tu cirujano qué medicamentos o suplementos debes suspender y cuándo. No suspendas ninguno por tu cuenta.",
        "Si fumas o vapeas, dilo: afecta la cicatrización y la seguridad de la cirugía.",
        "Organiza que alguien te acompañe, sobre todo los primeros días.",
        "Compra un boleto de regreso flexible.",
      ],
    },
    {
      heading: "¿Cuántos días debo quedarme?",
      paragraphs: [
        "Generalmente se recomienda reservar de 12 a 17 días en la ciudad, según la cirugía. El regreso depende de tu evolución y de que tu cirujano lo autorice, no solo de la fecha del boleto.",
        "Permanecer mucho tiempo sentada después de una cirugía aumenta el riesgo de coágulos. Pregunta qué medidas debes tomar durante el trayecto.",
      ],
    },
    {
      heading: "Cuándo pedir ayuda de inmediato",
      paragraphs: [
        "Dolor en el pecho, falta de aire, hinchazón o dolor en una sola pierna, fiebre o sangrado que no cede son motivos para acudir a urgencias, estés donde estés.",
      ],
    },
  ],

  "tipos-abdominoplastia": [
    {
      paragraphs: [
        "La abdominoplastia tiene fama de ser una cirugía enorme y temida. Es una cirugía mayor, sí, pero no siempre es la misma: existen distintos tipos y la elección depende de dónde está la piel sobrante y de cómo están tus músculos.",
      ],
    },
    {
      heading: "¿Qué corrige?",
      paragraphs: [
        "Retira piel y grasa sobrantes y, cuando hace falta, repara la separación de los músculos del abdomen, conocida como diástasis, que es frecuente después del embarazo. Eso no se logra con ejercicio ni con liposucción sola.",
      ],
    },
    {
      heading: "Mini abdominoplastia",
      paragraphs: [
        "Para flacidez leve, concentrada por debajo del ombligo. La cicatriz suele ser más corta y, en general, el ombligo no se reubica.",
      ],
    },
    {
      heading: "Abdominoplastia completa",
      paragraphs: [
        "Trata el abdomen por arriba y por debajo del ombligo. Se retira la piel sobrante, se reparan los músculos si es necesario y se reubica el ombligo. La cicatriz queda en la parte baja, de cadera a cadera.",
      ],
    },
    {
      heading: "Abdominoplastia extendida",
      paragraphs: [
        "Prolonga la incisión hacia los costados para tratar también la piel sobrante de los flancos.",
      ],
    },
    {
      heading: "Abdominoplastia circular",
      paragraphs: [
        "Rodea toda la cintura. Suele considerarse cuando hay flacidez en abdomen, costados y espalda baja, por ejemplo después de una pérdida importante de peso.",
      ],
    },
    {
      heading: "La recuperación, sin rodeos",
      paragraphs: [
        "Los primeros días se siente tensión y cuesta enderezarse por completo. Muchas personas retoman actividades ligeras entre la segunda y la cuarta semana, y el ejercicio intenso más adelante, cuando el cirujano lo autoriza.",
        "La cicatriz es permanente, aunque se planea para que quede en una zona discreta y suele aclararse con los meses. Entre los riesgos están la acumulación de líquido, los problemas de cicatrización, la infección y los coágulos.",
      ],
    },
    {
      heading: "¿Es buen momento para ti?",
      paragraphs: [
        "Conviene tener un peso estable, no fumar y no planear un embarazo próximo. En la valoración se define qué tipo necesitas o si existe una opción menos invasiva.",
      ],
    },
  ],

  cicatriz: [
    {
      paragraphs: [
        "Toda cirugía deja cicatriz. No se puede borrar por completo, pero en muchos casos sí se puede mejorar su color, su textura y su relieve para que llame menos la atención. El láser CO2 es una de las herramientas para lograrlo.",
      ],
    },
    {
      heading: "Primero, dale tiempo",
      paragraphs: [
        "Una cicatriz pasa por etapas. Al inicio es normal que esté roja, firme o un poco elevada; después se aplana y se aclara. Ese proceso puede tomar un año o más, así que la cicatriz del segundo mes no es la definitiva.",
      ],
    },
    {
      heading: "¿Qué hace el láser CO2 fraccionado?",
      paragraphs: [
        "Crea columnas microscópicas de calor en la piel y deja tejido sano entre ellas. Al repararse, la piel produce colágeno nuevo y se renueva, lo que puede suavizar la textura y ayudar a que la cicatriz se integre mejor con la piel que la rodea.",
      ],
    },
    {
      heading: "¿En qué cicatrices puede ayudar?",
      list: [
        "Cicatrices de cirugía con textura irregular.",
        "Cicatrices hundidas, como algunas de acné.",
        "Cicatrices que ya cerraron por completo y no tienen infección.",
      ],
    },
    {
      heading: "Cuándo hay que tener más cuidado",
      paragraphs: [
        "Las cicatrices queloides, que crecen más allá de la herida original, suelen necesitar otro tipo de tratamiento. Las pieles morenas pueden tratarse, pero tienen mayor riesgo de manchas, por lo que los parámetros y los cuidados deben ajustarse.",
      ],
    },
    {
      heading: "Recuperación y cuidados",
      list: [
        "Espera enrojecimiento, sensación de calor y descamación. La recuperación suele tomar de 1 a 2 semanas.",
        "Evita el sol y usa protector solar todos los días.",
        "No arranques las costritas ni uses productos irritantes.",
        "Es posible que necesites más de una sesión.",
      ],
    },
    {
      heading: "Lo que sí puedes hacer desde hoy",
      paragraphs: [
        "Protege la cicatriz del sol, no fumes y sigue las indicaciones de tu cirujano sobre geles o parches de silicona. Si duele, crece, supura o cambia de aspecto, pide una revisión antes de pensar en el láser.",
      ],
    },
  ],

  "lipo-brazos": [
    {
      paragraphs: [
        "Los brazos son una de las zonas que más cuesta cambiar con dieta y ejercicio. La liposucción de brazos puede afinar su contorno, pero no es para todos los casos. Esto es lo que conviene saber antes de decidir.",
      ],
    },
    {
      heading: "¿En qué consiste?",
      paragraphs: [
        "A través de incisiones de pocos milímetros se retira grasa localizada, sobre todo de la parte posterior del brazo. El objetivo es un contorno más definido y proporcionado, no un brazo lo más delgado posible.",
      ],
    },
    {
      heading: "La clave está en la piel",
      paragraphs: [
        "Si tu piel es firme y el volumen es de grasa, la liposucción puede ser suficiente. Si hay flacidez leve o moderada, puede valorarse el apoyo de tecnologías de radiofrecuencia. Si la piel cuelga, probablemente se necesite un levantamiento de brazos, conocido como braquioplastia, que retira piel y deja una cicatriz más larga.",
      ],
    },
    {
      heading: "¿Eres buena candidata o candidato?",
      list: [
        "Tienes un peso estable.",
        "Hay grasa localizada que no cede con ejercicio.",
        "Tu piel conserva buena elasticidad.",
        "Tu estado de salud permite una cirugía.",
      ],
    },
    {
      heading: "¿Cómo es la recuperación?",
      paragraphs: [
        "Es común tener inflamación, moretones y sensibilidad. Se usa una prenda de compresión durante el tiempo que indique el cirujano, y se evita cargar peso o hacer ejercicio de brazos hasta tener autorización.",
        "El cambio se nota conforme baja la inflamación, y el resultado puede tardar varios meses en definirse.",
      ],
    },
    {
      heading: "Riesgos que debes conocer",
      paragraphs: [
        "Irregularidades, asimetría, flacidez residual, acumulación de líquido, infección, cambios de sensibilidad y coágulos. Retirar grasa de más también puede dejar un resultado poco natural.",
      ],
    },
    {
      heading: "¿El resultado es permanente?",
      paragraphs: [
        "Las células de grasa retiradas no vuelven, pero las que quedan pueden crecer si subes de peso. Mantener hábitos estables es lo que más ayuda a conservar el resultado.",
      ],
    },
  ],
};

/** Reading time at ~200 words per minute. */
export function readingMinutes(id: string) {
  const words = (ARTICLE_CONTENT[id] ?? [])
    .flatMap((s) => [s.heading ?? "", ...(s.paragraphs ?? []), ...(s.list ?? [])])
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
