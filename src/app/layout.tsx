import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shreya Khabiya (Anchor Shreyaa) | Certified Professional Anchor in Pune",
  description:
    "For engaging and memorable hosting. Certified Professional Event Anchor in Pune (Pimpri-Chinchwad) with an M.Com background—hosting Weddings, Corporate Functions, Baby Showers, Birthdays, Anniversaries & bespoke celebrations.",
  keywords: [
    "Anchor Shreyaa",
    "Shreya Khabiya",
    "Event Anchor Pune",
    "Emcee Pimpri Chinchwad",
    "Wedding Anchor Pune",
    "Corporate Emcee Pune",
    "MemorableMagicalMomentswithAnchorshreyaa",
  ],
  openGraph: {
    title: "Shreya Khabiya (Anchor Shreyaa) | Certified Professional Anchor",
    description:
      "For engaging and memorable hosting... Let’s make it unforgettable! Book Anchor Shreyaa in Pune & beyond.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF8F5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAF8F5] text-[#1C1917] antialiased">
        {children}
      </body>
    </html>
  );
}
