import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title:
    "MySubito – Votre solution complète de transport et de voyage au Sénégal",
  description:
    "Réservez vos navettes, VTC, vols et hôtels au Sénégal avec MySubito. Transport fiable, rapide et accessible, 24h/24.",
  icons: {
    icon: [
      { url: "/icon/favicon.ico" },
      {
        url: "/icon/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/icon/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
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
        url: "https://media.licdn.com/dms/image/v2/C560BAQGuhySlZ9WDew/company-logo_200_200/company-logo_200_200/0/1630594026936/subito_senegal_logo?e=1759968000&v=beta&t=-Pd2k4hlkvhpkU3YIkVuNXiwcZUXEllUq_F3cOVjd8g",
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
    images: [
      "https://media.licdn.com/dms/image/v2/C560BAQGuhySlZ9WDew/company-logo_200_200/company-logo_200_200/0/1630594026936/subito_senegal_logo?e=1759968000&v=beta&t=-Pd2k4hlkvhpkU3YIkVuNXiwcZUXEllUq_F3cOVjd8g",
    ],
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
 
};

export const  viewport : Viewport =  {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <AuthProvider>{children}</AuthProvider>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
