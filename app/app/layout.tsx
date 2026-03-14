import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SB Football Academy - Elitní fotbalový trénink pro jednotlivce",
  description: "Individuální rozvoj dovedností, sebevědomí a herní inteligence pro děti a dorost. Profesionální 1:1 fotbalový coaching s licencovanými trenéry.",
  keywords: ["fotbalový trénink", "individuální trénink", "fotbal pro děti", "Praha", "SB Academy"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body
        className={`${inter.variable} ${montserrat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
