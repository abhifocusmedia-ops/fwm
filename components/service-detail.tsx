"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { HomeApproachSection } from "./editorial-home";
import type { ServiceDetailData } from "./service-detail-content";

type Service = {
  slug: string;
  title: string;
  description: string;
  items: string[];
};

type FeaturedProject = {
  slug: string;
  title: string;
  category: string;
  scope: string;
  image: string;
};

const trustedTeams = [
  { name: "Gosalites", style: "bold" },
  { name: "Vikaas Hospitals", style: "wide" },
  { name: "AnTeRa", style: "serif" },
  { name: "Luxurio", style: "mono" },
  { name: "NAREDCO", style: "wide" },
  { name: "KITS Guntur", style: "bold" },
  { name: "Sujana Foundation", style: "serif" },
  { name: "Sri Bhramara", style: "medium" },
  { name: "KHIT", style: "bold" },
  { name: "Akshara Vidyalayam", style: "medium" },
  { name: "APEPDCL", style: "wide" },
  { name: "Mourya Constructions", style: "serif" },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

function StatementWord({
  word,
  index,
  total,
  progress,
  accent = false,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  accent?: boolean;
}) {
  const start = (index / Math.max(total, 1)) * 0.72;
  const end = Math.min(1, start + 0.28);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <motion.span
      className={accent ? "fwm-detail-word is-accent" : "fwm-detail-word"}
      style={{ opacity }}
    >
      {word}{" "}
    </motion.span>
  );
}

function StatementHeading({
  text,
  accentTail = "",
  className = "",
}: {
  text: string;
  accentTail?: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 88%", "center 48%"],
  });

  const mainWords = text.trim().split(/\s+/);
  const tailWords = accentTail ? accentTail.trim().split(/\s+/) : [];
  const total = mainWords.length + tailWords.length;

  if (reduced) {
    return (
      <h2 ref={ref} className={`fwm-detail-statement ${className}`}>
        {text}
        {accentTail ? (
          <>
            {" "}
            <em className="fwm-detail-statement-accent">{accentTail}</em>
          </>
        ) : null}
      </h2>
    );
  }

  return (
    <h2 ref={ref} className={`fwm-detail-statement ${className}`}>
      {mainWords.map((word, i) => (
        <StatementWord
          key={`m-${i}`}
          word={word}
          index={i}
          total={total}
          progress={scrollYProgress}
        />
      ))}
      {tailWords.map((word, i) => (
        <StatementWord
          key={`t-${i}`}
          word={word}
          index={mainWords.length + i}
          total={total}
          progress={scrollYProgress}
          accent
        />
      ))}
    </h2>
  );
}

