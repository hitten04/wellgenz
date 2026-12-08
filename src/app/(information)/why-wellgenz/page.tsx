import { ClosingCTA } from "@/components/closing-cta";
import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { ArrowDown, ArrowUpRight, Check, FileText, Globe2, LockKeyhole, Mail, MessageSquare, SlidersHorizontal, UsersRound } from "lucide-react";
import { SiteLink as Link } from "@/components/site-link";
import { AppLink } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { ProductProgress } from "@/components/product-motion";
import "./why-editorial.css";

export const metadata: Metadata = pageMetadata("/why-wellgenz");

const principles = [
  { title: "Context stays with the candidate.", text: "A hiring handoff is easier to understand when the application, resume details, and review notes share a record. Teammates can pick up the assessment with a clearer view of what has already happened.", href: "applicant-tracking", link: "Explore applicant tracking" },
  { title: "AI assists. Your team decides.", text: "A configurable match score gives reviewers a common reference for the role. It supports discussion rather than settling it: interview evidence and the candidate’s wider experience still belong in the decision.", href: "candidate-scoring", link: "Explore candidate scoring" },
  { title: "Communication follows the process.", text: "Applicants need to know whether they are moving forward and what happens next. Scheduling details and hiring email automation help teams follow through on a shortlist, an interview, or a final decision.", href: "candidate-notes", link: "Explore candidate notes" },
  { title: "Your opportunities stay current.", text: "Recruiters should be able to maintain published vacancies as the hiring brief changes. A career page linked to the workspace gives candidates a current destination and gives the team a practical publishing process.", href: "career-pages", link: "Explore career pages" },
];
const teams = [
  { title: "HR teams", icon: UsersRound, headline: "Prepare a better hiring check-in.", text: "HR colleagues need both a team overview and the details of individual applications. A shared pipeline and interview context provide a basis for discussing priorities with hiring managers.", points: ["Candidate information from career pages and email", "Clear stages from application to offer", "Google Meet and Zoom interview coordination"] },
  { title: "Recruiters", icon: SlidersHorizontal, headline: "A shortlist with substance.", text: "Recruiters can compare applicants against an agreed brief, inspect the matching breakdown, and record questions for follow-up. The score helps organize attention; the review explains the recommendation.", points: ["Job-specific matching criteria", "Automatic shortlisting thresholds", "Shortlist, offer, and rejection email automation"] },
  { title: "Growing companies", icon: Globe2, headline: "A place for your next chapter.", text: "As more roles open, separate posting and review routines become harder to coordinate. Branded career pages and shared application stages give growing teams a repeatable starting point for each search.", points: ["Custom-branded company career portals", "One-click publishing and automatic career page updates", "Recruitment analytics and pipeline visibility"] },
];

function PrincipleArt({ index }: { index: number }) {
  if (index === 0) return <div className="why-context-art" aria-hidden="true"><div className="why-art-avatar">A</div><div><strong>A candidate. In context.</strong><span>Application · Resume · Team notes</span></div><div className="why-context-tags"><span><FileText size={14}/>Experience</span><span><MessageSquare size={14}/>Review notes</span><span><Check size={14}/>Next step</span></div></div>;
  if (index === 1) return <div className="why-judgment-art" aria-hidden="true"><span><SlidersHorizontal size={20}/>Role-specific criteria</span><div><i/><i/><i/></div><strong><UsersRound size={18}/>Your team’s perspective</strong><p>Evidence for the conversation.<br/>People behind every profile.</p></div>;
  if (index === 2) return <div className="why-message-art" aria-hidden="true"><div><Mail size={20}/><span>From your hiring team</span><Check size={16}/></div><strong>A thoughtful next step.</strong><p>Shortlist updates · Interview details<br/>Offers · Rejection emails</p><span className="why-art-stamp">Connected to the hiring journey</span></div>;
  return <div className="why-career-art" aria-hidden="true"><div><span/><span/><span/><small>yourcompany / careers</small></div><strong>Your next chapter<br/>starts here.</strong><p>Current opportunities</p><span>Product designer<ArrowUpRight size={15}/></span><span>Engineering<ArrowUpRight size={15}/></span></div>;
}

