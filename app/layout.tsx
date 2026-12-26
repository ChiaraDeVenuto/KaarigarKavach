import type { Metadata } from "next";
import { Inter, Playfair_Display, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});
const notoDeva = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-deva",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KaarigarKavach — ODOP Craft Authenticity for Uttar Pradesh",
    template: "%s · KaarigarKavach",
  },
  description:
    "KaarigarKavach protects the artisans of Uttar Pradesh's One District One Product crafts from counterfeits. AI authenticity scanning, a vernacular artisan agent, tamper-proof QR certificates and a verified marketplace across all 75 districts.",
  keywords: [
    "ODOP",
    "Uttar Pradesh",
    "Banarasi silk",
    "Chikankari",
    "Moradabad brass",
    "GI tag",
    "craft authenticity",
    "counterfeit detection",
    "vernacular AI",
  ],
  authors: [{ name: "Team ChiaraDev" }],
  openGraph: {
    title: "KaarigarKavach — ODOP Craft Authenticity for Uttar Pradesh",
    description:
      "AI authenticity scanning, a vernacular artisan agent, tamper-proof QR certificates and a verified marketplace for the 75 ODOP districts of Uttar Pradesh.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${notoDeva.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
