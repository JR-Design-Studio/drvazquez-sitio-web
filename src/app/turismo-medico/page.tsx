import type { Metadata } from "next";
import { CroppedImage } from "@/components/CroppedImage";
import { PhotoHero } from "@/components/PhotoHero";
import { PillLink } from "@/components/ui";
import { IMAGES } from "@/lib/images";
import { whatsappUrl } from "@/lib/site";

const { turismo } = IMAGES;

export const metadata: Metadata = {
  title: "Turismo médico",
  description:
    "Tu cirugía en México segura: qué necesitas para viajar y realizarte una cirugía plástica con el Dr. Victor Vázquez.",
};

const REQUIREMENTS = [
  {
    title: "Valoración médica y aprobación previa",
    text: "Contar con tu evaluación online completada (cuestionario de salud y fotografías) y la confirmación del Dr. Victor Vazquez de que eres candidata al procedimiento.",
  },
  {
    title: "Estudios preoperatorios:",
    text: "Realizar los análisis de laboratorio y estudios médicos solicitados (puedes llevarlos desde tu ciudad de origen con vigencia reciente).",
  },
  {
    title: "Documentación de viaje vigente:",
    text: "Si viajas desde el extranjero, contar con pasaporte vigente (y visa o permisos migratorios según tu país de origen). Para vuelos nacionales, identificación oficial vigente.",
  },
  {
    title: "Tiempo de estancia adecuado:",
    text: "Reservar los días necesarios de recuperación postoperatoria en la ciudad (generalmente de 12 a 17 días según la cirugía) antes de volar de regreso.",
  },
  {
    title: "Preparación previa a la cirugía:",
    text: "Suspender con anticipación tabaco, vapeadores, alcohol y ciertos medicamentos o suplementos (como aspirina, antiinflamatorios o vitamina E) estrictamente bajo las indicaciones de tu plan preoperatorio.",
  },
];

export default function TurismoMedicoPage() {
  return (
    <>
      <PhotoHero src="/images/turismo/hero.png" tint="bg-navy/35">
        <h1 className="font-serif text-[clamp(40px,6vw,88px)] leading-none font-bold text-white">
          Turismo médico
        </h1>
        <p className="mt-1 text-right font-spartan text-[clamp(14px,1.6vw,24px)] font-bold text-white">
          Tu cirugía en México segura
        </p>
      </PhotoHero>

      {/* Primer paso */}
      <section className="py-12 lg:py-16">
        <h2 className="section-x text-center font-serif text-[40px] leading-tight text-navy italic lg:text-[52px]">
          Valoración inicial
        </h2>
        <div className="mt-6 flex items-stretch justify-center gap-4 lg:gap-6">
          <div aria-hidden className="hidden flex-1 bg-gradient-to-r from-transparent to-[#486ea5] sm:block" />
          <CroppedImage
            asset={turismo.valoracionInicial}
            alt="Paciente completando su valoración en línea desde casa"
            sizes="(min-width: 640px) 45vw, 90vw"
            className="w-[88%] sm:w-[45%]"
          />
          <div aria-hidden className="hidden flex-1 bg-gradient-to-r from-transparent to-[#486ea5] sm:block" />
        </div>
        <div className="section-x">
          <p className="mx-auto mt-6 max-w-[54rem] text-center text-[17px] leading-snug text-navy lg:text-xl">
            Todo comienza desde la comodidad de tu hogar. A través de nuestro
            formulario médico y envío de fotografías, el Dr. Victor Vazquez
            evalúa tu caso personalmente, resuelve tus dudas y diseña tu plan
            quirúrgico a la medida junto con su presupuesto detallado.
          </p>
        </div>
      </section>

      {/* Requisitos */}
      <section className="section-x grid gap-10 pb-16 md:grid-cols-[1fr_24%] lg:grid-cols-[1fr_22%] lg:gap-16 lg:pb-24">
        <div>
          <h2 className="font-serif text-[34px] leading-[1.1] text-navy lg:text-[44px]">
            ¿Qué se necesita para <em>viajar</em> y <em>realizarte</em> una
            cirugía plástica en México?
          </h2>
          <p className="mt-5 max-w-[40rem] text-[16px] leading-snug lg:text-lg">
            Planear un procedimiento quirúrgico fuera de tu ciudad de residencia
            es un proceso seguro y estructurado cuando se cumplen los
            requerimientos médicos y logísticos indispensables:
          </p>
          <dl className="mt-10 space-y-9 sm:pl-10 lg:pl-14">
            {REQUIREMENTS.map((r) => (
              <div key={r.title}>
                <dt className="font-serif text-[28px] leading-tight text-navy italic lg:text-[36px]">
                  {r.title}
                </dt>
                <dd className="mt-1 max-w-[36rem] text-[15px] leading-snug lg:text-[17px]">
                  {r.text}
                </dd>
              </div>
            ))}
          </dl>
          <PillLink
            href={whatsappUrl(
              "Hola, soy paciente foráneo y me gustaría hablar con coordinación de pacientes.",
            )}
            className="mt-10 sm:ml-10 lg:ml-14"
          >
            Habla con coordinación de pacientes
          </PillLink>
        </div>
        <CroppedImage
          asset={turismo.paciente}
          alt="Paciente del Dr. Victor Vázquez"
          sizes="(min-width: 768px) 24vw, 1px"
          className="hidden w-full self-start md:block"
        />
      </section>
    </>
  );
}
