"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/contacto/actions";

export const FIELD =
  "mt-1 block w-full rounded-none bg-navy/70 px-3 py-2 text-base text-white outline-none placeholder:text-white/60 focus-visible:ring-2 focus-visible:ring-navy";

const INITIAL: ContactState = { status: "idle", message: "" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, INITIAL);

  if (state.status === "sent")
    return (
      <p role="status" className="bg-navy/70 px-5 py-6 text-[17px] text-white">
        {state.message}
      </p>
    );

  return (
    <form action={action} className="space-y-4 text-[15px]">
      <label className="block">
        Nombre
        <input name="nombre" required maxLength={100} autoComplete="name" defaultValue={state.values?.nombre} className={FIELD} />
      </label>
      <label className="block">
        Correo
        <input name="correo" type="email" required maxLength={254} autoComplete="email" defaultValue={state.values?.correo} className={FIELD} />
      </label>
      <label className="block">
        Mensaje
        <textarea name="mensaje" required maxLength={5000} rows={4} defaultValue={state.values?.mensaje} className={FIELD} />
      </label>
      {/* Honeypot: people never see it, bots fill it in */}
      <input name="sitio_web" type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
        <p role="alert" className="text-[14px] font-bold">
          {state.message}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="rounded-[5px] bg-navy px-10 py-2.5 text-[15px] font-bold text-cream transition-colors hover:bg-slate disabled:opacity-60"
        >
          {pending ? "Enviando…" : "Mandar"}
        </button>
      </div>
    </form>
  );
}
