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
        {/* Chatzy chat widget, served from this site (public/vendor/chatzy): a copy we update on
            purpose, so a change in the vendor's storage bucket can't run new code on wellgenz.com.
            The script reads the chatbot id from its own id attribute. */}
        {/* eslint-disable-next-line @next/next/no-css-tags -- vendor stylesheet, served as-is beside its script */}
        <link rel="stylesheet" href="/vendor/chatzy/widget.css" />
        <script
          src="/vendor/chatzy/widget.js"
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
