import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";

// The features overview page was removed. Older links (including the breadcrumb and
// "All features" link on each feature page) land on the homepage's features section instead.
// Static hosting redirects with public/_redirects; this page is the fallback and stays out of search results.
export const metadata: Metadata = { robots: { index: false, follow: true } };
export default function FeaturesIndex() {
  permanentRedirect("/#features");
}