export default function WhyWellgenz() {
  return <main id="main" className="product-pages why-editorial"><ProductProgress/>
    <section className="why-hero container">
      <Reveal className="why-hero-copy"><h1>Recruitment with<br/><em>room for people.</em></h1><p>Choose a recruitment platform that keeps candidate information, team responsibilities, and communication in view. Wellgenz supports the administrative work while your people assess the person.</p><div className="why-hero-actions"><AppLink>Access Dashboard</AppLink><a href="#our-approach">Our approach<ArrowDown size={16} aria-hidden="true"/></a></div></Reveal>
      <Reveal className="why-hero-art" delay={.1}><div className="why-art-stage why-art-stage-painted"><Image className="why-hero-painting" src="/images/painted/why-three-chairs.webp" alt="" width={1200} height={900} priority sizes="(max-width: 759px) min(100vw - 32px, 490px), 45vw"/></div><div className="why-art-footer"><p className="why-art-caption">Connected work.<em>Considered hiring.</em></p><ul className="why-art-notes"><li><MessageSquare size={15} aria-hidden="true"/>Better context</li><li><UsersRound size={15} aria-hidden="true"/>Human decisions</li></ul></div></Reveal>
    </section>
    <div className="container">
      <Reveal className="why-manifesto"><p>A hiring process should bring<br/><span>people into focus.</span></p><span>Present the opportunity. Understand the applicant.<br/>Keep the conversation moving.</span></Reveal>
      <section id="our-approach" className="why-approach" aria-labelledby="why-approach-title"><Reveal className="why-section-heading"><div><h2 id="why-approach-title">Thoughtful by design.<br/><em>Connected in practice.</em></h2></div><p>Four principles behind a clearer recruitment experience, from the first application to the final update.</p></Reveal>
        <div className="why-principle-journal">{principles.map((p,i) => <Reveal className={`why-journal-row why-journal-row-${i}`} key={p.title} delay={.04}><article className="why-journal-article"><div className="why-journal-copy"><h3>{p.title}</h3><p className="why-journal-description">{p.text}</p><Link href={`/features/${p.href}`}>{p.link}<ArrowUpRight size={17} aria-hidden="true"/></Link></div><div className="why-journal-scene"><span className="why-journal-corner" aria-hidden="true">0{i+1} / WELLGENZ</span><div className="why-journal-art"><PrincipleArt index={i}/></div></div></article></Reveal>)}</div>
      </section>
      <section className="why-teams" aria-labelledby="why-teams-title"><Reveal className="why-section-heading"><div><h2 id="why-teams-title">Your people.<br/><em>Your way of hiring.</em></h2></div><p>A shared workspace with room for the different perspectives that shape a hiring decision.</p></Reveal><div className="why-team-grid">{teams.map((team,i) => <Reveal key={team.title} delay={i*.07}><article className="why-team"><team.icon size={28} strokeWidth={1.4} aria-hidden="true"/><p className="why-team-label">{team.title}</p><h3>{team.headline}</h3><p>{team.text}</p><ul>{team.points.map(point => <li key={point}><Check size={15} aria-hidden="true"/>{point}</li>)}</ul></article></Reveal>)}</div></section>
      <section className="why-alignment" aria-labelledby="why-alignment-title"><Reveal className="why-alignment-art"><div className="why-access-lock"><LockKeyhole size={32} strokeWidth={1.3} aria-hidden="true"/></div><p>Shared context.<br/><em>Considered access.</em></p><div className="why-access-rows"><span><UsersRound size={17} aria-hidden="true"/>Your team<b>Role-based access</b></span><span><MessageSquare size={17} aria-hidden="true"/>Candidate notes<b>Review context</b></span><span><SlidersHorizontal size={17} aria-hidden="true"/>Hiring funnel<b>A connected view</b></span></div></Reveal><Reveal className="why-alignment-copy" delay={.08}><h2 id="why-alignment-title">On the same page.<br/><em>At every stage.</em></h2><p>Role-based access helps control who can view and edit hiring information. Candidate notes preserve useful review context, while dashboard counts and the funnel help the team see where attention is needed.</p><p>Whether you are opening a new role or coordinating several searches, the goal stays the same: a clear process, informed conversations, and considered hiring decisions.</p><Link href="/features/role-based-access">Explore role-based access<ArrowUpRight size={17} aria-hidden="true"/></Link></Reveal></section>
      <ClosingCTA art="why-wellgenz" title={<>Find your team’s<br/><em>reason to choose.</em></>} description="See how these principles translate into a practical workflow for publishing, reviewing, interviewing, and following up." secondaryHref="/how-it-works" secondaryLabel="See how it works"/>
    </div>
  </main>;
}
