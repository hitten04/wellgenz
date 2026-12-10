import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";

// Contact us was merged into Book a demo. Older links land there.
// Static hosting redirects with public/_redirects; this page is the fallback and stays out of search results.
export const metadata: Metadata = { robots: { index: false, follow: true } };
export default function ContactUs() {
  permanentRedirect("/book-a-demo");
}
