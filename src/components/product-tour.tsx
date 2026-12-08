"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { Maximize2, Play, X } from "lucide-react";

type Film = {
  id: string;
  title: string;
  summary: string;
  duration: string;
  seconds: number;
};

const featured: Film = {
  id: "meet-wellgenz",
  title: "Meet Wellgenz",
  summary: "A quick tour of the hiring workspace, from the dashboard to the interview calendar.",
  duration: "0:38",
  seconds: 38,
};

const films: Film[] = [
  { id: "post-a-job", title: "Post a job, meet your applicants", summary: "Publish a role to your careers page and receive a scored application.", duration: "0:34", seconds: 34 },
  { id: "screening", title: "Screening, made clear", summary: "Sort by AI match, read the verdict, and move candidates forward.", duration: "0:34", seconds: 34 },
  { id: "interviews-and-team", title: "Interviews, emails and your team", summary: "Schedule Meet or Zoom interviews, email candidates, and set access.", duration: "0:34", seconds: 34 },
];

const src = (film: Film) => `/videos/${film.id}.mp4`;
const poster = (film: Film) => `/videos/${film.id}-thumb.webp`;
const captions = (film: Film) => `/videos/${film.id}.en.vtt`;

function Captions({ film }: { film: Film }) {
  return <track kind="captions" src={captions(film)} srcLang="en" label="English" />;
}

export function ProductTour() {
  const [started, setStarted] = useState(false);
  const [open, setOpen] = useState<Film | null>(null);
  const inline = useRef<HTMLVideoElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const large = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!open) return;
    const node = dialog.current;
    if (node && !node.open) node.showModal();
    inline.current?.pause();
    large.current?.play().catch(() => undefined);
  }, [open]);

  function playInline() {
    setStarted(true);
    inline.current?.play().catch(() => undefined);
  }

  function enlarge(film: Film) {
    setOpen(film);
  }

  function onBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) dialog.current?.close();
  }

  return <div className="product-tour">
    <figure className="tour-featured">
      <div className="tour-stage">
        <video
          ref={inline}
          className="tour-video"
          src={src(featured)}
          poster={poster(featured)}
          controls={started}
          playsInline
          preload="none"
          aria-label={`${featured.title}, product film`}
        >
          <Captions film={featured} />
        </video>
        {!started && <button type="button" className="tour-play-large" onClick={playInline} aria-label={`Play ${featured.title}, ${featured.seconds} seconds`}>
          <span><Play size={30} fill="currentColor" aria-hidden="true" /></span>
        </button>}
      </div>
      <figcaption className="tour-featured-caption">
        <div>
          <strong>{featured.title}</strong>
          <span>{featured.summary}</span>
        </div>
        <button type="button" className="tour-expand" onClick={() => enlarge(featured)} aria-haspopup="dialog">
          <Maximize2 size={16} aria-hidden="true" />Watch larger
        </button>
      </figcaption>
    </figure>

    <ul className="tour-films">
      {films.map(film => <li key={film.id} className="tour-card">
        <div className="tour-thumb">
          <Image src={poster(film)} alt="" width={1280} height={720} sizes="(max-width: 759px) 90vw, 30vw" />
          <span className="tour-play-small" aria-hidden="true"><Play size={18} fill="currentColor" /></span>
          <span className="tour-time">{film.duration}</span>
        </div>
        <h3><button type="button" onClick={() => enlarge(film)} aria-haspopup="dialog" aria-label={`Play ${film.title}, ${film.seconds} seconds`}>{film.title}</button></h3>
        <p>{film.summary}</p>
      </li>)}
    </ul>

    <p className="tour-note">Filmed in a demo workspace with sample candidates.</p>

    <dialog ref={dialog} className="tour-dialog" aria-label={open ? open.title : "Product film"} onClose={() => { large.current?.pause(); setOpen(null); }} onClick={onBackdrop}>
      {open && <div className="tour-dialog-frame">
        <div className="tour-dialog-bar">
          <strong>{open.title}</strong>
          <button type="button" className="tour-close" onClick={() => dialog.current?.close()} aria-label="Close film"><X size={20} aria-hidden="true" /></button>
        </div>
        <video ref={large} key={open.id} className="tour-video" src={src(open)} poster={poster(open)} controls playsInline preload="auto">
          <Captions film={open} />
        </video>
      </div>}
    </dialog>
  </div>;
}
