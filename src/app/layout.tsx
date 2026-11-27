import type { Metadata } from "next";
import { Alegreya, Alegreya_SC, Alegreya_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Tiles } from "@/components/ui/tiles";

const alegreya = Alegreya({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-alegreya",
  display: "swap",
});

const alegreyaSC = Alegreya_SC({
  subsets: ["latin"],
  weight: "700",
  style: "normal",
  variable: "--font-alegreya-sc",
  display: "swap",
});

const alegreyaSans = Alegreya_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: "normal",
  variable: "--font-alegreya-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Banjoemas.com | Weblog Sejarah Lokal dan Arsip Banyumas Raya",
  description:
    "Catatan sejarah lokal, foto dokumentasi tempo dulu, dan katalog Rumah Arsip Banjoemas yang dikelola komunitas BHHC sejak 2009.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${alegreya.variable} ${alegreyaSC.variable} ${alegreyaSans.variable}`}
    >
      <body>
        <div className="site-bg-tiles" aria-hidden="true">
          <Tiles tileSize="md" />
        </div>
        <a className="skip-link" href="#main">
          Lewati ke isi utama
        </a>
        <SiteHeader />
        <main id="main" className="site-main">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
