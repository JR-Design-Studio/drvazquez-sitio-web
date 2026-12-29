"use client";

import { useEffect, useState, useSyncExternalStore, useTransition, type FormEvent } from "react";
import dynamic from "next/dynamic";
import { startPayment } from "@/app/booking-actions";
import {
  addMonths,
  clinicToday,
  dayStatus,
  MAX_MONTHS_AHEAD,
  monthDays,
  SERVICE,
  TIME_ZONE,
  ZONES,
  type DayStatus,
  type Slots,
} from "@/lib/agenda";
import { CALLING_CODES, DEFAULT_COUNTRY, FREQUENT_COUNTRIES } from "@/lib/calling-codes";
import { i18n, type Lang } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/site";
import { BOOKING_FIELDS, bookingErrors, type BookingErrors, type BookingField } from "@/lib/validation";
import { FIELD } from "./ContactForm";

const WEEKDAYS = { es: "LMMJVSD", en: "MTWTFSS" };
const STATUS: { id: DayStatus; label: string; en: string; color: string }[] = [
  { id: "disponible", label: "Disponible", en: "Available", color: "bg-[#6fdc5c]" },
  { id: "pocos", label: "Pocos lugares", en: "Few spots left", color: "bg-[#ffd84d]" },
  { id: "lleno", label: "No hay cupo", en: "Fully booked", color: "bg-[#ff5757]" },
];

const money = (n: number) => `$${n.toLocaleString("en-US")} mxn`;

// The frequent countries go first, and the rest in the order of each language
const sortedCountries = (lang: Lang) => [
  ...FREQUENT_COUNTRIES.flatMap((id) => CALLING_CODES.filter(([country]) => country === id)),
  ...CALLING_CODES.filter(([country]) => !FREQUENT_COUNTRIES.includes(country)).sort((a, b) =>
    lang === "en" ? (a[3] < b[3] ? -1 : 1) : 0,
  ),
];
const COUNTRIES = { es: sortedCountries("es"), en: sortedCountries("en") };

/** Flag emoji of a country ("MX"). Windows shows the two letters instead. */
const flag = (country: string) =>
  String.fromCodePoint(...[...country].map((letter) => 0x1f1e6 + letter.charCodeAt(0) - 65));

// The current day is only known in the browser (null while prerendering).
const noSubscription = () => () => {};
// Days are plain YYYY-MM-DD; formatting them in UTC keeps the same day everywhere.
const formatDay = (day: string, locale: string, options: Intl.DateTimeFormatOptions) =>
  new Date(day).toLocaleDateString(locale, { ...options, timeZone: "UTC" });
const useToday = () =>
  useSyncExternalStore(
    noSubscription,
    clinicToday,
    () => null,
  );

/** Same arrow for every menu, instead of each browser's own. */
const Arrow = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 10 6" className={`w-2.5 fill-none stroke-current stroke-2 ${className}`}>
    <path d="m1 1 4 4 4-4" />
  </svg>
);
const MENU_ARROW = "pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-white";

// Stripe is only downloaded by those who get to pay
const PaymentPanel = dynamic(() => import("./PaymentPanel"), { ssr: false });

type PendingPayment = { clientSecret: string; until: number; when: string; email: string };

