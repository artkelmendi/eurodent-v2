import type { Metadata, Viewport } from "next";
import { Marcellus, Figtree, Geist_Mono } from "next/font/google";
import { LangProvider } from "@/lib/i18n";
import "./globals.css";

const marcellus = Marcellus({ variable: "--font-marcellus", weight: "400", subsets: ["latin", "latin-ext"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EuroDent Dental Clinic — Pejë",
  description:
    "EuroDent Dental Clinic in Pejë, Kosovo. Dr. Enver Berisha & Dr. Etrit Berisha — oral surgery, implants, smile makeovers, orthodontics, fillings and hygiene.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sq" className={`${marcellus.variable} ${figtree.variable} ${geistMono.variable} antialiased`}>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
