export type LegalBlock =
  | { type: "p" | "subtitle"; text: string }
  | { type: "list"; items: string[] };

export const PRIVACY_UPDATED = "Última actualización: Diciembre de 2026";

/** Text supplied by the client, word for word. */
export const PRIVACY_SECTIONS: { title: string; blocks: LegalBlock[] }[] = [
  {
    "title": "1. Identificación del Titular y Aceptación de los Términos",
    "blocks": [
      {
        "type": "p",
        "text": "El presente sitio web es propiedad y es operado por el equipo del Dr. Víctor Manuel Vázquez Brambila, especialista en Cirugía Plástica, Estética y Reconstructiva, certificado por el Consejo Mexicano de Cirugía Plástica, Estética y Reconstructiva (CMCPER 2479), identificado comercial y públicamente bajo el nombre Dr. Vazquez Plastic."
      },
      {
        "type": "subtitle",
        "text": "Consultorio principal:"
      },
      {
        "type": "p",
        "text": "Hospital Puerta de Hierro Andares, Consultorio 501, Torre Elite, Zapopan, Jalisco, México."
      },
      {
        "type": "p",
        "text": "Las valoraciones presenciales se realizan exclusivamente en las sedes autorizadas e indicadas en nuestros canales oficiales. Al acceder, navegar o enviar información a través de este sitio web, usted (en adelante, el \"Usuario\") acepta quedar sujeto a los presentes Términos y Condiciones de Uso, así como a nuestro Aviso de Privacidad. La navegación en este sitio o el envío de un formulario de contacto no establece una relación médico-paciente."
      }
    ]
  },
  {
    "title": "2. Alcance Informativo, Valoración en Línea y Descargo de Responsabilidad Médica",
    "blocks": [
      {
        "type": "p",
        "text": "Todo el contenido de acceso abierto publicado en este sitio web —incluidos textos, artículos, guías de procedimientos quirúrgicos y no quirúrgicos, materiales educativos y respuestas automatizadas— tiene fines exclusivamente informativos y educativos. Dicho contenido no constituye asesoramiento médico, diagnóstico, pronóstico ni recomendación de tratamiento por sí mismo."
      },
      {
        "type": "subtitle",
        "text": "Valoraciones en línea:"
      },
      {
        "type": "p",
        "text": "A diferencia de la navegación general del sitio, en las consultas de valoración en línea agendadas formalmente a través de nuestros canales autorizados, el Dr. Víctor Manuel Vázquez Brambila sí emite orientación y recomendaciones médicas preliminares y personalizadas para el paciente, siempre y cuando se haya recibido y revisado su historial clínico completo y las fotografías solicitadas. Estas recomendaciones están sujetas a confirmación mediante exploración física presencial previa a cualquier procedimiento quirúrgico o tratamiento, momento en el cual se determinan de forma definitiva la elegibilidad, los riesgos específicos, las contraindicaciones y el plan de recuperación."
      },
      {
        "type": "p",
        "text": "Los formularios web, enlaces de mensajería o canales de redes sociales asociados a Dr. Vazquez Plastic no están habilitados para atender urgencias médicas. En caso de emergencia, acuda de inmediato al servicio de urgencias hospitalarias más cercano o comuníquese con los números locales de emergencia."
      }
    ]
  },
  {
    "title": "3. Galerías de Antes y Después, Testimonios y Variabilidad de Resultados",
    "blocks": [
      {
        "type": "p",
        "text": "Las fotografías de antes y después, videos clínicos, casos de estudio y testimonios publicados en este sitio web y en los canales oficiales de Dr. Vazquez Plastic tienen fines exclusivamente informativos e ilustrativos. El material gráfico corresponde a pacientes reales tratados por el Dr. Víctor Manuel Vázquez Brambila o a referencias autorizadas, y su difusión se realiza bajo los protocolos y autorizaciones correspondientes."
      },
      {
        "type": "p",
        "text": "Cada paciente presenta una anatomía, calidad de tejido, metabolismo, hábitos y proceso de cicatrización distintos; por ello, los resultados varían de persona a persona y no se garantizan desenlaces idénticos, ni la ausencia de riesgos, asimetrías o retoques posteriores. Las imágenes no constituyen una promesa de resultado ni sustituyen la evaluación individualizada durante la consulta."
      },
      {
        "type": "p",
        "text": "Los testimonios y experiencias compartidas reflejan percepciones personales en un momento determinado de su evolución y no deben interpretarse como una garantía de experiencia clínica similar."
      }
    ]
  },
  {
    "title": "4. Agendamiento, Pagos, Reprogramaciones y Cancelaciones",
    "blocks": [
      {
        "type": "p",
        "text": "A través de la herramienta de agendamiento disponible en este sitio web, el Usuario podrá seleccionar y confirmar una fecha y horario únicamente para:"
      },
      {
        "type": "list",
        "items": [
          "Valoraciones presenciales, y",
          "Tratamientos no quirúrgicos disponibles en el catálogo del sitio."
        ]
      },
      {
        "type": "p",
        "text": "La fecha y horario elegidos quedarán bloqueados y confirmados únicamente después de haberse completado y validado el pago correspondiente. El envío de formularios de contacto o mensajes iniciales sin pago no genera apartados automáticos ni bloqueo de agenda."
      },
      {
        "type": "subtitle",
        "text": "Procedimientos quirúrgicos:"
      },
      {
        "type": "p",
        "text": "Las fechas de cirugía y presupuestos de quirófano no se agendan ni se liquidan directamente en el sitio web. Estos se determinan y programan de manera personalizada únicamente después de una valoración médica presencial o en línea, bajo los términos y condiciones que el equipo de Dr. Vazquez Plastic entregue por escrito."
      },
      {
        "type": "subtitle",
        "text": "Reprogramaciones, tolerancia y cancelaciones:"
      },
      {
        "type": "p",
        "text": "Las condiciones específicas de tolerancia de llegada, plazos mínimos para reprogramar sin costo, cancelaciones y, en su caso, reembolsos se mostrarán antes de finalizar el pago y/o se confirmarán por escrito en el correo o mensaje de confirmación de la cita."
      },
      {
        "type": "subtitle",
        "text": "Pacientes foráneos e internacionales:"
      },
      {
        "type": "p",
        "text": "Quienes viajen desde otra ciudad o país para atenderse en Hospital Puerta de Hierro Andares, Consultorio 501, Torre Elite, Zapopan, Jalisco, son responsables de coordinar y cubrir sus propios gastos de traslado, hospedaje, alimentación y acompañamiento, así como de cumplir con los estudios preoperatorios, tiempos de estancia recomendados y requisitos migratorios o sanitarios aplicables."
      }
    ]
  },
  {
    "title": "5. Propiedad Intelectual",
    "blocks": [
      {
        "type": "p",
        "text": "Todos los derechos de propiedad intelectual sobre este sitio web y su contenido —incluidos de manera enunciativa mas no limitativa textos, guías informativas, logotipos, signos distintivos, la denominación Dr. Vazquez Plastic, fotografías clínicas de antes y después, videos, diseños gráficos, interfaces, código fuente y material descargable— son propiedad exclusiva del Dr. Víctor Manuel Vázquez Brambila o se utilizan bajo las licencias y autorizaciones correspondientes."
      },
      {
        "type": "p",
        "text": "Queda estrictamente prohibida la reproducción, copia, descarga, distribución, modificación, publicación, transmisión, uso comercial o extracción automatizada (scraping) de cualquier contenido de este sitio web sin autorización previa y por escrito del titular. El uso no autorizado de este material o de la imagen profesional del Dr. Víctor Manuel Vázquez Brambila podrá dar lugar a las acciones legales que correspondan."
      }
    ]
  },
  {
    "title": "6. Uso Aceptable, Disponibilidad del Sitio y Enlaces a Terceros",
    "blocks": [
      {
        "type": "p",
        "text": "El Usuario se compromete a utilizar este sitio web de forma lícita, respetuosa y de buena fe, absteniéndose de:"
      },
      {
        "type": "list",
        "items": [
          "Proporcionar información falsa, incompleta o de terceros sin autorización en formularios de contacto, cuestionarios de valoración o reservas de citas.",
          "Intentar vulnerar la seguridad del sitio, interferir con su funcionamiento, realizar envíos automatizados masivos (spam) o acceder sin autorización a sistemas, datos o cuentas vinculadas.",
          "Utilizar el nombre o la imagen del Dr. Víctor Manuel Vázquez Brambila o de Dr. Vazquez Plastic para fines engañosos, promociones no autorizadas o suplantación de identidad."
        ]
      },
      {
        "type": "subtitle",
        "text": "Disponibilidad y limitación técnica:"
      },
      {
        "type": "p",
        "text": "El titular procura mantener el sitio operativo y actualizado, pero no garantiza la disponibilidad ininterrumpida o libre de errores técnicos, fallas de red, interrupciones de mantenimiento o caídas de servicios externos."
      },
      {
        "type": "subtitle",
        "text": "Enlaces y herramientas de terceros:"
      },
      {
        "type": "p",
        "text": "Este sitio puede integrar o enlazar plataformas externas (como redes sociales, mapas, pasarelas de pago, sistemas de agendamiento o mensajería). Dichos servicios son operados por terceros ajenos a Dr. Vazquez Plastic, por lo que el titular no asume responsabilidad por sus políticas, disponibilidad, contenidos o prácticas técnicas."
      }
    ]
  },
  {
    "title": "7. Privacidad, Protección de Datos y Uso de Fotografías",
    "blocks": [
      {
        "type": "p",
        "text": "El tratamiento de los datos personales y datos personales sensibles que el Usuario proporcione a través de este sitio web se rige por lo establecido en nuestro Aviso de Privacidad, en cumplimiento con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) y demás normativa aplicable en México."
      },
      {
        "type": "subtitle",
        "text": "Finalidad de los datos de contacto:"
      },
      {
        "type": "p",
        "text": "Los datos personales ingresados en formularios de contacto, solicitudes de cotización o canales vinculados se utilizan exclusivamente para enviar la información requerida por el Usuario y dar seguimiento a su solicitud. Dichos datos no serán utilizados para finalidades distintas ni compartidos con terceros ajenos a la atención solicitada."
      },
      {
        "type": "subtitle",
        "text": "Confidencialidad y uso médico de fotografías:"
      },
      {
        "type": "p",
        "text": "Las fotografías clínicas que el Usuario envíe voluntariamente a través de nuestros formularios o canales oficiales de Dr. Vazquez Plastic serán tratadas como información confidencial y utilizadas únicamente para fines médicos y de valoración clínica por parte del Dr. Víctor Manuel Vázquez Brambila y su equipo clínico autorizado. En caso de que se requiera darles cualquier uso distinto a la valoración médica (por ejemplo, fines educativos, académicos o ilustrativos en redes sociales o sitio web), se notificará previamente al paciente y se solicitará su autorización mediante un consentimiento especial por escrito."
      }
    ]
  },
  {
    "title": "8. Modificaciones, Legislación Aplicable y Jurisdicción",
    "blocks": [
      {
        "type": "subtitle",
        "text": "Actualizaciones de los Términos:"
      },
      {
        "type": "p",
        "text": "El Dr. Víctor Manuel Vázquez Brambila se reserva el derecho de modificar, actualizar o sustituir en cualquier momento los presentes Términos y Condiciones de Uso para reflejar cambios en los servicios ofrecidos, procesos de agendamiento o disposiciones legales aplicables. Las modificaciones entrarán en vigor a partir de su publicación en este sitio web, indicando la fecha de su última actualización en la parte superior del documento. El uso continuo del sitio tras dichos cambios implica la aceptación de los términos actualizados."
      },
      {
        "type": "subtitle",
        "text": "Legislación aplicable y jurisdicción:"
      },
      {
        "type": "p",
        "text": "Los presentes Términos y Condiciones se rigen e interpretan conforme a las leyes vigentes de los Estados Unidos Mexicanos. Para cualquier controversia, interpretación o disputa derivada del acceso, uso de este sitio web o de los servicios contratados a través del mismo, las partes se someten expresamente a la jurisdicción de los tribunales competentes en el Área Metropolitana de Guadalajara (Zapopan/Guadalajara), Jalisco, México, renunciando a cualquier otro fuero que pudiera corresponderles por razón de su domicilio presente o futuro."
      }
    ]
  }
];
