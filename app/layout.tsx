import "./globals.css";
import type { Metadata } from "next";
import { Lato, Playfair_Display } from "next/font/google";
import PageTransition from "./_shared/components/PageTransition";

const sans_serif = Lato({
  subsets: ["latin"],
  weight: ["400", "700"], // or "300", "700", "900", or ["300", "400", "700", "900"]
  variable: "--font-sans_serif",
});

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"], // or "300", "700", "900", or ["300", "400", "700", "900"]
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://institutoeuropean.com"),
  title: "Fórum Internacional em Direito Penal Econômico",
  description:
    "Portal oficial do Fórum Internacional em Direito Penal Econômico promovido pelo European Institute. Dias 09 e 10 de julho em São Paulo.",
  openGraph: {
    title: "Fórum Internacional em Direito Penal Econômico",
    description:
      "Portal oficial do Fórum Internacional em Direito Penal Econômico promovido pelo European Institute.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fórum Internacional em Direito Penal Econômico",
    description:
      "Portal oficial do Fórum Internacional em Direito Penal Econômico promovido pelo European Institute.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${sans_serif.variable} ${serif.variable} antialiased`}>
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
