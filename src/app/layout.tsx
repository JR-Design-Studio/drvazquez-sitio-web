import type { Metadata } from "next";
import {
  EB_Garamond,
  League_Spartan,
  Open_Sans,
  Raleway,
} from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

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

export const metadata: Metadata = {
  title: {
    default: "Dr. Victor Manuel Vázquez Brambila | Cirujano plástico",
    template: "%s | Dr. Victor Vázquez",
  },
  description:
    "Cirugía plástica de contorno corporal en Guadalajara y Tijuana. Cirujano plástico certificado CMCPER #2479.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${ebGaramond.variable} ${raleway.variable} ${openSans.variable} ${leagueSpartan.variable} antialiased`}
    >
      <body>
        {/* Full-width site; content margins come from the `section-x` utility */}
        <div className="overflow-x-clip">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
