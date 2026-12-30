"use client";

import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js/pure";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { cancelPayment, finishBooking } from "@/app/booking-actions";
import { i18n, type Lang } from "@/lib/i18n";
import type { Outcome } from "@/lib/paid-booking";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

// Stripe draws the card fields, so it needs the site's look written out
const APPEARANCE = {
  theme: "flat" as const,
  variables: {
    colorPrimary: "#304057",
    colorText: "#2f4157",
    colorTextSecondary: "#6a7c89",
    colorBackground: "#eef0f2",
    colorDanger: "#b42318",
    fontFamily: "Raleway, sans-serif",
    fontSizeBase: "16px",
    borderRadius: "0px",
  },
};
const FONTS = [{ cssSrc: "https://fonts.googleapis.com/css2?family=Raleway:wght@400;700&display=swap" }];

type Props = {
  lang: Lang;
  clientSecret: string;
  /** Moment (ms) when the held time is given up */
  until: number;
  service: string;
  when: string;
  total: string;
  email: string;
  /** Back to the form, with a message when the time ran out */
  onBack: (message?: string) => void;
};

export default function PaymentPanel(props: Props) {
  return (
    <Elements
      stripe={stripePromise}
      options={{
        clientSecret: props.clientSecret,
        appearance: APPEARANCE,
        fonts: FONTS,
        locale: props.lang === "en" ? "en" : "es-419",
      }}
    >
      <Payment {...props} />
    </Elements>
  );
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function Payment({ lang, clientSecret, until, service, when, total, email, onBack }: Props) {
  const { t } = i18n(lang);
  const stripe = useStripe();
  const elements = useElements();
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState<"form" | "paying" | "confirming" | Outcome>("form");
  const [error, setError] = useState("");
  const [left, setLeft] = useState(() => until - Date.now());
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    title.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, []);

  const confirm = async () => {
    setStep("confirming");
    // Usually ready at once; it takes longer when Stripe's own notice is working on it
    for (let i = 0; i < 8; i++) {
      const outcome = await finishBooking(clientSecret).catch((): Outcome => "working");
      if (outcome !== "working") return setStep(outcome);
      await wait(3000);
    }
    setStep("working");
  };

  const goBack = async (message?: string) => {
    setStep("paying");
    if (await cancelPayment(clientSecret).catch(() => true)) onBack(message);
    else await confirm();
  };

  useEffect(() => {
    if (step !== "form") return;
    const timer = setInterval(() => {
      const ms = until - Date.now();
      setLeft(ms);
      if (ms > 0) return;
      clearInterval(timer);
      goBack(
        t(
          "Se terminó el tiempo para pagar y liberamos el horario. No se hizo ningún cargo; elige uno para continuar.",
          "Time to pay ran out and we released your time. You were not charged; choose one to continue.",
        ),
      );
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- goBack and t only depend on these
  }, [step, until, clientSecret, lang]);

  const pay = async (e: FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements || step !== "form") return;
    setError("");
    setStep("paying");
    const { error: problem, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: window.location.href },
      redirect: "if_required",
    });
    if (paymentIntent?.status === "succeeded" || problem?.payment_intent?.status === "succeeded") return confirm();
    setError(
      problem?.message ?? t("No se pudo completar el pago. Inténtalo de nuevo.", "The payment could not be completed. Please try again."),
    );
    setStep("form");
  };

  const summary = (
    <dl className="mt-5 space-y-1 border-y border-navy/30 py-4">
      <div className="flex justify-between gap-6">
        <dt>{service}</dt>
        <dd className="text-right">{when}</dd>
      </div>
      <div className="flex justify-between gap-6 font-bold">
        <dt>{t("Total", "Total")}</dt>
        <dd>{total}</dd>
      </div>
    </dl>
  );
  const box = "max-w-[640px] bg-paper p-5 text-[17px] text-ink sm:p-8";
  const heading = "font-serif text-[32px] leading-tight text-navy outline-none";

  if (step === "booked" || step === "unavailable" || step === "working")
    return (
      <div role="status" className={box}>
        <h2 className={heading}>
          {step === "booked"
            ? t(<>Tu cita está <em>confirmada</em></>, <>Your appointment is <em>confirmed</em></>)
            : t(<>Recibimos tu <em>pago</em></>, <>We received your <em>payment</em></>)}
        </h2>
        {summary}
        <p className="mt-5">
          {step === "booked" &&
            t(
              `Enviamos los detalles a ${email}. Desde ese correo puedes cambiar o cancelar tu cita.`,
              `We sent the details to ${email}. You can change or cancel your appointment from that email.`,
            )}
          {step === "unavailable" &&
            t(
              "Tu horario se ocupó mientras pagabas. El consultorio te contactará para darte otro o devolverte tu dinero.",
              "Your time was taken while you were paying. The clinic will contact you to offer another one or refund you.",
            )}
          {step === "working" &&
            t(
              `Todavía estamos confirmando tu cita. Te avisaremos a ${email}; no necesitas pagar de nuevo.`,
              `We are still confirming your appointment. We will write to ${email}; you do not need to pay again.`,
            )}
        </p>
      </div>
    );

  const minutes = Math.max(0, Math.floor(left / 60_000));
  const seconds = Math.max(0, Math.floor((left % 60_000) / 1000));
  return (
    <form onSubmit={pay} className={box}>
      <h2 ref={title} tabIndex={-1} className={heading}>
        {t(<>Paga tu <em>valoración</em></>, <>Pay for your <em>evaluation</em></>)}
      </h2>
      {summary}
      <p className="mt-4 text-[15px] text-slate">
        {t("Apartamos tu horario por ", "Your time is held for ")}
        <span className="font-bold tabular-nums">
          {minutes}:{String(seconds).padStart(2, "0")}
        </span>{" "}
        {t("minutos.", "minutes.")}
      </p>
      <div className="mt-5 min-h-[220px]">
        {!ready && !error && <p>{t("Cargando el pago seguro…", "Loading secure payment…")}</p>}
        <PaymentElement
          options={{ layout: "tabs", wallets: { link: "never" } }}
          onReady={() => setReady(true)}
          onLoadError={() =>
            setError(t("No pudimos cargar el pago. Revisa tu conexión y vuelve a intentarlo.", "We could not load the payment. Check your connection and try again."))
          }
        />
      </div>
      <p role="alert" className="mt-4 font-bold text-error empty:hidden">
        {error}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          disabled={!ready || step !== "form"}
          className="rounded-[5px] bg-navy px-8 py-3 text-[17px] font-bold text-cream transition-colors hover:bg-slate disabled:opacity-60"
        >
          {step === "confirming"
            ? t("Confirmando tu cita…", "Confirming your appointment…")
            : step === "paying"
              ? t("Procesando…", "Processing…")
              : `${t("Pagar", "Pay")} ${total}`}
        </button>
        <button type="button" disabled={step !== "form"} onClick={() => goBack()} className="underline disabled:opacity-60">
          {t("Cambiar datos u horario", "Change details or time")}
        </button>
      </div>
      <p className="mt-5 text-[14px] text-slate">
        {t(
          "Pago seguro con Stripe. Este sitio no ve ni guarda los datos de tu tarjeta.",
          "Secure payment by Stripe. This site never sees or stores your card details.",
        )}
      </p>
    </form>
  );
}
