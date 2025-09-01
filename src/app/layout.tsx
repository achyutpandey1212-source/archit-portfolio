import type { Metadata } from "next";
import { Playfair_Display, Nunito_Sans, Amatic_SC, Dancing_Script } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const playfairDisplay = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700', '800', '900']
});

const nunitoSans = Nunito_Sans({ 
  subsets: ["latin"],
  variable: '--font-nunito',
  weight: ['300', '400', '500', '600', '700', '800']
});

const amaticSC = Amatic_SC({ 
  subsets: ["latin"],
  variable: '--font-amatic',
  weight: ['400', '700']
});

const dancingScript = Dancing_Script({ 
  subsets: ["latin"],
  variable: '--font-dancing',
  weight: ['400', '500', '600', '700']
});

export const metadata: Metadata = {
  title: "Archit - Anime Video Editor & Football Champion",
  description: "Bringing anime to life through epic video edits while dominating the football field.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" 
          rel="stylesheet" 
        />
      </head>
      <body className={`${playfairDisplay.variable} ${nunitoSans.variable} ${amaticSC.variable} ${dancingScript.variable} font-nunito`}>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
