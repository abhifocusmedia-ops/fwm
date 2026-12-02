"use client";
import { useState } from "react";
import Link from "next/link";
import { projectWebsite } from "@/lib/project-websites";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CTA, Photo } from "./ui";
import { HomeArtSection } from "./home-refined";
import { projects } from "@/lib/data";
import type { CSSProperties } from "react";
const filters = ["All", "Branding", "Digital", "Offline"];
function Words({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <span className="work-words" aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden="true" className="work-word-mask">
          <span
            style={
              {
                "--word-delay": `${0.46 + (offset + i) * 0.075}s`,
              } as CSSProperties
            }
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}
export function WorkShowcase() {
  const [filter, setFilter] = useState("All");
  const reduced = useReducedMotion();
  const visible = projects.filter(
    (p) => filter === "All" || p.category === filter,
  );
  return (
    <div className="fwm-work-page">
      <section className="fwm-work-hero">
        <div className="wrap fwm-work-hero-grid">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.85 }}
          >
            <span className="fwm-work-kicker">
              OUR WORK / SELECTED PORTFOLIO
            </span>
            <h1>
              Work That Had A <em>Purpose.</em>
            </h1>
            <p>Explore our work across brand, digital, technology and media.</p>
            <CTA href="#work-gallery">Explore our work</CTA>
          </motion.div>
          <div className="fwm-work-hero-visual">
            <motion.div
              className="fwm-work-hero-note"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: reduced ? 0 : 0.35 }}
            >
              <span>SELECTED PROJECTS</span>
              <strong>{String(projects.length).padStart(2, "0")}</strong>
              <span>BRAND · DIGITAL · MEDIA</span>
            </motion.div>
          </div>
        </div>
      </section>
      <HomeArtSection variant="work">
        <section
          id="work-gallery"
          className="section refined-work live-inspired-work fwm-work-gallery"
        >
          <div className="wrap">
            <div className="fwm-work-toolbar">
              <div>
                <span className="eyebrow">SELECTED PROJECTS</span>
                <h2>Ideas made visible.</h2>
              </div>
              <div
                className="fwm-work-filters"
                role="group"
                aria-label="Filter projects"
              >
                {filters.map((f) => (
                  <button
                    type="button"
                    key={f}
                    aria-pressed={f === filter}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <p className="fwm-work-count" role="status">
              {visible.length} {visible.length === 1 ? "project" : "projects"}
            </p>
            <div
              className={
                filter === "All"
                  ? "refined-work-grid masonry-work-grid"
                  : "refined-work-grid fwm-work-filtered"
              }
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((p) => (
                  <motion.div
                    layout={!reduced}
                    key={p.slug}
                    className={`masonry-work-item ${filter === "All" ? `masonry-work-item-${projects.indexOf(p) + 1}` : ""}`}
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.4 }}
                  >
                    <Link
                      href={projectWebsite(p.slug) ?? "/work"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="refined-project"
                      aria-label={`Visit ${p.title} website (opens in a new tab)`}
                    >
                      <div className="refined-project-image">
                        <Photo
                          src={p.image}
                          alt={`${p.title} portfolio artwork`}
                        />
                        <div className="work-hover-overlay" />
                        <div className="work-hover-copy">
                          <small>
                            <Words text={p.category} />
                          </small>
                          <h3>
                            <Words
                              text={p.title}
                              offset={p.category.split(" ").length}
                            />
                          </h3>
                        </div>
                        <span className="refined-project-arrow">
                          <ArrowUpRight size={21} />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </HomeArtSection>
      <section className="fwm-work-closing">
        <div className="wrap">
          <div>
            <span className="fwm-work-kicker">LET’S WORK TOGETHER</span>
            <h2>Have a project in mind?</h2>
          </div>
          <CTA>Start a conversation</CTA>
        </div>
      </section>
    </div>
  );
}
