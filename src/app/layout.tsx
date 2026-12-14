import type { Metadata } from "next";
import localFont from "next/font/local";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

const outfit = localFont({
  src: "../../public/fonts/outfit-latin.woff2",
  weight: "600 800",
  variable: "--font-outfit",
  display: "swap",
});

const plusJakarta = localFont({
  src: "../../public/fonts/plus-jakarta-latin.woff2",
  weight: "400 700",
  variable: "--font-plus-jakarta",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_CONFIG.companyName} | Metales No Ferrosos para Exportación`,
    template: `%s | ${SITE_CONFIG.companyName}`,
  },
  description:
    "Empresa venezolana desde 1995 dedicada a la compra, almacenamiento seguro, clasificación y exportación bajo contrato de metales no ferrosos: cobre, aluminio, bronce, latón, plomo, zinc y acero inoxidable.",
  keywords: [
    "Scrap Hunter Falcón",
    "metales no ferrosos",
    "exportación de chatarra",
    "cobre",
    "aluminio",
    "bronce",
    "latón",
    "Coro Falcón Venezuela",
    "reciclaje industrial",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_VE",
    url: siteUrl,
    siteName: SITE_CONFIG.companyName,
    title: `${SITE_CONFIG.companyName} | Exportación de Metales No Ferrosos desde 1995`,
    description:
      "Compra confiable, almacenamiento ordenado y preparación técnica de cobre, aluminio, bronce, latón y acero inoxidable para exportación internacional bajo contrato.",
    images: [
      {
        url: "/images/hero-puerto-nocturno.webp",
        width: 1400,
        height: 1750,
        alt: "Operación marítima internacional de Scrap Hunter C.A.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.companyName} | Metales No Ferrosos`,
    description:
      "Más de 30 años en compra, almacenamiento y exportación de metales no ferrosos bajo contrato.",
    images: ["/images/hero-puerto-nocturno.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${outfit.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
