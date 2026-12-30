import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { CartAnnouncer, CartProvider } from "@/lib/cart";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  style: ["normal"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Solofollia – dollvovcinte · Designermode aus Seide, Wolle und Leinen",
    template: "%s · Solofollia",
  },
  description:
    "Solofollia ist der Onlinehandel für dollvovcinte (DVCT): Designermode aus Seide, Wolle und Leinen in klaren Schnitten, mit Versand nach Deutschland und in die EU.",
};

export const viewport: Viewport = {
  themeColor: "#f3efe8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen">
        <a
          href="#inhalt"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-cream"
        >
          Zum Inhalt springen
        </a>
        <CartProvider>
          <Header />
          <main id="inhalt" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <CartAnnouncer />
        </CartProvider>
      </body>
    </html>
  );
}
