"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import {
  dayStatus,
  SERVICE,
  TIME_SLOTS,
  ZONES,
  type DayStatus,
} from "@/lib/agenda";
import { i18n, type Lang } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/site";
import { FIELD } from "./ContactForm";

const WEEKDAYS = { es: "LMMJVSD", en: "MTWTFSS" };
const STATUS: { id: DayStatus; label: string; en: string; color: string }[] = [
  { id: "disponible", label: "Disponible", en: "Available", color: "bg-[#6fdc5c]" },
  { id: "pocos", label: "Pocos lugares", en: "Few spots left", color: "bg-[#ffd84d]" },
  { id: "lleno", label: "No hay cupo", en: "Fully booked", color: "bg-[#ff5757]" },
];
const MAX_MONTHS_AHEAD = 5;

const money = (n: number) => `$${n.toLocaleString("en-US")} mxn`;

// The current day is only known in the browser (null while prerendering).
const noSubscription = () => () => {};
const useToday = () =>
  useSyncExternalStore(
    noSubscription,
    () => new Date().toDateString(),
    () => null,
  );

export function BookingForm({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  const locale = lang === "en" ? "en-US" : "es-MX";
  const service = t(SERVICE.name, SERVICE.en);
  const todayKey = useToday();
  const [monthOffset, setMonthOffset] = useState(0);
  const [day, setDay] = useState<Date | null>(null);
  const [slot, setSlot] = useState("");
  const [error, setError] = useState("");
  const [confirmUrl, setConfirmUrl] = useState("");

  const today = todayKey ? new Date(todayKey) : null;
  const month = today
    ? new Date(today.getFullYear(), today.getMonth() + monthOffset, 1)
    : null;
  const days = month
    ? Array.from(
        { length: new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate() },
        (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1),
      )
    : [];

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!day || !slot) {
      setError(t("Elige un día y un horario para continuar.", "Choose a day and a time to continue."));
      return;
    }
    setError("");
    const data = new FormData(e.currentTarget);
    const date = day.toLocaleDateString(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    setConfirmUrl(
      whatsappUrl(
        t(
          `Hola, soy ${data.get("nombre")} ${data.get("apellido")}. Quiero agendar una ${service.toLowerCase()} (${data.get("zona")}) el ${date} a las ${slot}.`,
          `Hello, I am ${data.get("nombre")} ${data.get("apellido")}. I would like to book an ${service.toLowerCase()} (${data.get("zona")}) on ${date} at ${slot}.`,
        ),
      ),
    );
  };

  return (
    // Any edit invalidates the confirmation link that was already generated.
    <form onSubmit={onSubmit} onChange={() => setConfirmUrl("")} className="text-ink">
      <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
        <div className="space-y-5 text-[17px]">
          <label className="block">
            {t("Elige tu servicio", "Choose your service")}
            <select name="servicio" className={FIELD}>
              <option>{service}</option>
            </select>
          </label>
          <label className="block">
            {t("Zona a tratar", "Area to treat")}
            <select name="zona" required defaultValue="" className={FIELD}>
              <option value="" disabled>
                {t("Selecciona una zona", "Select an area")}
              </option>
              {ZONES.map((z) => (
                <option key={z.name}>{t(z.name, z.en)}</option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend>{t("Horarios disponibles", "Available times")}</legend>
            <div className="mt-1 grid grid-cols-2 gap-2">
              {TIME_SLOTS.map((time) => (
                <button
                  key={time}
                  type="button"
                  aria-pressed={slot === time}
                  onClick={() => {
                    setSlot(time);
                    setConfirmUrl("");
                  }}
                  className={`px-3 py-2 text-base text-white transition-colors ${slot === time ? "bg-navy ring-2 ring-navy ring-offset-2" : "bg-navy/70 hover:bg-navy"}`}
                >
                  {time}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div>
          <div className="min-h-[22rem] bg-navy/85 p-4 text-white sm:p-5">
            <div className="flex items-center justify-between">
              <p className="text-lg font-bold first-letter:uppercase" aria-live="polite">
                {month?.toLocaleDateString(locale, { month: "long", year: "numeric" }) ?? "\u00a0"}
              </p>
              <div className="flex gap-1 text-2xl leading-none">
                <button
                  type="button"
                  aria-label={t("Mes anterior", "Previous month")}
                  disabled={monthOffset === 0}
                  onClick={() => setMonthOffset((m) => m - 1)}
                  className="size-10 disabled:opacity-30"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label={t("Mes siguiente", "Next month")}
                  disabled={monthOffset === MAX_MONTHS_AHEAD}
                  onClick={() => setMonthOffset((m) => m + 1)}
                  className="size-10 disabled:opacity-30"
                >
                  ›
                </button>
              </div>
            </div>
            <div aria-hidden className="mt-2 grid grid-cols-7 border-b border-white/60 pb-2 text-center">
              {[...WEEKDAYS[lang]].map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-7 gap-1">
              {days.map((d, i) => {
                const status = dayStatus(d, today!);
                const selected = day?.getTime() === d.getTime();
                return (
                  <button
                    key={d.getTime()}
                    type="button"
                    disabled={status === "lleno"}
                    aria-pressed={selected}
                    aria-label={d.toLocaleDateString(locale, { day: "numeric", month: "long" })}
                    style={i === 0 ? { gridColumnStart: ((d.getDay() + 6) % 7) + 1 } : undefined}
                    onClick={() => {
                      setDay(d);
                      setConfirmUrl("");
                    }}
                    className={`flex h-10 flex-col items-center justify-center gap-0.5 text-[15px] disabled:opacity-40 ${selected ? "bg-white font-bold text-navy" : "enabled:hover:bg-white/20"}`}
                  >
                    {d.getDate()}
                    <span className={`size-1.5 ${STATUS.find((s) => s.id === status)!.color}`} />
                  </button>
                );
              })}
            </div>
          </div>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 bg-navy/85 px-4 py-2 text-[14px] text-white">
            {STATUS.map((s) => (
              <li key={s.id} className="flex items-center gap-2">
                <span className={`size-3 ${s.color}`} />
                {t(s.label, s.en)}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 grid gap-5 text-[17px] md:max-w-[60%]">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            {t("Nombre(s)", "First name")}
            <input name="nombre" required autoComplete="given-name" className={FIELD} />
          </label>
          <label className="block">
            {t("Apellido(s)", "Last name")}
            <input name="apellido" required autoComplete="family-name" className={FIELD} />
          </label>
        </div>
        <label className="block">
          {t("Fecha de Nacimiento", "Date of birth")}
          <input name="nacimiento" type="date" required autoComplete="bday" className={`${FIELD} min-h-10 [color-scheme:dark]`} />
        </label>
        <label className="block">
          {t("Número de contacto", "Contact number")}
          <input name="telefono" type="tel" required autoComplete="tel" className={FIELD} />
        </label>
        <label className="block">
          {t("Correo electrónico", "Email")}
          <input name="correo" type="email" required autoComplete="email" className={FIELD} />
        </label>
        <label className="flex items-center gap-3 font-bold">
          <input name="terminos" type="checkbox" required className="size-5 accent-navy" />
          {t("Acepto términos y condiciones", "I accept the terms and conditions")}
        </label>
      </div>

      <div className="mt-10 grid items-end gap-8 md:grid-cols-[60%_1fr]">
        <section className="bg-paper/70 text-[17px]">
          <h2 className="font-bold">{t("Detalles de la orden", "Order details")}</h2>
          <dl className="mt-3">
            <div className="flex justify-between gap-4">
              <dt>{service}</dt>
              <dd>{money(SERVICE.price)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{t("Comisión de venta", "Service fee")}</dt>
              <dd>{money(SERVICE.fee)}</dd>
            </div>
            <div className="mt-6 flex justify-between gap-4 border-t border-navy pt-3 font-bold">
              <dt>{t("Total", "Total")}</dt>
              <dd>{money(SERVICE.price + SERVICE.fee)}</dd>
            </div>
          </dl>
        </section>
        <button
          type="submit"
          className="rounded-[5px] bg-navy px-8 py-3 text-[15px] font-bold text-cream transition-colors hover:bg-slate lg:text-[17px]"
        >
          {t("Proceder con el pago", "Proceed to payment")}
        </button>
      </div>

      <div aria-live="polite" className="mt-6">
        {error && <p className="bg-paper p-4 font-bold text-[#b42318]">{error}</p>}
        {confirmUrl && (
          <div className="border border-navy bg-paper p-5">
            <p className="font-bold">{t("Tu cita todavía no está confirmada.", "Your appointment is not confirmed yet.")}</p>
            <p className="mt-1">
              {t("El pago en línea aún no está disponible. Envíanos tu solicitud por WhatsApp para confirmar el horario y recibir los datos de pago.", "Online payment is not available yet. Send us your request on WhatsApp to confirm the time and receive the payment details.")}
            </p>
            <a
              href={confirmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-[5px] bg-slate px-7 py-2.5 font-bold text-cream hover:bg-navy"
            >
              {t("Confirmar por WhatsApp", "Confirm on WhatsApp")}
            </a>
          </div>
        )}
      </div>
    </form>
  );
}