export function ServiceDetail({
  service,
  detail,
  projects,
  related,
}: {
  service: Service;
  detail: ServiceDetailData;
  projects: FeaturedProject[];
  related: Service[];
}) {
  const reduced = useReducedMotion();

  return (
    <div className="fwm-detail">
      {/* Page Header (Dark Hero) */}
      <section className="fwm-detail-hero" aria-labelledby="service-title">
        <div className="wrap fwm-detail-hero-stack">
          <div className="fwm-detail-hero-top">
            <Link href="/services" className="fwm-detail-back">
              <ArrowLeft size={15} aria-hidden="true" />
              All services
            </Link>
            <span className="fwm-detail-kicker is-light">
              Services / {detail.group}
            </span>
          </div>

          <div className="fwm-detail-title-row">
            <motion.h1
              id="service-title"
              initial={reduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              {service.title}
              <span>.</span>
            </motion.h1>

            <motion.p
              className="fwm-detail-hero-lead"
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: reduced ? 0 : 0.12, ease }}
            >
              {service.description}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Section 01: Overview (Pure White) */}
      <section
        className="fwm-detail-section is-white"
        aria-labelledby="overview-kicker"
      >
        <div className="wrap fwm-detail-stack">
          <motion.figure
            className="fwm-detail-cover"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.75, ease }}
          >
            <img
              src={detail.image}
              alt={`${service.title} — Focus Web Media`}
              decoding="async"
            />
          </motion.figure>

          <div className="fwm-detail-split">
            <div className="fwm-detail-sticky">
              <span id="overview-kicker" className="fwm-detail-kicker">
                (01) Overview
              </span>
            </div>

            <div className="fwm-detail-split-content">
              <StatementHeading text={detail.overviewStatement} />
              <p className="fwm-detail-body">{detail.overviewBody}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Deliverables (Paper Off-White) */}
      <section
        className="fwm-detail-section is-paper"
        aria-labelledby="deliverables-kicker"
      >
        <div className="wrap fwm-detail-stack">
          <div className="fwm-detail-split">
            <div className="fwm-detail-sticky">
              <span id="deliverables-kicker" className="fwm-detail-kicker">
                (02) Deliverables
              </span>
            </div>

            <div className="fwm-detail-split-content">
              <StatementHeading text={detail.headline} />
            </div>
          </div>

          <div className="fwm-detail-deliverables">
            {detail.deliverables.map((item, i) => (
              <motion.article
                key={item.title}
                className="fwm-detail-deliverable-card"
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: reduced ? 0 : 0.6,
                  delay: reduced ? 0 : (i % 3) * 0.08,
                  ease,
                }}
              >
                <span className="fwm-detail-card-index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 03: Home Approach Section on Dark Background + Trusted Brands Carousel */}
      <div className="fwm-detail-section is-dark fwm-detail-process-band">
        <div className="fwm-editorial-home fwm-detail-approach-dark">
          <HomeApproachSection />
        </div>

        <div className="wrap">
          <div className="fwm-detail-logo-strip">
            <span className="fwm-detail-logo-label">
              Trusted by growing brands
            </span>
            <div
              className="fwm-detail-logo-marquee"
              aria-label="Client brands carousel"
            >
              <div className="fwm-detail-logo-track">
                {[0, 1].map((groupIndex) => (
                  <ul
                    key={groupIndex}
                    className="fwm-detail-logos"
                    aria-hidden={groupIndex === 1 ? true : undefined}
                  >
                    {trustedTeams.map((team) => (
                      <li
                        key={`${groupIndex}-${team.name}`}
                        className={`fwm-detail-logo-word is-${team.style}`}
                      >
                        {team.name}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 04: Selected Work (Pure White) */}
      {projects.length > 0 && (
        <section
          className="fwm-detail-section is-white"
          aria-labelledby="selected-work-kicker"
        >
          <div className="wrap fwm-detail-stack">
            <div className="fwm-detail-split">
              <div className="fwm-detail-sticky">
                <span id="selected-work-kicker" className="fwm-detail-kicker">
                  (04) Selected work
                </span>
              </div>

              <div className="fwm-detail-work-head">
                <h2 className="fwm-detail-work-title">
                  Work with <span>a purpose.</span>
                </h2>
                <Link href="/work" className="fwm-detail-all-link">
                  All work <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="fwm-detail-work-grid">
              {projects.map((project, i) => (
                <motion.div
                  key={project.slug}
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reduced ? 0 : 0.65,
                    delay: reduced ? 0 : i * 0.1,
                    ease,
                  }}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    className="fwm-detail-work-card"
                  >
                    <div className="fwm-detail-work-media">
                      <img
                        src={project.image}
                        alt={`${project.title} portfolio artwork`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="fwm-detail-work-meta">
                      <div>
                        <h3>{project.title}</h3>
                        <p>{project.scope}</p>
                      </div>
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {related.length > 0 && (
              <div className="fwm-detail-related-band">
                <div className="fwm-detail-split">
                  <div className="fwm-detail-sticky">
                    <span className="fwm-detail-kicker">
                      Connected capabilities
                    </span>
                  </div>

                  <div className="fwm-detail-related-list">
                    {related.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/services/${item.slug}`}
                        className="fwm-detail-related-row"
                      >
                        <div>
                          <strong>{item.title}</strong>
                          <small>{item.description}</small>
                        </div>
                        <ArrowUpRight size={19} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
