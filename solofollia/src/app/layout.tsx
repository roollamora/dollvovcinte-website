import type { Metadata, Viewport } from "next";
import { Alegreya_Sans, Cormorant_Garamond } from "next/font/google";
import { CartAnnouncer, CartProvider } from "@/lib/cart";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArchDefs } from "@/components/Ornament";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Alegreya_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
  variable: "--font-alegreya-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Solofollia – dollvovcinte · Designermode, entworfen und gefertigt im Iran",
    template: "%s · Solofollia",
  },
  description:
    "Solofollia ist der Onlinehandel für dollvovcinte (DVCT): Designermode aus Seide, Wolle und Leinen, entworfen und gefertigt im Iran, mit Versand nach Deutschland und in die EU.",
};

export const viewport: Viewport = {
  themeColor: "#f6f0e4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen">
        <a
          href="#inhalt"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-ivory"
        >
          Zum Inhalt springen
        </a>
        <ArchDefs />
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
