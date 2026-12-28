import { CroppedImage, type CroppedAsset } from "./CroppedImage";
import { PillLink } from "./ui";

/** "Sobre el cirujano" block, shared by Inicio and Sobre el cirujano. */
export function DoctorIntro({
  ctaLabel,
  ctaHref,
  photo,
  as: Heading = "h2",
}: {
  photo: CroppedAsset;
  ctaLabel: string;
  ctaHref: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,300px)_1fr] lg:gap-14">
      <CroppedImage
        asset={photo}
        alt="Dr. Victor Manuel Vázquez Brambila"
        sizes="300px"
        className="mx-auto w-full max-w-[300px] rounded-[10px] shadow-card"
      />

      <div>
        <p className="text-lg">Sobre el cirujano</p>
        <Heading className="mt-1 font-serif text-[32px] leading-tight sm:text-[40px] lg:text-[45px]">
          Dr. Victor Manuel <em>Vazquez</em> Brambila
        </Heading>
        <p className="text-lg font-bold">CMCPER 2479</p>

        <div className="mt-5 space-y-0 text-[15px] leading-[1.45] lg:text-base">
          <p>
            Para el Dr. Victor Manuel Vazquez Brambila, cada cuerpo tiene una
            escencia única y merece una planeación a su medida. Como cirujano
            plástico certificado <strong>CMCPER #2479</strong>, dedica su
            práctica a perfeccionar el contorno corporal, priorizando siempre
            la armonia estética y la seguridad en cada intervención.
          </p>
          <p>
            Realiza procedimientos en Guadalajara y Tijuana con su consultorio
            principal en{" "}
            <strong>
              Hospital Puerta de Hierro Andares, brindando acompañamiento
              integral y estándares hospitalarios de primer nivel en
            </strong>{" "}
            cada etapa de tu transformación.
          </p>
        </div>

        <PillLink href={ctaHref} className="mt-5">
          {ctaLabel}
        </PillLink>
      </div>
    </div>
  );
}
