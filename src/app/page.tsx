import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import Image from "next/image";
import { SiteLink as Link } from "@/components/site-link";
import { ArrowDown, ArrowUpRight, Check, SlidersHorizontal, Sparkles, UsersRound } from "lucide-react";
import { AppLink, SectionHeading } from "@/components/ui";
import { PipelineVisual } from "@/components/product-visuals";
import { MatchingDemo } from "@/components/matching-demo";
import { HomeHeroArt } from "@/components/home-hero-art";
import { HiringStudio } from "@/components/hiring-studio";
import { HomeJourney } from "@/components/home-journey";
import { ConnectedWorkflow } from "@/components/connected-workflow";
import { HomeAudiences } from "@/components/home-audiences";
import { Reveal } from "@/components/reveal";
import { HomeMotion } from "@/components/home-motion";
import { HomeFaq } from "@/components/home-faq";
import { HomeSurfaces } from "@/components/home-surfaces";
import { ProductTour } from "@/components/product-tour";
import { ProductProgress } from "@/components/product-motion";
import { JsonLd, organizationId } from "@/components/json-ld";
import { site } from "@/lib/site";
import "./home-refresh.css";
import "./home-hero-3d.css";
import "./hiring-studio.css";
import "./home-surfaces.css";
import "./product-tour.css";

export const metadata: Metadata = pageMetadata("/");

const softwareApplication = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  url: site.url,
  description: site.description,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Recruitment software",
  operatingSystem: "Web browser",
  publisher: { "@id": organizationId },
  featureList: ["Job posting and management", "Branded career pages", "Applicant tracking pipeline", "AI resume parsing", "AI candidate scoring and shortlisting", "Candidate notes", "Role-based access", "Hiring analytics", "Google Meet and Zoom interview scheduling", "Hiring email automation"],
};

