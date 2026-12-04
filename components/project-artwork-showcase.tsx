"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { ProjectArtwork } from "@/lib/project-gallery";

export function ProjectArtworkShowcase({ title, items, description }: { title: string; items: ProjectArtwork[]; description: string }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = root.current;
    if (!section || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('fwm-art-revealed');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0 });
    section.querySelectorAll('.fwm-art-reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const [cover, ...gallery] = items.slice(0, 9);
  if (!cover) return null;
  return (
    <section ref={root} className="fwm-project-art" aria-label={`${title} portfolio`}>
      <div className="wrap">
        <div className="fwm-project-cover fwm-art-reveal">
          <Image src={cover.src} width={cover.width} height={cover.height} alt={`${title} featured portfolio artwork`} unoptimized priority />
        </div>
        <div className="fwm-project-gallery-head"><span className="editorial-kicker">WHAT WE DID</span><div><h2 className="editorial-title">The work.</h2><p>{description}</p></div></div>
        {gallery.length > 0 && <div className="fwm-project-gallery">
          {gallery.map((art, i) => <figure key={art.src} className={`fwm-art-reveal${gallery.length % 2 === 1 && i === gallery.length - 1 ? ' is-wide' : ''}`}>
            <Image src={art.src} width={art.width} height={art.height} alt={`${title} selected artwork ${i + 1}`} unoptimized loading="lazy" />
          </figure>)}
        </div>}
      </div>
    </section>
  );
}
