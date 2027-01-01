import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-ui",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Solofollia — dollvovcinte",
    template: "%s — Solofollia",
  },
  description:
    "Solofollia zeigt Designerbekleidung von dollvovcinte. Kollektion für Deutschland und die EU. Preise in Euro, inkl. MwSt.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${outfit.variable} antialiased`}>
        <a className="skip-link" href="#inhalt">
          Zum Inhalt springen
        </a>
        <Header />
        <div id="inhalt">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
