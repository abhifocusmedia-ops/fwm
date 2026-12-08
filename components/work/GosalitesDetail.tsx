"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { connectGosalites } from "./gosalites-bridge";
import styles from "./GosalitesDetail.module.css";

const artwork = [
  "Website design",
  "Mobile application design",
  "Prospectus",
  "Book covers",
  "Brochure",
  "Newspaper advertisement",
  "Promotional poster",
];

export default function GosalitesDetail() {
  const [animated, setAnimated] = useState(false);
  const extra = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const replay = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAnimated(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!animated || !track.current || !stage.current || !frame.current || !replay.current) return;
    return connectGosalites(track.current, stage.current, frame.current, replay.current);
  }, [animated]);

  useEffect(() => {
    const section = extra.current;
    if (!section || !animated || !("IntersectionObserver" in window)) return;
    const figures = Array.from(section.querySelectorAll("figure"));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-revealed", "true");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });
    figures.forEach((figure) => {
      figure.setAttribute("data-reveal", "true");
      observer.observe(figure);
    });
    return () => {
      observer.disconnect();
      figures.forEach((figure) => {
        figure.removeAttribute("data-reveal");
        figure.removeAttribute("data-revealed");
      });
    };
  }, [animated]);

  return (
    <article className={styles.page} data-gosalites-page>
      <div className={styles.hero}>
        <div className={styles.top}>
          <Link href="/work">← All work</Link>
          <h1>Sri Gosalites Medical Academy</h1>
          <a href="https://gosalites.com/" target="_blank" rel="noopener noreferrer">Visit website ↗</a>
        </div>
      </div>
      <p className={styles.srOnly}>Portfolio showcase: brand identity, website, mobile app, prospectus, book covers, promotional poster, newspaper advertisement and brochure.</p>
      {animated ? (
        <div ref={track} className={styles.track}>
          <div ref={stage} className={styles.stage}>
            <iframe
              ref={frame}
              className={styles.frame}
              src="/gosalites-animation/index.html?v=2"
              title="Sri Gosalites animated portfolio artwork"
              aria-hidden="true"
              tabIndex={-1}
              sandbox="allow-scripts"
            />
            <button ref={replay} className={styles.replay} type="button">Replay</button>
            <a className={styles.skip} href="#gosalites-more">Skip animation ↓</a>
          </div>
        </div>
      ) : (
        <div className={styles.fallback}>
          <img className={styles.logo} src="/images/project-logos/gosalites.png" alt="Sri Gosalites Medical Academy logo" />
          {artwork.map((label, index) => (
            <figure key={label}>
              <img src={`/images/project-artwork/gosalites/${String(index + 1).padStart(2, "0")}.webp`} alt={label} loading="lazy" />
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <section ref={extra} id="gosalites-more" className={styles.more} aria-labelledby="gosalites-more-title">
        <div className={styles.moreHeading}>
          <span>OUR WORK / CAMPAIGNS</span>
          <h2 id="gosalites-more-title">More from the brand.</h2>
        </div>
        <div className={styles.moreGrid}>
          <figure>
            <img src="/images/project-artwork/gosalites/08.webp" width={2048} height={2048} alt="Sri Gosalites achievement campaign artwork" loading="lazy" />
          </figure>
          <figure>
            <img src="/images/project-artwork/gosalites/09.webp" width={2048} height={2048} alt="Sri Gosalites admissions campaign artwork" loading="lazy" />
          </figure>
        </div>
      </section>
      <section id="gosalites-next" className={styles.next} aria-label="Next project">
        <span>NEXT PROJECT</span>
        <Link href="/work/vikaas" className={styles.nextLink}>
          <h2>Vikaas<span>.</span></h2>
          <span className={styles.arrow} aria-hidden="true">↗</span>
        </Link>
        <Link className={styles.back} href="/work">← All work</Link>
      </section>
    </article>
  );
}
