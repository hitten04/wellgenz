import { permanentRedirect } from "next/navigation";

// Contact us was merged into Book a demo. Older links land there.
export default function ContactUs() {
  permanentRedirect("/book-a-demo");
}
