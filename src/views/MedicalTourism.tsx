import { CroppedImage } from "@/components/CroppedImage";
import { PhotoHero } from "@/components/PhotoHero";
import { PillLink } from "@/components/ui";
import { IMAGES } from "@/lib/images";
import { whatsappUrl } from "@/lib/site";
import { i18n, type I18n, type Lang } from "@/lib/i18n";

const { turismo } = IMAGES;

const requirements = ({ t }: I18n) => [
  {
    title: t("Valoración médica y aprobación previa", "Medical evaluation and prior approval"),
    text: t("Contar con tu evaluación online completada (cuestionario de salud y fotografías) y la confirmación del Dr. Victor Vazquez de que eres candidata al procedimiento.", "Have your online evaluation completed (health questionnaire and photographs) and confirmation from Dr. Victor Vazquez that you are a candidate for the procedure."),
  },
  {
    title: t("Estudios preoperatorios:", "Preoperative tests:"),
    text: t("Realizar los análisis de laboratorio y estudios médicos solicitados (puedes llevarlos desde tu ciudad de origen con vigencia reciente).", "Complete the requested laboratory tests and medical studies (you can bring recent ones from your home city)."),
  },
  {
    title: t("Documentación de viaje vigente:", "Valid travel documents:"),
    text: t("Si viajas desde el extranjero, contar con pasaporte vigente (y visa o permisos migratorios según tu país de origen). Para vuelos nacionales, identificación oficial vigente.", "If you are traveling from abroad, have a valid passport (and a visa or immigration permits depending on your country of origin). For domestic flights, valid official identification."),
  },
  {
    title: t("Tiempo de estancia adecuado:", "Adequate length of stay:"),
    text: t("Reservar los días necesarios de recuperación postoperatoria en la ciudad (generalmente de 12 a 17 días según la cirugía) antes de volar de regreso.", "Set aside the days needed for postoperative recovery in the city (generally 12 to 17 days depending on the surgery) before flying back."),
  },
  {
    title: t("Preparación previa a la cirugía:", "Preparation before surgery:"),
    text: t("Suspender con anticipación tabaco, vapeadores, alcohol y ciertos medicamentos o suplementos (como aspirina, antiinflamatorios o vitamina E) estrictamente bajo las indicaciones de tu plan preoperatorio.", "Stop tobacco, vaping, alcohol and certain medications or supplements (such as aspirin, anti-inflammatories or vitamin E) in advance, strictly as directed in your preoperative plan."),
  },
];

export function MedicalTourism({ lang }: { lang: Lang }) {
  const text = i18n(lang);
  const { t } = text;
  return (
    <>
      <PhotoHero src="/images/turismo/hero.png" tint="bg-navy/35">
        <h1 className="font-serif text-[clamp(40px,6vw,88px)] leading-none font-bold text-white">
          {t("Turismo médico", "Medical tourism")}
        </h1>
        <p className="mt-1 text-right font-spartan text-[clamp(14px,1.6vw,24px)] font-bold text-white">
          {t("Tu cirugía en México segura", "Your surgery in Mexico, safely")}
        </p>
      </PhotoHero>

      {/* Primer paso */}
      <section className="py-12 lg:py-16">
        <h2 className="section-x text-center font-serif text-[40px] leading-tight text-navy italic lg:text-[52px]">
          {t("Valoración inicial", "Initial evaluation")}
        </h2>
        <div className="mt-6 flex items-stretch justify-center gap-4 lg:gap-6">
          <div aria-hidden className="hidden flex-1 bg-gradient-to-r from-transparent to-[#486ea5] sm:block" />
          <CroppedImage
            asset={turismo.valoracionInicial}
            alt={t("Paciente completando su valoración en línea desde casa", "Patient completing an online evaluation at home")}
            sizes="(min-width: 640px) 45vw, 90vw"
            className="w-[88%] sm:w-[45%]"
          />
          <div aria-hidden className="hidden flex-1 bg-gradient-to-r from-transparent to-[#486ea5] sm:block" />
        </div>
        <div className="section-x">
          <p className="mx-auto mt-6 max-w-[54rem] text-center text-[17px] leading-snug text-navy lg:text-xl">
            {t("Todo comienza desde la comodidad de tu hogar. A través de nuestro formulario médico y envío de fotografías, el Dr. Victor Vazquez evalúa tu caso personalmente, resuelve tus dudas y diseña tu plan quirúrgico a la medida junto con su presupuesto detallado.", "It all begins from the comfort of your home. Through our medical form and the photographs you send, Dr. Victor Vazquez personally evaluates your case, answers your questions and designs your tailored surgical plan together with a detailed quote.")}
          </p>
        </div>
      </section>

      {/* Requisitos */}
      <section className="section-x grid gap-10 pb-16 md:grid-cols-[1fr_24%] lg:grid-cols-[1fr_22%] lg:gap-16 lg:pb-24">
        <div>
          <h2 className="font-serif text-[34px] leading-[1.1] text-navy lg:text-[44px]">
            {t(<>¿Qué se necesita para <em>viajar</em> y <em>realizarte</em> una cirugía plástica en México?</>, <>What do you need to <em>travel</em> and <em>have</em> plastic surgery in Mexico?</>)}
          </h2>
          <p className="mt-5 max-w-[40rem] text-[16px] leading-snug lg:text-lg">
            {t("Planear un procedimiento quirúrgico fuera de tu ciudad de residencia es un proceso seguro y estructurado cuando se cumplen los requerimientos médicos y logísticos indispensables:", "Planning a surgical procedure away from your city of residence is a safe, structured process when the essential medical and logistical requirements are met:")}
          </p>
          <dl className="mt-10 space-y-9 sm:pl-10 lg:pl-14">
            {requirements(text).map((r) => (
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
              t("Hola, soy paciente foráneo y me gustaría hablar con coordinación de pacientes.", "Hello, I am an out-of-town patient and I would like to speak with patient coordination."),
            )}
            className="mt-10 sm:ml-10 lg:ml-14"
          >
            {t("Habla con coordinación de pacientes", "Talk to patient coordination")}
          </PillLink>
        </div>
        <CroppedImage
          asset={turismo.paciente}
          alt={t("Paciente del Dr. Victor Vázquez", "Patient of Dr. Victor Vázquez")}
          sizes="(min-width: 768px) 24vw, 1px"
          className="hidden w-full self-start md:block"
        />
      </section>
    </>
  );
}
