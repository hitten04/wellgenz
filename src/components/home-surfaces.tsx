"use client";

import { useEffect } from "react";
import { useReducedMotion } from "./use-reduced-motion";

// Drives the homepage surface motion: marks sections as they arrive (the pencil
// rules draw themselves once) and lets the light in the dark matching section
// follow a mouse pointer. Without JavaScript, or with reduced motion, the rules
// are simply drawn and the light stays where it is.
const SECTIONS = ".home-interviews, .home-audiences, .home-faq-section";

export function HomeSurfaces() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    // Sections already on screen keep their drawn rule, so nothing undraws at load.
    document.querySelectorAll(SECTIONS).forEach(section => {
      const box = section.getBoundingClientRect();
      if (box.top < window.innerHeight && box.bottom > 0) section.classList.add("is-inview");
    });
    root.classList.add("surface-motion");

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-inview");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    document.querySelectorAll(SECTIONS).forEach(section => observer.observe(section));

    const dark = document.querySelector<HTMLElement>(".home-matching");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (!dark || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = dark.getBoundingClientRect();
        dark.style.setProperty("--glow-x", `${event.clientX - box.left}px`);
        dark.style.setProperty("--glow-y", `${event.clientY - box.top}px`);
      });
    };
    if (dark && finePointer) dark.addEventListener("pointermove", move, { passive: true });

    return () => {
      observer.disconnect();
      root.classList.remove("surface-motion");
      if (frame) cancelAnimationFrame(frame);
      dark?.removeEventListener("pointermove", move);
      document.querySelectorAll(SECTIONS).forEach(section => section.classList.remove("is-inview"));
    };
  }, [reduced]);

  return null;
}
