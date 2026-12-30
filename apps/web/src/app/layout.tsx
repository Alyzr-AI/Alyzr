import type { Metadata, Viewport } from "next";
import { Abril_Fatface, Anton, Caveat, JetBrains_Mono, Manrope, Outfit } from "next/font/google";
import { BrandSprite } from "@alyzr/ui/brand";
import "./globals.css";

// adjustFontFallback is off so characters outside the font (→, ✓) fall back to the
// same system fonts as the original design, instead of a generated fallback face.
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
  adjustFontFallback: false,
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
  adjustFontFallback: false,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  adjustFontFallback: false,
});

// Only for two years in the timeline of ads, so they load when that section needs them.
const abril = Abril_Fatface({ subsets: ["latin"], weight: "400", variable: "--font-abril", display: "swap", preload: false });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap", preload: false });
// The handwriting on the receipts of the managed service page.
const caveat = Caveat({ subsets: ["latin"], weight: "600", variable: "--font-caveat", display: "swap", preload: false });

/** Base for absolute links in the meta tags, such as og:image. Always the public address, also in previews. */
const siteUrl = "https://alyzr.tech";
const title = "Alyzr: A specialized team of AI agents building your brand";
const description =
  "Alyzr is an AI-native media agency. Launch videos, ads, claymation, mascots and social content. Made by our agents, finished by our team, posted for you.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: ["/brand/icon.png"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbfbf9",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // Turns the smooth scrolling in base.css off while the page changes, so a new page opens at its top.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${outfit.variable} ${jetbrainsMono.variable} ${abril.variable} ${anton.variable} ${caveat.variable}`}
    >
      <body>
        <BrandSprite />
        {children}
      </body>
    </html>
  );
}
