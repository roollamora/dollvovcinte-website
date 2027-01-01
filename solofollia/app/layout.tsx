import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const grotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Solofollia — dollvovcinte",
    template: "%s — Solofollia",
  },
  description:
    "Solofollia zeigt Kleidung von dollvovcinte. Klare Schnitte, Tageslicht, Versand nach Deutschland und in die EU.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={grotesk.variable}>
      <body className="antialiased">
        <a className="skip-link" href="#inhalt">
          Zum Inhalt
        </a>
        <Header />
        <main id="inhalt">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
