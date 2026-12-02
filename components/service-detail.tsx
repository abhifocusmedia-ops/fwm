"use client";
import { projectWebsite } from "@/lib/project-websites";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowLeft,
  Compass,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { CTA } from "./ui";
import { HomeArtSection } from "./home-refined";
import type { ReactNode } from "react";
type Service = {
  slug: string;
  title: string;
  description: string;
  items: string[];
};
type Detail = {
  group: string;
  headline: string;
  details: string[];
  category: string;
  image: string;
};
type Project = { slug: string; title: string; category: string; image: string };
export function ServiceDetail({
  service,
  detail,
  projects,
  related,
  children,
}: {
  service: Service;
  detail: Detail;
  projects: Project[];
  related: Service[];
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  const icons = [Compass, Layers, CheckCircle2];
  return (
    <div className="fwm-detail">
      <section className="fwm-detail-hero">
        <div className="wrap fwm-detail-hero-grid">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <Link href="/services" className="fwm-detail-back">
              <ArrowLeft size={16} /> All services
            </Link>
            <span className="fwm-detail-kicker">{detail.group}</span>
            <h1>
              {service.title}
              <span>.</span>
            </h1>
            <p>{service.description}</p>
            <CTA>Discuss your project</CTA>
          </motion.div>
          <div className="fwm-detail-hero-art" aria-hidden="true">
            <svg viewBox="0 0 440 270" fill="none" focusable="false">
              <defs>
                <linearGradient
                  id="detail-art-stroke"
                  x1="0"
                  y1="0"
                  x2="440"
                  y2="270"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#a3e635" stopOpacity=".18" />
                  <stop offset=".55" stopColor="#a3e635" stopOpacity=".8" />
                  <stop offset="1" stopColor="#e2ffc3" stopOpacity=".25" />
                </linearGradient>
              </defs>
              {Array.from({ length: 9 }, (_, i) => (
                <motion.path
                  key={i}
                  d={`M ${30 + i * 12} 250 L ${155 + i * 12} ${20 + i * 3} Q ${175 + i * 12} ${-10 + i * 3} ${196 + i * 12} ${20 + i * 3} L ${330 + i * 10} 250`}
                  stroke="url(#detail-art-stroke)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: reduced ? 0 : 2.3,
                    delay: reduced ? 0 : 0.15 + i * 0.12,
                    ease,
                  }}
                />
              ))}
              <motion.circle
                cx="220"
                cy="135"
                r="37"
                stroke="#a3e635"
                strokeOpacity=".5"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: reduced ? 0 : 2,
                  delay: reduced ? 0 : 0.5,
                  ease,
                }}
              />
              <path d="M220 120 L235 135 L220 150 L205 135 Z" fill="#a3e635" />
            </svg>
          </div>
        </div>
      </section>
      <HomeArtSection variant="services">
        <section className="fwm-detail-section wrap">
          <span className="eyebrow">
            <i /> WHAT WE DO FOR YOU
          </span>
          <div className="fwm-detail-heading">
            <h2>{detail.headline}</h2>
            <p>
              {service.description} Explore the capabilities we can bring to
              your project.
            </p>
          </div>
          <div className="fwm-detail-cards">
            {service.items.map((item, i) => {
              const Icon = icons[i % icons.length];
              return (
                <motion.article
                  key={item}
                  className="fwm-detail-card"
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: reduced ? 0 : i * 0.13,
                    ease,
                  }}
                >
                  <div className="fwm-detail-card-top">
                    <Icon size={28} strokeWidth={1.5} />
                    <span>0{i + 1}</span>
                  </div>
                  <h3>{item}</h3>
                  <p>{detail.details[i]}</p>
                </motion.article>
              );
            })}
          </div>
        </section>
      </HomeArtSection>
      {projects.length > 0 && (
        <section className="fwm-detail-work">
          <div className="wrap">
            <span className="fwm-detail-kicker">EXPLORE OUR PORTFOLIO</span>
            <div className="fwm-detail-heading">
              <h2>Work with a purpose.</h2>
              <Link href="/work" className="fwm-detail-back">
                All work <ArrowUpRight size={18} />
              </Link>
            </div>
            <div className="fwm-detail-projects">
              {projects.map((p, i) => (
                <motion.div
                  key={p.slug}
                  className="fwm-detail-project-reveal"
                  initial={
                    reduced
                      ? false
                      : { opacity: 0, x: i % 2 === 0 ? -32 : 32, y: 12 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reduced ? 0 : 0.95,
                    delay: reduced ? 0 : i * 0.12,
                    ease,
                  }}
                >
                  <Link
                    href={projectWebsite(p.slug) ?? "/work"}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={p.slug}
                    className="fwm-detail-project"
                  >
                    <img
                      src={p.image}
                      alt={`${p.title} portfolio artwork`}
                      loading="lazy"
                    />
                    <span>
                      {p.title}
                      <ArrowUpRight size={20} />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
      {children}
      <section className="fwm-detail-section wrap">
        <span className="eyebrow">
          <i /> CONNECTED CAPABILITIES
        </span>
        <h2>Explore more services.</h2>
        <div className="fwm-detail-related">
          {related.map((s) => (
            <Link href={`/services/${s.slug}`} key={s.slug}>
              <span>
                <strong>{s.title}</strong>
                <small>{s.description}</small>
              </span>
              <ArrowUpRight size={23} />
            </Link>
          ))}
        </div>
      </section>
      {/* <section className="fwm-detail-closing">
        <div className="wrap">
          <div>
            <span className="fwm-detail-kicker">LET'S WORK TOGETHER</span>
            <h2>Ready to take the next step?</h2>
          </div>
          <CTA>Start a conversation</CTA>
        </div>
      </section> */}
    </div>
  );
}
