import type { Metadata } from "next";
import {
  Bodoni_Moda,
  Cormorant_Garamond,
  Montserrat,
  Pinyon_Script,
} from "next/font/google";
import "./globals.css";
import { WEDDING_CONFIG } from "@/lib/wedding-config";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pinyon",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: `${WEDDING_CONFIG.groomName} & ${WEDDING_CONFIG.brideName} — Wedding`,
  description: `Celebrate the wedding of ${WEDDING_CONFIG.groomName} & ${WEDDING_CONFIG.brideName} on ${WEDDING_CONFIG.date} in ${WEDDING_CONFIG.location}. Apply to attend and receive your personal QR wedding pass.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${cormorant.variable} ${pinyon.variable} ${montserrat.variable} scroll-smooth`}
    >
      <body className="bg-wine-950 text-ivory-100 antialiased selection:bg-gold-400/30 selection:text-gold-100">
        {children}
      </body>
    </html>
  );
}
