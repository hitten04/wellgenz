import { permanentRedirect } from "next/navigation";

// The features overview page was removed. Older links (including the breadcrumb and
// "All features" link on each feature page) land on the homepage's features section instead.
export default function FeaturesIndex() {
  permanentRedirect("/#features");
}
