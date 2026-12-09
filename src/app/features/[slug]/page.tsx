import { ClosingCTA } from "@/components/closing-cta";
import type { Metadata } from "next";
import Image from "next/image";
import { SiteLink as Link } from "@/components/site-link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, ChartNoAxesCombined, Check, FileText, Globe2, KanbanSquare, NotebookPen, ShieldCheck, SlidersHorizontal, type LucideIcon } from "lucide-react";
import { ProductProgress } from "@/components/product-motion";
import { Reveal } from "@/components/reveal";
import { DemoLink } from "@/components/ui";
import { FaqAccordion } from "@/components/faq-accordion";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { pageMetadata } from "@/lib/page-seo";
import { featureEditorial } from "@/lib/feature-editorial";
import { productPages } from "@/lib/product-pages";
import { featureScreens } from "@/lib/feature-screens";
import "./detail-editorial.css";

type Props = { params: Promise<{ slug: string }> };
const artwork: Record<string, { alt: string; icon: LucideIcon }> = {
  "job-management": { alt: "A recruiter creating a job opening", icon: BriefcaseBusiness },
  "career-pages": { alt: "A candidate discovering a branded career page", icon: Globe2 },
  "applicant-tracking": { alt: "Hiring teammates organizing a candidate pipeline", icon: KanbanSquare },
  "resume-parsing": { alt: "A recruiter organizing resume details into a profile", icon: FileText },
  "candidate-scoring": { alt: "A hiring manager comparing candidate profiles", icon: SlidersHorizontal },
  "candidate-notes": { alt: "Colleagues recording candidate review notes", icon: NotebookPen },
  "role-based-access": { alt: "A hiring team coordinating access to shared information", icon: ShieldCheck },
  "hiring-analytics": { alt: "HR teammates reviewing a hiring funnel", icon: ChartNoAxesCombined },
};
export const dynamicParams = false;
export function generateStaticParams() { return productPages.map(page => ({ slug: page.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = productPages.find(page => page.slug === slug);
  if (!page) return {};
  return pageMetadata(`/features/${slug}`);
}
export default async function ProductDetail({ params }: Props) {
  const { slug } = await params;
  const page = productPages.find(page => page.slug === slug);
  if (!page) notFound();
  const copy = featureEditorial[slug];
  const index = productPages.indexOf(page);
  const related = [productPages[(index + 1) % productPages.length], productPages[(index + 2) % productPages.length]];
  const art = artwork[slug];
  const Icon = art.icon;
  const screens = featureScreens[slug];
  const [mainShot, ...detailShots] = screens.screens;
  const columns = detailShots.map(item => Math.min(1.7, Math.max(.8, item.width / item.height)).toFixed(2) + "fr").join(" ");
  return <main id="main" className="product-pages feature-editorial" data-feature={slug}>
    <ProductProgress/>
    <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Features", path: "/features" }, { name: page.name, path: `/features/${slug}` }])}/>
    <div className="container">
      <nav className="fd-breadcrumb" aria-label="Breadcrumb"><Link href="/features">The toolkit</Link><span aria-hidden="true">/</span><span aria-current="page">{page.name}</span></nav>
      <section className="fd-hero">
        <Reveal className="fd-hero-copy"><h1>{page.title}</h1><p className="fd-lede">{page.intro}</p><div className="fd-actions"><DemoLink/><a href="#feature-details">Explore the details<ArrowDown size={16} aria-hidden="true"/></a></div></Reveal>
        <Reveal className="fd-hero-art"><div className="fd-illustration"><div className="fd-art-label"><Icon size={17} strokeWidth={1.5} aria-hidden="true"/><span>wellgenz / {page.name.toLowerCase()}</span></div><Image src={`/images/feature-${slug}-sketch.webp`} alt={art.alt} width={1200} height={800} priority sizes="(max-width: 759px) 90vw, 48vw"/></div><span className="fd-art-note"><Check size={15} aria-hidden="true"/>{page.visual[0]}</span></Reveal>
      </section>
      <section id="feature-details" className="fd-details">
        <Reveal className="fd-section-heading"><h2>{page.summary}</h2></Reveal>
        <div className="fd-detail-rows">{page.sections.map((section,i) => <Reveal key={section.title} className={`fd-detail-row fd-detail-tone-${i}`} delay={.03*i}><div className="fd-detail-title"><span className="fd-step-number">0{i+1}</span><h3>{section.title}</h3></div><div className="fd-detail-body"><p>{section.body}</p><ul>{section.points.map(point => <li key={point}><Check size={15} aria-hidden="true"/>{point}</li>)}</ul></div></Reveal>)}</div>
      </section>
      <section className="fd-screens" aria-labelledby="fd-screens-title">
        <Reveal className="fd-section-heading"><h2 id="fd-screens-title">{screens.heading[0]}<br/><em>{screens.heading[1]}</em></h2></Reveal>
        <Reveal className="fd-screens-main"><figure className="fd-illustration fd-screen-window"><div className="fd-art-label fd-screen-bar"><span className="fd-screen-dots" aria-hidden="true"><i/><i/><i/></span><Icon size={16} strokeWidth={1.5} aria-hidden="true"/><span>{screens.path}</span></div><a className="fd-screen-zoom" href={mainShot.src} target="_blank" rel="noopener" aria-label={`Open full-size screenshot: ${mainShot.caption}`}><Image src={mainShot.src} alt={mainShot.alt} width={mainShot.width} height={mainShot.height} sizes="(max-width: 759px) calc(100vw - 40px), (max-width: 1250px) 90vw, 1120px"/></a><figcaption>{mainShot.caption}</figcaption></figure><span className="fd-art-note fd-screen-note"><Check size={15} aria-hidden="true"/>{screens.note}</span></Reveal>
        <div className="fd-screens-details" style={{ gridTemplateColumns: columns }}>{detailShots.map((item, i) => <Reveal key={item.src} className="fd-screen-detail" delay={.06 * (i + 1)}><figure className="sk-painting fd-screen-paper"><a className="fd-screen-zoom" href={item.src} target="_blank" rel="noopener" aria-label={`Open full-size screenshot: ${item.caption}`}><Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 759px) calc(100vw - 60px), 560px"/></a><figcaption>{item.caption}</figcaption></figure></Reveal>)}</div>
        <p className="fd-screens-source">Screens from the Wellgenz workspace, shown with sample company data.</p>
      </section>
      <section className="fd-workflow"><Reveal className="fd-section-heading"><h2>{copy.workflowHeading}</h2></Reveal><ol>{page.workflow.map((step,i) => <li key={step.title}><Reveal className="fd-workflow-card" delay={i*.07}><span>0{i+1}</span><h3>{step.title}</h3><p>{step.text}</p><ArrowRight size={19} strokeWidth={1.4} aria-hidden="true"/></Reveal></li>)}</ol></section>
      <section className="fd-practice"><Reveal className="fd-practice-layout"><div className="fd-practice-label"><span><Icon size={29} strokeWidth={1.3} aria-hidden="true"/></span><h3>{page.useCase.team}</h3><small>Illustrative scenario</small></div><div className="fd-practice-copy"><h2>{page.useCase.title}</h2><p>{page.useCase.text}</p></div></Reveal></section>
      <section className="fd-questions"><Reveal className="fd-section-heading"><h2>{copy.faqHeading[0]}<br/><em>{copy.faqHeading[1]}</em></h2></Reveal><Reveal className="fd-faq"><FaqAccordion items={page.questions} defaultFirstOpen/></Reveal></section>
      <section className="fd-related"><Reveal className="fd-related-heading"><h2>{copy.relatedHeading}</h2><Link href="/features">All features<ArrowUpRight size={16} aria-hidden="true"/></Link></Reveal><div className="fd-related-grid">{related.map((item,i) => { const RelatedIcon = artwork[item.slug].icon; return <Reveal key={item.slug} delay={i*.06}><Link href={`/features/${item.slug}`} className="fd-related-card"><span className="fd-related-icon"><RelatedIcon size={24} strokeWidth={1.4} aria-hidden="true"/></span><div><h3>{item.name}</h3><p>{item.summary}</p></div><ArrowUpRight size={20} aria-hidden="true"/></Link></Reveal>;})}</div></section>
      <ClosingCTA art={slug} title={<>{copy.ctaTitle[0]}<br/><em>{copy.ctaTitle[1]}</em></>} description={copy.ctaDescription} secondaryLabel="Explore all features"/>
    </div>
  </main>;
}
