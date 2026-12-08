"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "./use-reduced-motion";

// Paper cards across the site that tilt toward a mouse pointer.
const CARDS = [
  ".home-persona-card", ".be-value", ".fo-feature-card", ".fd-related-card",
  ".why-journal-article", ".why-team", ".closing-cta-art",
].join(",");
const MAX_TILT = 5;

// Turns on the sketchbook motion (see sketchbook.css) and the card tilt.
// With reduced motion nothing moves and every drawing is shown finished.
export function SketchbookMotion() {
  const reduced = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (reduced) return;
    const root = document.documentElement;
    root.classList.add("sketch-motion");
    return () => root.classList.remove("sketch-motion");
  }, [reduced]);

  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let current: HTMLElement | null = null;
    let frame = 0;
    const reset = (card: HTMLElement) => {
      card.style.removeProperty("rotate");
      card.style.removeProperty("translate");
    };
    const move = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest<HTMLElement>(CARDS) ?? null;
      if (card !== current) {
        if (current) reset(current);
        current = card;
        if (card) {
          card.classList.add("sk-tilt");
          if (card.parentElement && !card.parentElement.style.perspective) card.parentElement.style.perspective = "1100px";
        }
      }
      if (!card || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - .5;
        const y = (event.clientY - box.top) / box.height - .5;
        const strength = Math.min(1, Math.hypot(x, y) * 2);
        card.style.rotate = `${(-y).toFixed(3)} ${x.toFixed(3)} 0 ${(strength * MAX_TILT).toFixed(2)}deg`;
        card.style.translate = "0 -4px";
      });
    };
    const leave = () => { if (current) reset(current); current = null; };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      if (frame) cancelAnimationFrame(frame);
      leave();
    };
  }, [reduced, pathname]);

  // An ink trail follows a mouse pointer across the page heroes (and the homepage film section) and fades out.
  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const canvas = document.querySelector<HTMLCanvasElement>(".sketch-ink-trail");
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const points: { x: number; y: number; t: number; light: boolean }[] = [];
    const LIFE = 700;
    let frame = 0;
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const draw = () => {
      const now = performance.now();
      while (points.length && now - points[0].t > LIFE) points.shift();
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i];
        const life = 1 - (now - b.t) / LIFE;
        // Over the dark film covers the ink turns pale so it still reads.
        context.strokeStyle = b.light ? `rgba(226, 208, 255, ${(life * .7).toFixed(3)})` : `rgba(122, 82, 199, ${(life * .42).toFixed(3)})`;
        context.lineWidth = .6 + life * 2.6;
        context.lineCap = "round";
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
      frame = points.length ? requestAnimationFrame(draw) : 0;
    };
    const move = (event: PointerEvent) => {
      const inHero = (event.target as Element | null)?.closest(".home-spatial-hero, .home-videos, main.product-pages > section:first-of-type, .not-found-page");
      if (!inHero) return;
      const light = !!(event.target as Element).closest(".tour-stage, .tour-thumb");
      points.push({ x: event.clientX, y: event.clientY, t: performance.now(), light });
      if (!frame) frame = requestAnimationFrame(draw);
    };
    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("resize", resize);
      document.removeEventListener("pointermove", move);
      if (frame) cancelAnimationFrame(frame);
      context.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [reduced]);

  return <><div className="sketch-rail" aria-hidden="true"/><canvas className="sketch-ink-trail" aria-hidden="true"/></>;
}
