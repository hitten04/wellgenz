import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { ScrollReveals } from "@/components/scroll-reveals";
import { SketchbookMotion } from "@/components/sketchbook-motion";
import { Footer } from "@/components/footer";
import { JsonLd, siteGraph } from "@/components/json-ld";
import { site } from "@/lib/site";
import "./globals.css";
import "./sketchbook.css";

// Self-hosted type (SIL Open Font License, see ./fonts): Bricolage Grotesque for
// headings, DM Sans for reading text. Both are variable, so every weight is one file.
const display = localFont({
  src: "./fonts/bricolage-grotesque-latin.woff2",
  variable: "--font-display",
  weight: "200 800",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});
const sans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  weight: "100 1000",
  variable: "--font-body",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "AI Recruitment Software & Applicant Tracking | Wellgenz", template: "%s | Wellgenz" },
  description: site.description,
  applicationName: site.name,
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: { title: "AI Recruitment Software & Applicant Tracking | Wellgenz", description: site.description, url: site.url, siteName: site.name, type: "website", locale: "en_US", images: [{ url: "/images/wellgenz-share-logo-v2.png", width: 1200, height: 1200, alt: "Wellgenz — People today. Possibilities tomorrow." }] },
  twitter: { card: "summary", title: "AI Recruitment Software & Applicant Tracking | Wellgenz", description: site.description, images: ["/images/wellgenz-share-logo-v2.png"] },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f4f2f7" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Arm the sketchbook drawings before first paint, so they draw in instead of resetting after hydration. */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('sketch-motion')}catch(e){}" }} />
        <link rel="stylesheet" href="https://chatzy-kb-store.s3.amazonaws.com/icons/5ab07987-b5db-477c-82ff-1287e0883acb" />
        <script
          src="https://chatzy-kb-store.s3.amazonaws.com/icons/56706cc4-b3ba-4eba-9610-f2fb07008a5c"
          id="d016bf45-912b-411c-a34d-bf1fbab6436f"
          className="chatzy_widget_script"
          defer
        />
      </head>
      <body suppressHydrationWarning>
        <JsonLd data={siteGraph} />
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <ScrollReveals />
        <SketchbookMotion />
      </body>
    </html>
  );
}
