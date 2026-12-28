import type { Metadata } from "next";
import Link from "next/link";
import { CroppedImage } from "@/components/CroppedImage";
import { IMAGES } from "@/lib/images";
import { whatsappUrl } from "@/lib/site";

/*
 * Reached only from the site's call-to-action buttons: it is left out of the
 * menus and of search engines on purpose.
 */
export const metadata: Metadata = {
  title: "Agenda tu valoración",
  robots: { index: false },
};

const CARD =
  "group flex min-h-44 flex-col justify-center px-6 py-6 text-navy transition-[filter] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-navy md:min-h-[19rem] lg:px-10";

export default function ValoracionPage() {
  return (
    <section className="section-x relative overflow-hidden">
      <h1 className="sr-only">Elige tu tipo de valoración</h1>
      <div className="relative grid grid-cols-1 gap-5 py-10 md:min-h-[min(calc(100svh-6rem),46rem)] md:grid-cols-2 md:items-center md:gap-[10%] md:py-0">
        <Link
          href={whatsappUrl("Hola, me gustaría solicitar una valoración online.")}
          className={`${CARD} bg-gradient-to-r from-[#486ea5] to-[#486ea5]/5`}
        >
          <h2 className="font-serif text-[40px] leading-[0.85] lg:text-[60px]">
            Valoración
            <br />
            <em>online</em>
          </h2>
          <p className="mt-4 max-w-[15rem] lg:max-w-[19rem] text-[16px] leading-snug lg:text-xl">
            Obtén tu cotización personalizada dentro de 24-48 hrs
          </p>
        </Link>
        <Link
          href="/agenda"
          className={`${CARD} items-end bg-gradient-to-l from-[#486ea5] to-[#486ea5]/5 text-right`}
        >
          <h2 className="font-serif text-[40px] leading-[0.85] lg:text-[60px]">
            Valoración
            <br />
            <em>presencial</em>
          </h2>
          <p className="mt-4 max-w-[13rem] text-[16px] leading-snug lg:text-xl">
            Agenda una cita con el Dr Victor Vazquez
          </p>
        </Link>
        {/* Decorative: clicks go through to the two options */}
        <div className="pointer-events-none -mb-10 flex justify-center md:absolute md:inset-y-0 md:left-1/2 md:mb-0 md:-translate-x-1/2">
          <CroppedImage
            asset={IMAGES.valoracion.modelo}
            preload
            sizes="(min-width: 768px) 700px, 90vw"
            className="w-full max-w-[26rem] md:h-full md:w-auto md:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
