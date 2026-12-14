import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { doctor } from "@/data";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import Header from "@/components/Header";
import HeaderHeightVar from "@/components/HeaderHeightVar";
import Footer from "@/components/Footer";
import StickyBottomNav from "@/components/StickyBottomNav";
import FloatingButtons from "@/components/FloatingButtons";
import "./globals.css";

const fraunces = localFont({
  src: [
    {
      path: "./fonts/fraunces-latin-normal.woff2",
      weight: "400 600",
      style: "normal",
    },
    {
      path: "./fonts/fraunces-latin-italic.woff2",
      weight: "400 600",
      style: "italic",
    },
  ],
  variable: "--font-fraunces",
  display: "swap",
});
const manrope = localFont({
  src: "./fonts/manrope-latin-normal.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: `${doctor.title} ${doctor.name} — ${doctor.specialty} en ${doctor.city}`,
    template: `%s | ${doctor.title} ${doctor.name}`,
  },
  description: `${doctor.title} ${doctor.name}, ${doctor.specialistTitle} en ${doctor.city}, ${doctor.state}. Control prenatal, ginecología general y salud de la mujer en todas sus etapas.`,
  openGraph: {
    title: `${doctor.title} ${doctor.name} — ${doctor.specialty}`,
    description: doctor.bio,
    locale: "es_MX",
    type: "website",
    images: [{ url: doctor.photo, width: 1207, height: 1600, alt: `${doctor.title} ${doctor.name}, ${doctor.specialistTitle}` }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3a0018",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className={`${manrope.className} pb-16 md:pb-0`}>
        <GoogleAnalytics />
        <HeaderHeightVar />
        <Header />
        {children}
        <Footer />
        <FloatingButtons />
        <StickyBottomNav />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
