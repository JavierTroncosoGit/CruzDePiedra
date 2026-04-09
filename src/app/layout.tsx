import type { Metadata } from "next";
import { Roboto, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Footer from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";

const roboto = Roboto({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-roboto",
});
// ... remainder of file

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Cruz de Piedra | Maquinaria Pesada Donde Otros No Llegan",
  description: "Solución integral de movimiento de tierras y logística desde O'Higgins hasta Los Lagos. Incluimos operador experto, combustible y traslado.",
  keywords: ["maquinaria pesada", "arriendo maquinaria", "excavaciones", "movimiento de tierras", "Chile", "logística de obras", "Cruz de Piedra"],
  openGraph: {
    title: "Cruz de Piedra | Maquinaria Pesada",
    description: "Servicios de maquinaria pesada con logística incluida desde O'Higgins a Los Lagos.",
    url: "https://cruzdepiedra.cl",
    siteName: "Cruz de Piedra",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Cruz de Piedra - Maquinaria Pesada",
      },
    ],
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cruz de Piedra | Maquinaria Pesada",
    description: "Servicios de maquinaria pesada con logística incluida.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://cruzdepiedra.cl",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Cruz de Piedra",
    "url": "https://cruzdepiedra.cl",
    "logo": "https://cruzdepiedra.cl/favicon.ico",
    "description": "Servicios de maquinaria pesada y movimiento de tierras en Chile.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "O'Higgins a Los Lagos",
      "addressCountry": "CL"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+56977647765",
      "contactType": "sales",
      "areaServed": "CL",
      "availableLanguage": "Spanish"
    }
  };

  return (
    <html lang="es" className={`${roboto.variable} ${inter.variable}`}>
      <body className="antialiased selection:bg-primary/30 bg-stone-100">
        <SmoothScroll>
          <div className="relative min-h-screen">
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
          </div>
        </SmoothScroll>
        <WhatsAppButton />
        <Toaster />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
