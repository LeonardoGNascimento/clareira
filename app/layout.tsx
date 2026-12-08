import type { Metadata } from "next";
import localFont from "next/font/local";
import { Poppins } from "next/font/google";
import "./globals.css";
import { siteUrl } from "./site";

// Fontes no <html>: o :root monta --font-display/--font-body a partir delas.
const chunk = localFont({
  src: "./fonts/Chunk.woff2",
  variable: "--font-chunk",
  weight: "400",
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const TITULO = "Agência de marketing digital em Curitiba | Studio Clareira";
const DESCRICAO =
  "Agência de marketing digital em Curitiba. Marketing digital, design gráfico e design de landing pages para marcas que querem ser encontradas e lembradas.";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl, alternates: { canonical: "/" } } : {}),
  title: TITULO,
  description: DESCRICAO,
  applicationName: "Studio Clareira",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Studio Clareira",
    title: TITULO,
    description: DESCRICAO,
    ...(siteUrl ? { url: "/" } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRICAO,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${chunk.variable} ${poppins.variable}`}>
      <head>
        {/* Textura de fundo da folha do hero (elemento do LCP): fundo CSS só é descoberto depois do CSS. */}
        <link rel="preload" href="/textures/papel.webp" as="image" type="image/webp" fetchPriority="high" />
      </head>
      <body>{children}</body>
    </html>
  );
}
