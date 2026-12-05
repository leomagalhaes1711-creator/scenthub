import type { Metadata } from "next";
import { Cormorant_Garamond, Playfair_Display, IBM_Plex_Sans } from "next/font/google";
import Navbar from "@/components/site-layout/navbar";
import Footer from "@/components/site-layout/footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display-alt",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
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
      <body className={`${cormorant.variable} ${ibmPlexSans.variable} flex min-h-screen flex-col font-sans antialiased`}>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}