export default function Home() {
  return <HomeMotion><main id="main" className="wellgenz-home">
    <ProductProgress />
    <JsonLd data={softwareApplication} />
    <HomeSurfaces />
    <section id="top" className="hero section-anchor home-spatial-hero">
      <div className="container hero-grid">
        <div className="hero-copy spatial-hero-copy">
          <h1>From first resume <span>to final offer.<svg className="hero-stroke" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength={1} d="M3 9.5C48 5.2 96 3.6 150 4.6c46 .8 92 2.9 147 1.6"/></svg></span></h1>
          <p className="hero-description">Publish jobs, match candidates with AI, and manage interviews and hiring emails in one recruitment platform. Your team stays in control of every decision.</p>
          <div className="hero-actions"><AppLink>Access Dashboard</AppLink><a className="spatial-hero-secondary" href="#how-it-works"><span>See how it works</span><ArrowDown size={16} aria-hidden="true"/></a></div>
          <p className="spatial-hero-audience">For HR teams, recruiters, and growing companies.</p>
        </div>
        <HomeHeroArt />
      </div>
    </section>

    <section id="product-tour" className="section section-anchor home-videos">
      <div className="container">
        <Reveal className="home-centered-heading"><SectionHeading title={<>Take the tour. <span>See it at work.</span></>}>Short films of the Wellgenz workspace: publishing a role, screening candidates, and scheduling interviews. Each one runs under 40 seconds.</SectionHeading></Reveal>
        <Reveal><ProductTour /></Reveal>
      </div>
    </section>

    <section id="features" className="section section-anchor home-features">
      <div className="container">
        <Reveal className="home-centered-heading"><SectionHeading light title={<>Less busywork. <span>More connection.</span></>}>Review candidates, schedule interviews, send hiring emails, and publish jobs. Four everyday recruitment workflows, one place.</SectionHeading></Reveal>
        <Reveal><HiringStudio /></Reveal>

      </div>
    </section>

    <section id="how-it-works" className="section workflow-section section-anchor editorial-workflow home-journey">
      <svg className="journey-route-line" viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <mask id="journey-route-mask" maskUnits="userSpaceOnUse" x="-100" y="-100" width="1640" height="960"><path className="route-reveal" pathLength={1} vectorEffect="non-scaling-stroke" d="M-30 318 C40 312 96 262 84 214 C74 174 30 170 22 204 C14 240 70 262 118 300 C190 356 236 470 300 560 C420 730 1040 760 1240 690 C1330 658 1376 610 1392 548 C1404 500 1376 470 1350 486 C1322 504 1342 560 1384 610 C1420 652 1446 700 1470 770"/></mask>
        <path className="route-ink" mask="url(#journey-route-mask)" vectorEffect="non-scaling-stroke" d="M-30 318 C40 312 96 262 84 214 C74 174 30 170 22 204 C14 240 70 262 118 300 C190 356 236 470 300 560 C420 730 1040 760 1240 690 C1330 658 1376 610 1392 548 C1404 500 1376 470 1350 486 C1322 504 1342 560 1384 610 C1420 652 1446 700 1470 770"/>
      </svg>
      <div className="container">
        <div className="journey-intro">
          <Reveal><SectionHeading title={<>One role. <span>A clear way forward.</span></>}>Follow one job opening through the hiring process, from a published role to the next interview, with every step connected.</SectionHeading></Reveal>
          <Link href="/how-it-works" className="journey-explore">Explore the process<span><ArrowUpRight size={20} aria-hidden="true"/></span></Link>
        </div>
        <HomeJourney />
      </div>
    </section>

    <section id="ai-matching" className="section matching-section section-anchor home-matching">
      <div className="container">
        <div className="home-story-grid">
          <Reveal><SectionHeading light title={<>AI matching.<br /><span>Built around the role.</span></>}>Compare candidates using the skills, experience, and education requirements for their job. Adjust the example threshold below to see how a shortlist changes.</SectionHeading><div className="home-matching-principles"><span><SlidersHorizontal size={17} aria-hidden="true"/>Your criteria. Your weights.</span><span><Sparkles size={17} aria-hidden="true"/>Your shortlist threshold.</span><span><UsersRound size={17} aria-hidden="true"/>Your team makes the call.</span></div></Reveal>
          <Reveal className="matching-paper-scene">
            <div className="matching-paper-frame"><Image src="/images/matching-portrait.webp" alt="A calm recruiter with folded arms, drawn in a simple ink illustration" width={1024} height={1280} sizes="(max-width: 759px) 90vw, 45vw"/></div>
            <div className="matching-paper-notes">
              <div className="matching-paper-note matching-note-criteria"><span><SlidersHorizontal size={19} aria-hidden="true"/></span><div><strong>Your criteria, connected.</strong><p>Skills, experience &amp; education.</p></div></div>
              <div className="matching-paper-note matching-note-evidence"><span><Check size={19} aria-hidden="true"/></span><div><strong>A clearer shortlist.</strong><p>Review the evidence behind the score.</p></div></div>
              <div className="matching-paper-note matching-note-judgment"><span><UsersRound size={19} aria-hidden="true"/></span><div><strong>Human-led review.</strong><p>Explore what a score cannot explain.</p></div></div>
            </div>
          </Reveal>
        </div>
        <Reveal className="home-demo-wrap"><MatchingDemo /></Reveal>
      </div>
    </section>

    <section id="pipeline" className="section pipeline-section section-anchor home-pipeline">
      <div className="container">
        <div className="home-story-grid home-pipeline-story">
          <Reveal className="home-art sk-painting"><Image src="/images/painted/pipeline-board-desk.webp" alt="A sunlit oak table with candidate profile cards arranged in columns like a hiring board, beside a sketchbook of a team in conversation" width={1300} height={975} sizes="(max-width: 759px) 90vw, 45vw"/></Reveal>
          <Reveal><SectionHeading title={<>Applicant tracking.<br /><span>Every stage in view.</span></>}>Use a Kanban recruitment pipeline to see who has applied, who is shortlisted, and which candidates are interviewing or awaiting an offer.</SectionHeading><ul className="home-checks"><li><Check size={16} aria-hidden="true"/>Candidate profiles and notes in context</li><li><Check size={16} aria-hidden="true"/>Clear stages from applied to hired</li><li><Check size={16} aria-hidden="true"/>Progress connected to candidate communication</li></ul><Link className="home-section-link" href="/features/applicant-tracking">Explore applicant tracking<ArrowUpRight size={17} aria-hidden="true"/></Link></Reveal>
        </div>
        <Reveal className="home-pipeline-board"><PipelineVisual /></Reveal>
      </div>
    </section>

    <ConnectedWorkflow />

    <section id="why-wellgenz" className="section benefits-section section-anchor home-audiences">
      <div className="container">
        <Reveal className="home-centered-heading"><SectionHeading title={<>For HR teams<br /><span>and recruiters.</span></>}>Choose a team perspective to see how the workspace supports hiring coordination, candidate review, or company growth.</SectionHeading></Reveal>
        <Reveal><HomeAudiences /></Reveal>
        <Link href="/why-wellgenz" className="home-section-link">Why teams choose a connected approach<ArrowUpRight size={17} aria-hidden="true"/></Link>
      </div>
    </section>

    <section id="faqs" className="section faq-section section-anchor home-faq-section">
      <div className="container"><Reveal className="home-centered-heading"><SectionHeading title={<>Hiring questions.<br /><span>Quick answers.</span></>}>Quick answers about the Wellgenz recruitment platform, application channels, and the hiring tools your team can use.</SectionHeading></Reveal><Reveal><HomeFaq /></Reveal></div>
    </section>

    <section className="section home-final-section">
      <div className="container"><Reveal className="home-final-card"><div className="home-final-copy"><h2>Bring your next role<br/><em>into Wellgenz.</em></h2><p>Open the recruitment application to manage vacancies, review applicants, and coordinate your team’s next hiring actions.</p><AppLink light>Access Dashboard</AppLink><Link href="/contact-us" className="home-final-contact">Have a question? Let’s talk<ArrowUpRight size={15} aria-hidden="true"/></Link></div><div className="home-final-art home-final-ink"><Image src="/images/possibilities-ink.webp" alt="" width={1536} height={1024} sizes="(max-width: 759px) 85vw, 45vw"/><span>Good process.<br/>Great possibilities.</span></div></Reveal></div>
    </section>
  </main></HomeMotion>;
}
