import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Raul Elias — Desarrollador Web",
  description:
    "Portafolio personal — desarrollo web, UI/UX y aplicaciones modernas con React / Next.js.",
  openGraph: {
    title: "Raul Elias — Desarrollador Web",
    description:
      "Portafolio personal — desarrollo web, UI/UX y aplicaciones modernas con React / Next.js.",
    url: "https://tudominio.com",
    siteName: "Raul Elias",
    images: [
      {
        url: "/profile.png",
        width: 800,
        height: 600,
        alt: "Foto de Raul Elias",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Raul Elias — Desarrollador Web",
    description:
      "Portafolio personal — desarrollo web, UI/UX y aplicaciones modernas con React / Next.js.",
    images: ["/profile.png"],
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  metadataBase: new URL("https://mi-portafolio-web-nu.vercel.app/"),
  // puedes añadir `icons` si tienes varias resoluciones:
  // icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-black text-gray-900 dark:text-gray-100 flex flex-col min-h-screen`}
      >
        <Navbar />
        <main className="grow pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
