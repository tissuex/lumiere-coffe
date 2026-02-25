import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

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
  title: {
    default: "lumiere.coffee — Premium Coffee Experience",
    template: "%s | lumiere.coffee",
  },
  description:
    "lumiere.coffee — Where every cup tells a story. Experience the finest specialty coffee in a warm, inviting atmosphere crafted for the modern coffee lover.",
  keywords: ["coffee", "specialty coffee", "cafe", "lumiere", "espresso", "latte"],
  authors: [{ name: "lumiere.coffee" }],
  creator: "lumiere.coffee",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lumiere.coffee",
    siteName: "lumiere.coffee",
    title: "lumiere.coffee — Premium Coffee Experience",
    description:
      "Where every cup tells a story. Experience specialty coffee in a warm, inviting atmosphere.",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "lumiere.coffee",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "lumiere.coffee",
    description: "Where every cup tells a story.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-cream text-charcoal font-inter antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
