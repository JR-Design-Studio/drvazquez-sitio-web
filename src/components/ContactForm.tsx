"use client";

import type { FormEvent } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

export const FIELD =
  "mt-1 block w-full rounded-none bg-navy/70 px-3 py-2 text-base text-white outline-none placeholder:text-white/60 focus-visible:ring-2 focus-visible:ring-navy";

/** No backend yet: opens the visitor's mail app with the message filled in. */
export function ContactForm() {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `Contacto web: ${data.get("nombre")}`;
    const body = `${data.get("mensaje")}\n\n${data.get("nombre")}\n${data.get("correo")}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4 text-[15px]">
      <label className="block">
        Nombre
        <input name="nombre" required autoComplete="name" className={FIELD} />
      </label>
      <label className="block">
        Correo
        <input name="correo" type="email" required autoComplete="email" className={FIELD} />
      </label>
      <label className="block">
        Mensaje
        <textarea name="mensaje" required rows={4} className={FIELD} />
      </label>
      <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
        <p className="text-[14px] font-bold">Se abrirá tu correo para enviar el mensaje.</p>
        <button
          type="submit"
          className="rounded-[5px] bg-navy px-10 py-2.5 text-[15px] font-bold text-cream transition-colors hover:bg-slate"
        >
          Mandar
        </button>
      </div>
    </form>
  );
}
