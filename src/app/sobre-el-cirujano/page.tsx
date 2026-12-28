import type { Metadata } from "next";
import { CroppedImage } from "@/components/CroppedImage";
import { IMAGES } from "@/lib/images";
import { VALORACION_HREF } from "@/lib/site";
import { DoctorIntro } from "@/components/DoctorIntro";
import { PillLink } from "@/components/ui";

const { sobre } = IMAGES;

export const metadata: Metadata = {
  title: "Sobre el cirujano",
};

const CREDENTIALS = [
  {
    asset: sobre.udg,
    imgClass: "w-[124px]",
    text: (
      <>
        Licenciatura como Médico
        <br />
        Cirujano y Partero, cédula
        <br />
        7803553 - año 2012
      </>
    ),
  },
  {
    asset: sobre.udg,
    imgClass: "w-[124px]",
    text: (
      <>
        Especialidad en cirugía plástica
        <br />
        y reconstructiva, cédula
        <br />
        14104978 - año 2024
      </>
    ),
  },
  {
    asset: sobre.totalsafe,
    imgClass: "w-[124px] rounded-full",
    text: (
      <>
        Curso Internacional de
        <br />
        Seguridad en Cirugía Plástica
        <br />
        TOTALSAFET - 2023
      </>
    ),
  },
  {
    asset: sobre.cmcper,
    imgClass: "w-[105px] my-[9.5px]",
    text: (
      <>
        Certificación especialista en cirugía plástica estética y
        reconstructiva por el Consejo Mexicano de Cirugía Plástica, Estética y
        Reconstructiva - 2023
      </>
    ),
  },
];

const VS = [
  {
    title: (
      <>
        Vital <em>seguridad</em>
      </>
    ),
    text: "La salud, integridad y bienestar del paciente son la prioridad absoluta en cada etapa de tu proceso, desde la valoración inicial hasta el seguimiento postoperatorio, cumpliendo con los más altos estándares hospitalarios y quirúrgicos.",
  },
  {
    title: (
      <>
        Visión <em>armónica</em>
      </>
    ),
    text: "Siempre se buscan resultados que realcen la belleza propia logrando un equilibrio proporcional y elegante.",
  },
  {
    title: (
      <>
        Vanguardia <em>tecnológica</em>
      </>
    ),
    text: "Uso de técnicas avanzadas y equipo médico actualizado para lograr los mejores resultados con el menor trauma posible.",
  },
  {
    title: <>Verdad</>,
    text: "Se prioriza la transparencia y ética profesional para establecer expectativas reales sobre lo que se puede lograr quirurgicamente y anteponiendo la integridad de las pacientes sobre cualquier interés comercial.",
  },
];

export default function SobreElCirujanoPage() {
  return (
    <>
      <section className="section-x pt-12 pb-10 lg:pt-16">
        <DoctorIntro as="h1" photo={sobre.doctor} ctaHref={VALORACION_HREF} ctaLabel="Agenda una consulta" />
      </section>

      {/* Credenciales */}
      <section className="section-x py-10">
        <h2 className="font-serif text-[36px] leading-tight lg:text-[38px]">
          Credenciales:
        </h2>
        <ul className="mt-8 grid grid-cols-1 gap-10 text-center text-[15px] leading-snug sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {CREDENTIALS.map((c, i) => (
            <li key={i} className="flex flex-col items-center">
              <CroppedImage
                asset={c.asset}
                sizes="124px"
                className={c.imgClass}
              />
              <p className="mt-4 text-navy">{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ¿Qué es VV Body Design? + Las 4Vs */}
      <section className="relative mt-10 md:mt-20 lg:mt-32">
        <div className="relative bg-mist">
          <div className="section-x py-12 text-white lg:py-16">
            <h2 className="font-serif text-[36px] leading-tight lg:text-[38px]">
              ¿Qué es VV Body Design?
            </h2>
            <p className="mt-3 max-w-[34rem] text-[15px] md:max-w-[min(34rem,62%)] leading-snug lg:text-base">
              VV Body Design es el conjunto de procedimientos, técnicas y
              tecnologías que selecciona el Dr Victor Vazquez para cada una de
              sus pacientes, tomando en cuenta sus antecedentes, anatomía única
              y objetivos. Todo desde una perspectiva de naturalidad, armonía y
              seguridad.
            </p>
            <PillLink href="/procedimientos" className="mt-5">
              Descubre el procedimiento ideal para tí
            </PillLink>
          </div>
        </div>

        <div className="section-x md:pointer-events-none md:absolute md:inset-x-0 md:top-[-12%]">
          <div className="md:pointer-events-auto md:ml-auto md:w-[31%]">
            <CroppedImage
              asset={sobre.vvBodyDesign}
              alt="Paciente VV Body Design"
              sizes="(min-width: 768px) 400px, 90vw"
              className="mx-auto mt-10 w-full max-w-[360px] shadow-card md:mt-0 md:max-w-none"
            />
          </div>
        </div>

        <div className="section-x py-12 lg:py-16">
          <h2 className="font-serif text-[36px] leading-tight lg:text-[38px]">
            Las 4Vs del Dr. Vazquez
          </h2>
          <dl className="mt-6 space-y-6 text-navy sm:pl-10 md:max-w-[62%] lg:pl-14">
            {VS.map((v, i) => (
              <div key={i}>
                <dt className="font-serif text-[26px] leading-tight">
                  {v.title}
                </dt>
                <dd className="mt-1 max-w-[30rem] text-[15px] leading-snug lg:text-base">
                  {v.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Ubicaciones */}
      <section className="relative my-10 lg:my-20">
        <div className="bg-mist">
          <div className="section-x grid items-center gap-8 py-12 md:grid-cols-[1fr_1fr] md:py-4">
            <CroppedImage
              asset={sobre.hospital}
              alt="Hospital Country 2000"
              sizes="(min-width: 768px) 40vw, 90vw"
              className="mx-auto w-full max-w-[460px] rounded-[10px] shadow-card md:-my-20 md:ml-0"
            />
            <div className="text-white">
              <h2 className="font-serif text-[36px] leading-tight lg:text-[38px]">
                Ubicaciones
              </h2>
              <p className="mt-3 text-[16px] leading-snug lg:text-[17px]">
                Los procedimientos quirúrgicos se realizan en el Hospital
                Country 2000, una institución médica de prestigio en
                Guadalajara reconocida por su infraestructura moderna,
                tecnología de vanguardia y estrictos protocolos de seguridad.
                Sus quirófanos de alta especialidad y certificaciones
                internacionales de calidad hospitalaria garantizan un entorno
                seguro y una atención integral en tu cirugía.
              </p>
              <PillLink href="#" className="mt-5">
                Conoce el hospital
              </PillLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
