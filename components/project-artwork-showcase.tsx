"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { ProjectArtwork } from "@/lib/project-gallery";

export function ProjectArtworkShowcase({ title, items }: { title: string; items: ProjectArtwork[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const active = selected !== null ? items[selected] : undefined;

  useEffect(() => {
    const d = dialog.current;
    if (!d || selected === null) return;
    if (!d.open) d.showModal();
  }, [selected]);

  function close() {
    dialog.current?.close();
    setSelected(null);
    opener.current?.focus();
  }
  function move(step: number) {
    setSelected(i => i === null ? null : (i + step + items.length) % items.length);
  }
  function artwork(item: ProjectArtwork, index: number, featured = false, span?: number) {
    return (
      <figure key={item.src} data-wv3-reveal="art" data-wv3-delay={index % 3} className={`wv3-art ${featured ? "wv3-featured" : ""} ${span ? "wv3-span-" + span : ""}`}>
        <button type="button" className="wv3-art-button" aria-label={`Preview ${item.caption || title + " artwork " + (index + 1)}`} onClick={event => { opener.current = event.currentTarget; setSelected(index); }}>
          <Image src={item.src} alt={`${title} — ${item.caption || "artwork " + (index + 1)}`} width={item.width} height={item.height} priority={index === 0} sizes={featured ? "(max-width: 760px) 100vw, 58vw" : "(max-width: 760px) 100vw, 45vw"} />
          <span className="wv3-expand" aria-hidden="true">↗</span>
        </button>
        <figcaption><span>{item.caption || (index === 0 ? "Featured work" : "Selected artwork")}</span><span>{String(index + 1).padStart(2, "0")}</span></figcaption>
      </figure>
    );
  }

  if (!items.length) return null;
  const remaining = items.slice(2);
  const spans = remaining.length === 1 ? [12] : remaining.length === 2 ? [6,6] :
    remaining.length === 3 ? [4,4,4] : remaining.length === 4 ? [7,5,5,7] :
    remaining.length === 5 ? [7,5,4,4,4] : remaining.length === 6 ? [4,4,4,4,4,4] : [7,5,4,4,4,6,6];

  return (
    <section className="wv3-showcase" aria-label={`${title} artwork`}>
      <div className={`wv3-feature-grid ${items.length === 1 ? "wv3-single" : ""}`}>
        {items.slice(0,2).map((item,i) => artwork(item,i,true))}
      </div>
      {remaining.length > 0 && <section className="wv3-selected">
        <div className="wv3-gallery-heading" data-wv3-reveal="text"><div><span className="wv3-label">Portfolio / Selected work</span><h2>Across touchpoints<span>.</span></h2></div><span className="wv3-count">{String(items.length).padStart(2,"0")} works</span></div>
        <div className="wv3-grid">{remaining.map((item,i) => artwork(item,i+2,false,spans[i]))}</div>
      </section>}
      <dialog ref={dialog} className="wv3-dialog" aria-label="Artwork preview" onCancel={event => {event.preventDefault(); close();}} onClick={event => { if(event.target === event.currentTarget) close(); }} onKeyDown={event => {
        if(event.key === "ArrowRight") { event.preventDefault(); move(1); }
        if(event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
      }}>
        {active && <div className="wv3-dialog-inner">
          <button className="wv3-close" onClick={close} aria-label="Close preview" autoFocus>×</button>
          <img src={active.src} alt={`${title} — ${active.caption || "artwork"}`} />
          <div className="wv3-dialog-controls"><button onClick={() => move(-1)} disabled={items.length < 2} aria-label="Previous artwork">←</button><p>{active.caption || title} · {(selected ?? 0)+1} / {items.length}</p><button onClick={() => move(1)} disabled={items.length < 2} aria-label="Next artwork">→</button></div>
        </div>}
      </dialog>
    </section>
  );
}
