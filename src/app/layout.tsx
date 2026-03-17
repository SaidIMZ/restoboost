import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://restoboost.fr"),
  title: "RestoBoost — Sites web professionnels pour restaurants | Prêt en 48h",
  description:
    "RestoBoost crée des sites web professionnels pour les restaurants en France. Site optimisé pour Google, réservation en ligne, prêt en 48h. À partir de 299€.",
  keywords: [
    "site web restaurant",
    "création site restaurant",
    "site internet restaurant",
    "RestoBoost",
    "site professionnel restaurant",
    "réservation en ligne restaurant",
  ],
  openGraph: {
    title: "RestoBoost — Sites web professionnels pour restaurants",
    description:
      "Votre site de restaurant prêt en 48h, optimisé pour Google, à partir de 299€.",
    type: "website",
    locale: "fr_FR",
    siteName: "RestoBoost",
    url: "https://restoboost.fr",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "RestoBoost — Sites web professionnels pour restaurants",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RestoBoost — Sites web professionnels pour restaurants",
    description:
      "Votre site de restaurant prêt en 48h, optimisé pour Google, à partir de 299€.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://restoboost.fr",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${sora.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
