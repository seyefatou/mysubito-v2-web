import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "MySubito – Votre solution complète de transport et de voyage au Sénégal",
  description:
    "Réservez vos navettes, VTC, vols et hôtels au Sénégal avec MySubito. Transport fiable, rapide et accessible, 24h/24.",
  icons: {
    icon: "/assets/logo/favicon.png",
  },
  authors: [{ name: "Ismaila Thiaka BADJI" }],
  creator: "Ismaila Thiaka BADJI",
  publisher: "Ismaila Thiaka BADJI",
  metadataBase: new URL("https://mysubito.net"),
  alternates: {
    canonical: "https://mysubito.net",
  },
  openGraph: {
    title: "MySubito",
    description:
      "Réservez vos navettes, VTC, vols et hôtels au Sénégal avec MySubito. Transport fiable, rapide et accessible, 24h/24.",
    url: "https://mysubito.net",
    siteName: "MySubito",
    images: [
      {
        url: "https://mysubito.net/assets/logo/favicon.png",
        width: 1200,
        height: 630,
        alt: "MySubito - Votre solution complète de transport et de voyage au Sénégal",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MySubito",
    description:
      "Réservez vos navettes, VTC, vols et hôtels au Sénégal avec MySubito. Transport fiable, rapide et accessible, 24h/24.",
    creator: "@mysubito_net",
    images: ["https://mysubito.net/assets/logo/favicon.png"],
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
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
