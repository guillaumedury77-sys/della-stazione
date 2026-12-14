import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";
import { buildTheme } from "@/data/theme";

/** Couleurs et cadres choisis dans l'admin (« Apparence »). */
const theme = buildTheme();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, pizzeria à Marseille près de Saint-Charles`,
    template: `%s | ${site.name}, Marseille`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
    title: `${site.name}, Marseille`,
    description: site.description,
  },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: theme.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {theme.css && <style dangerouslySetInnerHTML={{ __html: theme.css }} />}
        {/* Active les apparitions au défilement avant l'affichage ; filet de sécurité si le script ne démarre pas. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('reveal-on');setTimeout(function(){if(!window.__reveal)document.documentElement.classList.remove('reveal-on')},3000)",
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <MobileBar />
        <Reveal />
      </body>
    </html>
  );
}
