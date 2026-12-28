import Link from "next/link";
import type { ReactNode } from "react";
import { VALORACION_HREF } from "@/lib/site";

/** Small slate pill button used across the site ("Descubre…", "Agenda…"). */
export function PillLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-block rounded-[5px] bg-slate px-7 py-2.5 text-[15px] font-bold lg:px-9 lg:py-3 lg:text-[17px] text-cream transition-colors hover:bg-navy ${className}`}
    >
      {children}
    </Link>
  );
}

/** Full-width call to action bar ("Consulta tu plan personalizado"). */
export function WideCta({
  href = VALORACION_HREF,
  children = "Consulta tu plan personalizado",
}: {
  href?: string;
  children?: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="block rounded-[5px] bg-slate px-6 py-4 text-center text-xl font-bold text-white transition-colors hover:bg-navy sm:text-2xl lg:text-[27px]"
    >
      {children}
    </Link>
  );
}

/** Five-dot gallery indicator shown under before/after pairs. */
export function Dots() {
  return (
    <div aria-hidden className="mt-4 flex justify-center gap-1.5">
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={`size-2 ${i === 0 ? "bg-slate" : "bg-slate/35"}`}
        />
      ))}
    </div>
  );
}