/** Without `payments` the request is sent by WhatsApp. */
export function BookingForm({ lang, payments }: { lang: Lang; payments: boolean }) {
  const { t } = i18n(lang);
  const locale = lang === "en" ? "en-US" : "es-MX";
  const service = t(SERVICE.name, SERVICE.en);
  const today = useToday();
  const [monthOffset, setMonthOffset] = useState(0);
  const [slotsByMonth, setSlotsByMonth] = useState<Record<string, Slots | "error">>({});
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState("");
  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [confirmUrl, setConfirmUrl] = useState("");
  const [payment, setPayment] = useState<PendingPayment | null>(null);
  const [notice, setNotice] = useState("");
  const [pending, startTransition] = useTransition();

  const month = today && addMonths(today, monthOffset);
  const loaded = month ? slotsByMonth[month] : undefined;
  const slots = loaded === "error" ? undefined : loaded;
  const dayMonth = slotsByMonth[day.slice(0, 7)];
  const times = day && dayMonth && dayMonth !== "error" ? (dayMonth[day] ?? []) : [];
  const formatTime = (iso: string) =>
    new Date(iso).toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit", timeZone: TIME_ZONE });

  useEffect(() => {
    if (!month || loaded) return;
    let current = true;
    const save = (value: Slots | "error") => {
      if (current) setSlotsByMonth((all) => ({ ...all, [month]: value }));
    };
    fetch(`/api/horarios?mes=${month}&idioma=${lang}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`${res.status}`))))
      .then(save, () => save("error"));
    return () => {
      current = false;
    };
  }, [month, loaded, lang]);

  const showErrors = (form: HTMLFormElement, found: BookingErrors) => {
    setErrors(found);
    const first = BOOKING_FIELDS.find((name) => found[name]);
    const field = first && form.querySelector<HTMLElement>(`[data-field="${first}"], [name="${first}"]`);
    field?.focus({ preventScroll: true });
    field?.scrollIntoView({ block: "center", behavior: "smooth" });
  };
  const clearError = (name: string) =>
    setErrors((all) => (all[name as BookingField] ? { ...all, [name]: undefined } : all));

  /** Attributes that mark a field in red and tie it to its message. */
  const field = (name: BookingField, className = "") => ({
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `error-${name}` : undefined,
    className: `${FIELD} ${className} ${errors[name] ? "ring-2 ring-error focus-visible:ring-error" : ""}`,
  });
  const errorText = (name: BookingField) =>
    errors[name] && (
      <span id={`error-${name}`} className="mt-1 block bg-paper/80 text-[15px] font-bold text-error">
        {errors[name]}
      </span>
    );

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const found = bookingErrors(data, slot, lang);
    showErrors(form, found);
    if (Object.keys(found).length > 0) return;
    if (payments) {
      setNotice("");
      startTransition(async () => {
        const started = await startPayment(lang, slot, data).catch(() => null);
        if (started?.ok) {
          setPayment({
            clientSecret: started.clientSecret,
            until: started.until,
            when: `${formatDay(day, locale, { weekday: "long", day: "numeric", month: "long" })}, ${formatTime(slot)}`,
            email: String(data.get("correo")),
          });
          return;
        }
        if (started?.errors) showErrors(form, started.errors);
        else
          setNotice(
            started?.message ??
              t("No pudimos conectar. No se hizo ningún cargo; inténtalo de nuevo.", "We could not connect. You were not charged; please try again."),
          );
        if (started?.errors?.horario) {
          // Somebody else took it: read the free times again
          setSlot("");
          setSlotsByMonth({});
        }
      });
      return;
    }
    const zone = ZONES.find((z) => z.name === data.get("zona"));
    const area = zone && t(zone.name, zone.en);
    const date = formatDay(day, locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    setConfirmUrl(
      whatsappUrl(
        t(
          `Hola, soy ${data.get("nombre")} ${data.get("apellido")}. Quiero agendar una ${service.toLowerCase()} (${area}) el ${date} a las ${formatTime(slot)} (hora de Guadalajara).`,
          `Hello, I am ${data.get("nombre")} ${data.get("apellido")}. I would like to book an ${service.toLowerCase()} (${area}) on ${date} at ${formatTime(slot)} (Guadalajara time).`,
        ),
      ),
    );
  };

  return (
    // Any edit invalidates the confirmation link that was already generated.
    <>
    {payment && (
      <PaymentPanel
        lang={lang}
        clientSecret={payment.clientSecret}
        until={payment.until}
        service={service}
        when={payment.when}
        total={money(SERVICE.price + SERVICE.fee)}
        email={payment.email}
        onBack={(message) => {
          setPayment(null);
          setNotice(message ?? "");
          setSlotsByMonth({});
          if (message) setSlot("");
        }}
      />
    )}
    {/* Hidden while paying, so going back keeps what was written */}
    <form
      hidden={payment !== null}
      noValidate
      onSubmit={onSubmit}
      onChange={(e) => {
        setConfirmUrl("");
        if (e.target instanceof HTMLElement) clearError(e.target.getAttribute("name") ?? "");
      }}
      className="text-ink"
    >
      {/* On phones the calendar goes before the times, which depend on the chosen day */}
      <div className="grid gap-x-8 gap-y-5 md:grid-cols-2 md:grid-rows-[auto_1fr] lg:gap-x-10">
        <div className="space-y-5 text-[17px]">
          <label className="block">
            {t("Elige tu servicio", "Choose your service")}
            <span className="relative mt-1 block">
              <select name="servicio" className={`${FIELD} mt-0! appearance-none pr-9`}>
                <option>{service}</option>
              </select>
              <Arrow className={MENU_ARROW} />
            </span>
          </label>
          <label className="block">
            {t("Zona a tratar", "Area to treat")}
            <span className="relative mt-1 block">
              <select {...field("zona", "mt-0! appearance-none pr-9")} required defaultValue="">
                <option value="" disabled>
                  {t("Selecciona una zona", "Select an area")}
                </option>
                {ZONES.map((z) => (
                  <option key={z.name} value={z.name}>{t(z.name, z.en)}</option>
                ))}
              </select>
              <Arrow className={MENU_ARROW} />
            </span>
            {errorText("zona")}
          </label>
        </div>

        <div className="md:col-start-2 md:row-span-2 md:row-start-1">
          <div className={`min-h-[22rem] bg-navy/85 p-4 text-white sm:p-5 ${errors.horario ? "ring-2 ring-error" : ""}`}>
            <div className="flex items-center justify-between">
              <p className="text-lg font-bold first-letter:uppercase" aria-live="polite">
                {month ? formatDay(`${month}-01`, locale, { month: "long", year: "numeric" }) : "\u00a0"}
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
              {(month ? monthDays(month) : []).map((d, i) => {
                const status = slots && dayStatus(slots[d]?.length ?? 0);
                const selected = day === d;
                return (
                  <button
                    key={d}
                    type="button"
                    disabled={!status || status === "lleno"}
                    aria-pressed={selected}
                    aria-label={formatDay(d, locale, { day: "numeric", month: "long" })}
                    style={i === 0 ? { gridColumnStart: ((new Date(d).getUTCDay() + 6) % 7) + 1 } : undefined}
                    onClick={() => {
                      setDay(d);
                      setSlot("");
                      setConfirmUrl("");
                    }}
                    className={`flex h-10 flex-col items-center justify-center gap-0.5 text-[15px] disabled:opacity-40 ${selected ? "bg-white font-bold text-navy" : "enabled:hover:bg-white/20"}`}
                  >
                    {i + 1}
                    <span className={`size-1.5 ${STATUS.find((s) => s.id === status)?.color ?? ""}`} />
                  </button>
                );
              })}
            </div>
            <div aria-live="polite" className="mt-3 text-[15px]">
              {month && !loaded && t("Cargando horarios…", "Loading times…")}
              {month && loaded === "error" && (
                <>
                  {t("No pudimos cargar los horarios.", "We could not load the times.")}{" "}
                  <button
                    type="button"
                    className="font-bold underline"
                    onClick={() =>
                      setSlotsByMonth((all) => {
                        const rest = { ...all };
                        delete rest[month];
                        return rest;
                      })
                    }
                  >
                    {t("Intentar de nuevo", "Try again")}
                  </button>
                </>
              )}
              {slots && Object.keys(slots).length === 0 &&
                t("No hay horarios este mes. Prueba con el siguiente.", "There are no times this month. Try the next one.")}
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

        <fieldset
          data-field="horario"
          tabIndex={-1}
          aria-describedby={errors.horario ? "error-horario" : undefined}
          className="text-[17px] outline-none"
        >
          <legend>{t("Horarios disponibles", "Available times")}</legend>
          <div aria-live="polite">
            {times.length === 0 && (
              <p className="mt-1 text-base text-slate">
                {t("Elige un día en el calendario para ver sus horarios.", "Choose a day on the calendar to see its times.")}
              </p>
            )}
            {day && times.length > 0 && (
              <p className="mt-1 text-base text-slate">
                <span className="inline-block first-letter:uppercase">
                  {formatDay(day, locale, { weekday: "long", day: "numeric", month: "long" })}
                </span>{" "}
                {t("(hora de Guadalajara)", "(Guadalajara time)")}
              </p>
            )}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {times.map((time) => (
              <button
                key={time}
                type="button"
                aria-pressed={slot === time}
                onClick={() => {
                  setSlot(time);
                  clearError("horario");
                  setConfirmUrl("");
                }}
                className={`px-3 py-2 text-base text-white transition-colors ${slot === time ? "bg-navy ring-2 ring-navy ring-offset-2" : "bg-navy/70 hover:bg-navy"}`}
              >
                {formatTime(time)}
              </button>
            ))}
          </div>
          {errorText("horario")}
        </fieldset>
      </div>

      <div className="mt-12 grid gap-5 text-[17px] md:max-w-[calc(50%-1rem)] lg:max-w-[calc(50%-1.25rem)]">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            {t("Nombre(s)", "First name")}
            <input {...field("nombre")} required autoComplete="given-name" />
            {errorText("nombre")}
          </label>
          <label className="block">
            {t("Apellido(s)", "Last name")}
            <input {...field("apellido")} required autoComplete="family-name" />
            {errorText("apellido")}
          </label>
        </div>
        <label className="block">
          {t("Fecha de Nacimiento", "Date of birth")}
          <input {...field("nacimiento", "min-h-10 [color-scheme:dark]")} type="date" required autoComplete="bday" />
          {errorText("nacimiento")}
        </label>
        <div>
          <label htmlFor="telefono">{t("Número de contacto", "Contact number")}</label>
          <div className="grid grid-cols-[7rem_1fr] gap-2">
            {/* The list names each country; once closed, only its flag and code are shown */}
            <div className="relative">
              <select
                name="lada"
                value={country}
                autoComplete="off"
                aria-label={t("Lada del país", "Country code")}
                onChange={(e) => {
                  setCountry(e.target.value);
                  clearError("telefono");
                }}
                className={`${FIELD} peer absolute inset-0 h-full cursor-pointer opacity-0`}
              >
                {COUNTRIES[lang].map(([id, code, es, en]) => (
                  <option key={id} value={id}>
                    {`${flag(id)} ${t(es, en)} (+${code})`}
                  </option>
                ))}
              </select>
              <span
                aria-hidden
                className={`${FIELD} pointer-events-none flex items-center justify-between whitespace-nowrap peer-focus-visible:ring-2 peer-focus-visible:ring-navy`}
              >
                {`${flag(country)} +${CALLING_CODES.find(([id]) => id === country)?.[1]}`}
                <Arrow />
              </span>
            </div>
            <input {...field("telefono")} id="telefono" type="tel" required autoComplete="tel-national" />
          </div>
          {errorText("telefono")}
        </div>
        <label className="block">
          {t("Correo electrónico", "Email")}
          <input {...field("correo")} type="email" required autoComplete="email" />
          {errorText("correo")}
        </label>
        <div>
          <label className="flex items-center gap-3 font-bold">
            <input
              name="terminos"
              type="checkbox"
              required
              aria-invalid={Boolean(errors.terminos)}
              aria-describedby={errors.terminos ? "error-terminos" : undefined}
              className={`size-5 accent-navy ${errors.terminos ? "outline-2 outline-error" : ""}`}
            />
            {t("Acepto términos y condiciones", "I accept the terms and conditions")}
          </label>
          {errorText("terminos")}
        </div>
      </div>

      <div className="mt-10 grid items-end gap-8 md:grid-cols-2 lg:gap-x-10">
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
          disabled={pending}
          className="rounded-[5px] bg-navy px-8 py-3 text-[15px] font-bold text-cream transition-colors hover:bg-slate disabled:opacity-60 lg:text-[17px]"
        >
          {pending ? t("Un momento…", "One moment…") : t("Proceder con el pago", "Proceed to payment")}
        </button>
      </div>

      <div aria-live="polite" className="mt-6">
        {notice && <p className="border border-error bg-paper p-5 font-bold text-error">{notice}</p>}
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
    </>
  );
}
