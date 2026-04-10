import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Arhan Isı & Sistemleri | Mekanik Tesisat ve Isı Sistemleri",
  description:
    "Mekanik tesisat, doğalgaz, ısıtma ve endüstriyel sistem çözümleri için profesyonel mühendislik hizmeti.",
  keywords: [
    "mekanik tesisat",
    "ısıtma sistemleri",
    "doğalgaz tesisatı",
    "havalandırma",
    "VRF sistemleri",
    "yangın tesisatı",
    "sıhhi tesisat",
    "endüstriyel mekanik",
  ],
  openGraph: {
    title: "Arhan Isı & Sistemleri | Mekanik Tesisat ve Isı Sistemleri",
    description:
      "Mekanik tesisat, doğalgaz, ısıtma ve endüstriyel sistem çözümleri için profesyonel mühendislik hizmeti.",
    type: "website",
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
    <html lang="tr">
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
        <StructuredData />
        <WhatsAppButton />
      </body>
    </html>
  );
}
