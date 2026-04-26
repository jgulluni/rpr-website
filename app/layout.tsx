import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RPR | Emisora fantasma de Buenos Aires",
  description: "La música amontonada del mundo. RPR es una emisora fantasma de Buenos Aires.",
  openGraph: {
    title: "RPR | Emisora fantasma de Buenos Aires",
    description: "La música amontonada del mundo. RPR es una emisora fantasma de Buenos Aires.",
    type: "website",
    locale: "es_AR",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "RPR — Emisora fantasma de Buenos Aires",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RPR | Emisora fantasma de Buenos Aires",
    description: "La música amontonada del mundo.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-bg text-text font-sans antialiased">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
