"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { CTA } from "./ui";

const team = "/images/home-hero.png";
const aboutSources = [
  "/images/about-page.png",
  "/images/about-page1.png",
  "/images/home-hero.png",
];
const logos = [
  ["Akshara Vidyalayam", "Akshara Vidyalayam.webp"],
  ["Sai Tirumula", "tirumula.webp"],
  ["Yaganti", "yaganti.webp"],
  ["Mourya", "mourya.webp"],
  ["Kanaka Mahalakshmi Silks", "kanaka.webp"],
  ["Bankers’ Colony", "bankers.webp"],
];
export function CreativeHero() {
  return (
    <section className="home-photo-hero">
      <div
        className="home-hero-image"
        style={{ backgroundImage: `url(${team})` }}
      />
      <div className="home-hero-overlay" />
      <div className="wrap home-hero-content">
        <span className="eyebrow hero-enter">
          <i /> STRATEGY. CREATIVITY. TECHNOLOGY.
        </span>
        <h1>
          {["Everything your", "brand needs.", "One focused partner."].map(
            (s, i) => (
              <span className="hero-mask" key={s}>
                <span style={{ animationDelay: `${i * 0.13}s` }}>
                  {i === 2 ? <em>{s}</em> : s}
                </span>
              </span>
            ),
          )}
        </h1>
        <p className="hero-enter">
          One connected team for branding, digital marketing, technology and
          media. Built around your brand, from direction to execution.
        </p>
        <div className="actions hero-enter">
          <CTA>Start a conversation</CTA>
          <Link href="/work" className="textlink">
            Explore our work ↗
          </Link>
        </div>
      </div>
      <div className="wrap home-hero-foot">
        <span>A UNIT OF GREEN FMC ADVERTISING FIRM</span>
        <a href="#home-brands">SCROLL TO EXPLORE ↓</a>
      </div>
    </section>
  );
}
function ClientLogo({ name, file }: { name: string; file: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="home-logo">
      {failed ? (
        <span>{name}</span>
      ) : (
        <img
          src={"/images/clients/" + encodeURIComponent(file)}
          alt={name}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
export function BrandCarousel() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      id="home-brands"
      className="home-brands"
      aria-label="Our client brands"
    >
      <div className="brand-strip-heading">
        <h2>BRANDS WE’VE BUILT WITH</h2>
        <button
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play client carousel" : "Pause client carousel"}
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <div className="brand-strip-window">
        <div className={"brand-strip-track" + (paused ? " paused" : "")}>
          {[0, 1].map((n) => (
            <div
              className="brand-strip-group"
              key={n}
              aria-hidden={n === 1 ? true : undefined}
            >
              {[...logos, ...logos].map(([name, file], i) => (
                <ClientLogo key={i} name={name} file={file} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function CreativeAbout() {
  const [imageStep, setImageStep] = useState(0);
  const reduce = useReducedMotion();
  const reveal = (x: number, delay = 0) => ({
    initial: reduce ? false : { opacity: 0, x },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: reduce ? 0 : 0.85,
      delay: reduce ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  });
  return (
    <section className="section home-about">
      <div className="wrap">
        <motion.div className="home-about-heading" {...reveal(0)}>
          <span className="eyebrow">
            <i /> WHO WE ARE
          </span>
          <h2>
            One team.
            <br />
            <em>The whole picture.</em>
          </h2>
        </motion.div>
        <div className="home-about-grid">
          <motion.div className="about-left" {...reveal(-45, 0.15)}>
            <span className="about-tag">THE CONNECTED APPROACH</span>
            <h3>Different disciplines. One direction.</h3>
            <p>
              Building a brand should not mean coordinating separate teams for
              design, technology, marketing and media.
            </p>
          </motion.div>
          <motion.div
            className="about-center"
            initial={reduce ? false : { scale: 0.96 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reduce ? 0 : 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {imageStep < aboutSources.length ? (
              <img
                key={imageStep}
                src={aboutSources[imageStep]}
                alt="Focus Web Media agency team visual"
                loading="eager"
                onError={() => setImageStep((n) => n + 1)}
              />
            ) : (
              <div
                className="about-image-fallback"
                role="img"
                aria-label="Focus Web Media brand graphic"
              >
                <span>
                  FOCUS
                  <br />
                  WEB MEDIA
                </span>
                <small>Strategy • Creativity • Technology</small>
              </div>
            )}
            <span>ONE CONNECTED TEAM</span>
          </motion.div>
          <motion.div className="about-right" {...reveal(45, 0.25)}>
            <span className="about-tag">BUILT AROUND YOUR BRAND</span>
            <h3>Clarity in thinking. Consistency in execution.</h3>
            <p>
              We bring creative thinking, digital expertise and technology
              together so your brand moves with a consistent purpose.
            </p>
            <CTA href="/about">Meet Focus</CTA>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
