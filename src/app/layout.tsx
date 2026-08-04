import type { Metadata, Viewport } from "next";
import { Inter, Anton } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Construcción Colectiva Las Lagunas — TECHO Salta",
  description:
    "Guía interactiva para el voluntariado nuevo de la Construcción Colectiva Las Lagunas, Salta. 14, 15 y 16 de agosto de 2026. Preparate para construir a la par de las familias.",
  keywords: [
    "TECHO",
    "Construcción Colectiva",
    "Las Lagunas",
    "Salta",
    "voluntariado",
    "vivienda digna",
    "2026",
  ],
  authors: [{ name: "TECHO Argentina — Sede Salta" }],
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Construcción Colectiva Las Lagunas",
    description: "Tres días. Seis viviendas. Un barrio construyendo en colectivo.",
    type: "website",
    locale: "es_AR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Construcción Colectiva Las Lagunas",
    description: "Guía interactiva para el voluntariado nuevo — TECHO Salta",
  },
};

export const viewport: Viewport = {
  themeColor: "#1B3A8C",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${anton.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
          <SonnerToaster position="top-center" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
