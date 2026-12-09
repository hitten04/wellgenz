import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { pageMetadata } from "@/lib/page-seo";
import { Reveal } from "@/components/reveal";
import { ProductProgress } from "@/components/product-motion";
import { BookDemoForm } from "@/components/book-demo-form";
import { site } from "@/lib/site";
import "../brand-editorial.css";
import "./book-a-demo.css";

export const metadata: Metadata = pageMetadata("/book-a-demo");
export default function BookADemo() {
  return <main id="main" className="product-pages brand-editorial demo-editorial"><ProductProgress/>
    <div className="container">
      <section className="be-contact-write demo-booking" aria-labelledby="demo-title">
        <Reveal className="be-contact-guidance"><h1 id="demo-title">Book a demo.<br/><em>See it in action.</em></h1><p>Share a few details about your team, then choose a time that suits you. We will walk you through jobs, applicants, AI matching and interviews, shaped around the roles you hire for.</p><div className="be-message-prompts"><span>What to expect</span><p><span>01</span>A live walkthrough of the hiring workspace</p><p><span>02</span>Answers on setup, AI matching and team access</p><p><span>03</span>Clear next steps for getting your team started</p></div><a className="be-direct-email" href={`mailto:${site.contactEmail}`}><Mail size={17} aria-hidden="true"/>{site.contactEmail}<ArrowUpRight size={16} aria-hidden="true"/></a></Reveal>
        <Reveal className="be-form-paper" delay={.08}><BookDemoForm/></Reveal>
      </section>
    </div>
  </main>;
}
