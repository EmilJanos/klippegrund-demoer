import type { Metadata, Viewport } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import "./restaurant.css";
import Effekter from "@/components/restaurant/Effekter";
import Former from "@/components/restaurant/Former";
import Header from "@/components/restaurant/Header";
import Footer from "@/components/restaurant/Footer";
import { firma } from "@/lib/restaurant";

const sans = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--sl-sans",
  adjustFontFallback: "Arial",
});

// Cormorant Garamond: tynd, klassisk serif som på de rigtige fine-dining-sider (v4, 12. dec.)
const serif = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2", style: "normal" },
    { path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2", style: "italic" },
  ],
  weight: "300 700",
  variable: "--sl-serif",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  title: { default: `${firma.navn} | Restaurant i ${firma.by} (demo)`, template: `%s | ${firma.navn} (demo)` },
  description: `Demo: ${firma.navn} er en fiktiv restaurant. Siden er lavet af Klippegrund Digital.`,
  robots: { index: false, follow: false },
  icons: { icon: "/restaurant/ikon.svg" },
  openGraph: { title: `${firma.navn} (demo)`, description: "Mad med varme. Lavet med kærlighed. Gavmilde portioner. 24 pladser i Latinerkvarteret, Aarhus. Fiktiv restaurant (demo).", locale: "da_DK", type: "website" },
};

// Strukturerede data, som Google bruger til restauranter (åbningstider, adresse, prisniveau).
// Siden er skjult for søgemaskiner, men demoen viser, at det er med.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: firma.navn,
  priceRange: "$$$",
  telephone: firma.telefon,
  address: { "@type": "PostalAddress", streetAddress: "Saltgade 7", postalCode: "8000", addressLocality: "Aarhus C", addressCountry: "DK" },
  acceptsReservations: true,
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Wednesday", "Thursday"], opens: "17:30", closes: "23:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday", "Saturday"], opens: "17:30", closes: "24:00" },
  ],
};

export const viewport: Viewport = { themeColor: "#f6f2ea" };

export default function RestaurantLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`sl ${sans.variable} ${serif.variable}`}>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('sl-js')" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#indhold" className="sl-spring">Spring til indhold</a>
      <div className="sl-demobjaelke">
        Demo: {firma.navn} er en fiktiv restaurant. Siden er lavet af <a href="https://klippegrund.dk" rel="noopener">Klippegrund Digital</a>.
      </div>
      <Header />
      {children}
      <Footer />
      <Link href="/restaurant/bord" className="sl-knap sl-bundknap">Book bord</Link>
      <Former />
      <Effekter />
    </div>
  );
}
