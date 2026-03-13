import type { Metadata } from "next";
import { Barlow_Condensed, Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-barlow",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BMOC Sports — Elite Youth Athletic Development | Built From NFL & NBA Legacy",
  description:
    "Elite youth athletic development for ages 8-18. Three generations of professional athletics — from the NFL to the NBA. Founded by former NFL Wide Receiver Javin Hunter. Detroit, MI.",
  keywords: [
    "youth athletic training",
    "football training",
    "basketball training",
    "NFL training",
    "Detroit sports",
    "elite athlete development",
    "BMOC Sports",
    "Javin Hunter",
  ],
  openGraph: {
    title: "BMOC Sports — Built From Legacy",
    description:
      "Elite youth athletic development for ages 8-18. Three generations of professional athletics.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${barlow.variable} ${inter.variable} ${spaceMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
