import {
  EB_Garamond,
  League_Spartan,
  Open_Sans,
  Raleway,
} from "next/font/google";
import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import { Footer } from "./Footer";
import { Header } from "./Header";
import "@/app/globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const leagueSpartan = League_Spartan({
  variable: "--font-league-spartan",
  subsets: ["latin"],
});

/** Whole HTML document; each language has its own root layout built with it. */
export function SiteDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${ebGaramond.variable} ${raleway.variable} ${openSans.variable} ${leagueSpartan.variable} antialiased`}
    >
      <body>
        {/* Full-width site; content margins come from the `section-x` utility */}
        <div className="overflow-x-clip">
          <Header lang={lang} />
          <main>{children}</main>
          <Footer lang={lang} />
        </div>
      </body>
    </html>
  );
}
