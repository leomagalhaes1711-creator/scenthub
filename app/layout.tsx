import type { Metadata } from "next";
import { Playfair_Display, IBM_Plex_Sans, Fraunces } from "next/font/google";
import Navbar from "@/components/site-layout/navbar";
import Footer from "@/components/site-layout/footer";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-ibm-plex",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PARFYMER | Descubra o seu próximo perfume",
  description:
    "Descubra perfumes, explore as suas notas olfativas e partilhe a sua opinião.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt">
      <body className={`${playfair.variable} ${ibmPlex.variable} ${fraunces.variable} flex min-h-screen flex-col antialiased`}>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}