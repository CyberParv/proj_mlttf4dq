import type { Metadata } from "next";
import { DM_Serif_Display, Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FooterMultiColumn from "@/components/FooterMultiColumn";

const headingFont = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-heading" });
const bodyFont = Nunito({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Aurevon | Curated Elegance, Delivered Worldwide",
  description:
    "Discover premium curated products for home, fashion, tech, and beauty. Free worldwide shipping on orders over $75. Shop the Aurevon collection today.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable} bg-background text-foreground antialiased`}>
        <Navbar />
        {children}
        <FooterMultiColumn brand="Aurevon" description="Curated Elegance, Delivered Worldwide" columns={[]} />
      </body>
    </html>
  );
}
