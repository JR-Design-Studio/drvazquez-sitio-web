import Image from "next/image";
import { BookingForm } from "@/components/BookingForm";
import { isTestBooking } from "@/lib/booking-mode";
import { i18n, type Lang } from "@/lib/i18n";

export function Booking({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[78%] md:block">
        <Image
          src="/images/agenda/fondo.jpg"
          alt=""
          fill
          preload
          sizes="78vw"
          className="object-cover object-[50%_25%]"
        />
        <div className="absolute inset-y-0 -left-1 right-0 bg-gradient-to-r from-paper from-2% via-paper/60 to-transparent" />
      </div>
      <div className="section-x relative py-12 lg:py-20">
        <h1 className="mb-10 font-serif text-[40px] leading-none text-navy uppercase lg:mb-16 lg:text-[52px]">
          {t(<>Es momento <br /> de tu <em>glow</em></>, <>It’s time<br />to <em>glow</em></>)}
        </h1>
        <BookingForm lang={lang} testMode={isTestBooking()} />
      </div>
    </section>
  );
}
