"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./KanakaDetail.module.css";
export default function KanakaDetail() {
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = track.current,
          f = frame.current;
        if (!el || !f) return;
        const top = parseFloat(getComputedStyle(f.parentElement!).top) || 0;
        const progress = Math.max(
          0,
          Math.min(
            1,
            (top - el.getBoundingClientRect().top) /
              Math.max(1, el.offsetHeight - f.offsetHeight),
          ),
        );
        f.contentWindow?.postMessage(
          { type: "kanaka-scroll", progress },
          window.location.origin,
        );
      });
    };
    const f = frame.current;
    f?.addEventListener("load", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      cancelAnimationFrame(raf);
      f?.removeEventListener("load", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <article className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.top}>
          <Link href="/work">← All work</Link>
          <h1>Kanaka Mahalakshmi Silks</h1>
          <span>Brand identity</span>
        </div>
      </section>
      <div ref={track} className={styles.track}>
        <div className={styles.stage}>
          <iframe
            ref={frame}
            className={styles.frame}
            src="/kanaka-animation/index.html"
            title="Kanaka Mahalakshmi Silks logo design, visiting cards and brand collateral"
            tabIndex={-1}
          />
          <a className={styles.skip} href="#kanaka-next">
            Skip showcase ↓
          </a>
        </div>
      </div>
      <section id="kanaka-next" className={styles.next}>
        <span>NEXT PROJECT</span>
        <Link href="/work/gosalites">
          <h2>Gosalites.</h2>
          <span aria-hidden="true">↗</span>
        </Link>
        <Link href="/work">← All work</Link>
      </section>
    </article>
  );
}
