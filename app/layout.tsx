import type { Metadata } from "next";
import "./globals.css";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { LanguageProvider, T } from "./i18n";

export const metadata: Metadata = {
  metadataBase: new URL("https://verneda.javilorbada.com"),
  title: "Verneda en familia · Rutas y planes con niños",
  description:
    "Nuestra guía para elegir entre 18 rutas familiares, paseos desde el camping, planes con niños y laberintos para preparar cada excursión.",
  openGraph: {
    title: "Verneda en familia",
    description:
      "18 rutas con niños, paseos desde el camping, planes para descansar de las botas y laberintos para preparar cada excursión.",
    url: "/",
    siteName: "Verneda en familia",
    images: [
      {
        url: "/og-adventure.jpg",
        width: 1731,
        height: 909,
        alt: "Guía familiar desde Camping Verneda para Val d’Aran y Els Encantats",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Verneda en familia",
    description: "18 rutas, 18 laberintos infantiles, paseos sin coche y planes familiares desde Camping Verneda.",
    images: ["/og-adventure.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{const saved=localStorage.getItem("verneda-language");const language=saved==="en"||saved==="es"?saved:"es";document.documentElement.dataset.lang=language;document.documentElement.lang=language}catch(_){document.documentElement.dataset.lang="es";document.documentElement.lang="es"}` }} />
      </head>
      <body>
        <LanguageProvider>
          <a className="skip-link" href="#main-content"><T en="Skip to content" es="Saltar al contenido" /></a>
          <SiteHeader />
          <div id="main-content">{children}</div>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
