"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarCheck, CalendarDays, Mail, UserRound } from "lucide-react";
import { site } from "@/lib/site";

// The Calendly page from site.ts; NEXT_PUBLIC_CALENDLY_URL can point it at another page or event link.
const calendlyBase = (() => {
  const value = process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() || site.calendlyUrl;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (url.hostname === "calendly.com" || url.hostname.endsWith(".calendly.com")) ? url.toString() : "";
  } catch {
    return "";
  }
})();

type Details = { name: string; email: string; phone: string; message: string };
const empty: Details = { name: "", email: "", phone: "", message: "" };

function calendlyLink(details: Details) {
  const url = new URL(calendlyBase);
  url.searchParams.set("embed_domain", window.location.hostname);
  url.searchParams.set("embed_type", "Inline");
  url.searchParams.set("hide_gdpr_banner", "1");
  // The page already introduces the demo, so hide Calendly's own name, photo and description panel.
  url.searchParams.set("hide_landing_page_details", "1");
  url.searchParams.set("hide_event_type_details", "1");
  url.searchParams.set("primary_color", "7953b4");
  url.searchParams.set("name", details.name);
  url.searchParams.set("email", details.email);
  // a1 and a2 fill the event's first two invitee questions (phone, then message).
  url.searchParams.set("a1", details.phone);
  url.searchParams.set("a2", details.message);
  return url.toString();
}

export function BookDemoForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [details, setDetails] = useState<Details>(empty);
  const [frameSrc, setFrameSrc] = useState("");
  // Calendly reports its content height once loaded; until then, roughly the height of its day picker.
  const [frameHeight, setFrameHeight] = useState(560);
  const [booked, setBooked] = useState(false);
  const stepLabel = useRef<HTMLSpanElement>(null);
  const moved = useRef(false);

  // Arriving from a Book a demo link (#book): jump straight to the form, without the page-wide smooth scroll,
  // and land again as fonts and images settle, until the visitor scrolls on their own.
  useEffect(() => {
    if (window.location.hash !== "#book") return;
    let stopped = false;
    const land = () => {
      const form = document.getElementById("book");
      if (stopped || !form || window.location.hash !== "#book") return;
      // offsetTop ignores the entrance animation's transform, so the target is the form's settled position.
      let top = 0;
      for (let node: HTMLElement | null = form; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
      const offset = (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) + (parseFloat(getComputedStyle(form).scrollMarginTop) || 0);
      window.scrollTo({ top: Math.max(0, top - offset), behavior: "instant" });
    };
    const stop = () => { stopped = true; };
    const userEvents = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    userEvents.forEach(type => window.addEventListener(type, stop, { passive: true, once: true }));
    land();
    const frame = requestAnimationFrame(land);
    const timer = window.setTimeout(land, 700);
    document.fonts?.ready.then(land);
    if (document.readyState !== "complete") window.addEventListener("load", land, { once: true });
    return () => {
      stop();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("load", land);
      userEvents.forEach(type => window.removeEventListener(type, stop));
    };
  }, []);

  useEffect(() => {
    if (moved.current) stepLabel.current?.focus();
    moved.current = true;
  }, [step]);

  useEffect(() => {
    if (step !== 2 || !frameSrc) return;
    function onMessage(event: MessageEvent) {
      if (event.origin !== "https://calendly.com") return;
      const data = event.data as { event?: string; payload?: { height?: string } } | null;
      if (data?.event === "calendly.event_scheduled") setBooked(true);
      if (data?.event === "calendly.page_height") {
        const height = parseInt(data.payload?.height || "", 10);
        if (height >= 360 && height < 2000) setFrameHeight(height);
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [step, frameSrc]);

  const set = (field: keyof Details) => (event: { target: { value: string } }) => setDetails(current => ({ ...current, [field]: event.target.value }));

  function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = { name: details.name.trim(), email: details.email.trim(), phone: details.phone.trim(), message: details.message.trim() };
    setDetails(clean);
    setFrameSrc(calendlyBase ? calendlyLink(clean) : "");
    setBooked(false);
    setStep(2);
  }

  const mailHref = `mailto:${site.contactEmail}?subject=${encodeURIComponent(`Wellgenz demo request — ${details.name}`)}&body=${encodeURIComponent(`Name: ${details.name}\nEmail: ${details.email}\nPhone: ${details.phone}\n\n${details.message}`)}`;

  return <div className="demo-steps">
    <div className="be-form-heading demo-step-heading">
      <span ref={stepLabel} tabIndex={-1} className="demo-step-label">Step {step} of 2 · {step === 1 ? "Your details" : "Pick a time"}</span>
      {step === 1 ? <UserRound size={19} strokeWidth={1.4} aria-hidden="true"/> : <CalendarDays size={19} strokeWidth={1.4} aria-hidden="true"/>}
    </div>

    {step === 1 && <form className="contact-form" onSubmit={next}>
      <div className="contact-form-row">
        <div className="contact-field"><label htmlFor="demo-name">Full name</label><input id="demo-name" name="name" autoComplete="name" required minLength={2} maxLength={120} placeholder="Alex Morgan" value={details.name} onChange={set("name")}/></div>
        <div className="contact-field"><label htmlFor="demo-email">Work email</label><input id="demo-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="alex@company.com" value={details.email} onChange={set("email")}/></div>
      </div>
      <div className="contact-field"><label htmlFor="demo-phone">Phone number</label><input id="demo-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required pattern="\+?[0-9 \(\)\-]{7,20}" title="Use 7 to 20 digits. You can start with + and include spaces, brackets or dashes." maxLength={20} placeholder="+91 98765 43210" value={details.phone} onChange={set("phone")}/></div>
      <div className="contact-field"><label htmlFor="demo-message">What would you like to see?</label><textarea id="demo-message" name="message" rows={5} required minLength={10} maxLength={2000} placeholder="The roles you hire for, your team size, and what you want the demo to cover…" value={details.message} onChange={set("message")}/></div>
      <div className="contact-form-actions"><button type="submit" className="button button-dark">Continue to pick a time<ArrowRight size={16} aria-hidden="true"/></button><span className="contact-form-note">All fields are required. We use these details only to prepare your demo.</span></div>
    </form>}

    {step === 2 && <div className="demo-schedule">
      <p className="demo-summary"><strong>{details.name}</strong><span>{details.email} · {details.phone}</span></p>
      {booked && <div className="be-draft-feedback" role="status"><CalendarCheck size={19} aria-hidden="true"/><div><strong>Your demo is booked.</strong><p>A calendar invitation is on its way to {details.email}. We look forward to meeting your team.</p></div></div>}
      {frameSrc
        ? <iframe className="demo-calendly" title="Choose a time for your Wellgenz demo" src={frameSrc} style={{ height: frameHeight }} loading="lazy"/>
        : <div className="be-draft-feedback" role="status"><Mail size={19} aria-hidden="true"/><div><strong>Thank you, {details.name.split(" ")[0]}. Our booking calendar is being connected.</strong><p>Send your details to <a href={mailHref}>{site.contactEmail}</a> and we will reply with a time for your demo.</p></div></div>}
      <div className="demo-actions">
        {!frameSrc && <a className="button button-dark" href={mailHref}>Email your request<ArrowUpRight size={16} aria-hidden="true"/></a>}
        <button type="button" className="demo-back" onClick={() => setStep(1)}><ArrowLeft size={16} aria-hidden="true"/>Edit your details</button>
      </div>
    </div>}
  </div>;
}
