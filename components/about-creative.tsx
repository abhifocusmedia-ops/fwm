"use client";
import { useRef, type ReactNode, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Link from "next/link";

const capabilities = [
  ["STRATEGY & BRAND", "/services/strategy"],
  ["WEB & TECHNOLOGY", "/services/web-development"],
  ["DIGITAL MARKETING", "/services/digital-marketing"],
  ["MEDIA & PRODUCTION", "/services/media-production"],
  ["OFFLINE MEDIA", "/services/offline-media"],
];

const philosophy = [
  [
    "Clarity Before Creativity.",
    "We begin by understanding your business, defining its priorities and establishing a clear direction for everything that follows.",
  ],
  [
    "One Vision Across Every Discipline.",
    "We bring different areas of expertise under one creative direction, ensuring every brand interaction feels connected and consistent.",
  ],
  [
    " Consistency in Every Detail.",
    "Every brand interaction contributes to its perception. We maintain the same level of quality and attention across every medium and experience.",
  ],
];

const ease = [0.22, 1, 0.36, 1] as const;
function Enter({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={
        reduced
          ? { opacity: 1, y: 0 }
          : {
              opacity: [0.35, 1],
              y: [24, 0],
            }
      }
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reduced ? 0 : 0.85,
        delay: reduced ? 0 : delay,
        ease,
      }}
    >
      {children}
    </motion.div>
  );
}
// Keep the complete paragraph in the layout so typing never shifts the page.
const statementLead = "Great brands need more than disconnected services. ";
const statement =
  statementLead +
  " We bring strategy, design, technology, marketing and media together, with every decision tied to a clear goal.";

function AboutStatement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  let index = 0;
  return (
    <p
      ref={ref}
      aria-label={statement}
      className={`fwm-about-statement${visible || reduced ? " is-visible" : ""}${reduced ? " is-static" : ""}`}
    >
      <span aria-hidden="true">
        {statement.split(" ").map((word, wordIndex) => {
          const start = index;
          index += word.length + 1;
          return (
            <span key={wordIndex} className="fwm-about-typing-word">
              {Array.from(word).map((letter, letterIndex) => (
                <span
                  key={letterIndex}
                  className={`fwm-about-typing-letter ${
                    (start >= statement.indexOf("disconnected services.") &&
                      start <
                        statement.indexOf("disconnected services.") +
                          "disconnected services.".length) ||
                    start >= statement.indexOf("clear goal.")
                      ? "is-highlight"
                      : ""
                  }`}
                  style={
                    {
                      "--letter-delay": `${(start + letterIndex) * 18}ms`,
                    } as CSSProperties
                  }
                >
                  {letter === " " ? "\u00A0" : letter}
                </span>
              ))}{" "}
            </span>
          );
        })}
      </span>
    </p>
  );
}

export function AboutCreative() {
  const reduced = useReducedMotion();
  return (
    <div className="fwm-about fwm-about-reference">
      <section className="fwm-about-intro" aria-labelledby="fwm-about-title">
        <div className="wrap fwm-about-reference-hero">
          <div className="fwm-about-intro-copy">
            <motion.span
              className="fwm-about-reference-label"
              initial={reduced ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              About Focus Web Media
            </motion.span>

            <h1 id="fwm-about-title">
              <motion.span
                style={{ display: "block" }}
                initial={reduced ? false : { opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.85,
                  delay: reduced ? 0 : 0.15,
                  ease,
                }}
              >
                One team.
              </motion.span>

              <motion.span
                style={{ display: "block" }}
                initial={reduced ? false : { opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.85,
                  delay: reduced ? 0 : 0.3,
                  ease,
                }}
              >
                A Wider <em> Perspective.</em>
              </motion.span>
            </h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: reduced ? 0 : 0.45,
                ease,
              }}
            >
              A creative, digital and advertising agency in Hyderabad,
              and a unit of Green FMC Advertising Firm.
            </motion.p>
          </div>
          <Enter className="fwm-about-studio" delay={0.12}>
            <div className="fwm-about-studio-placeholder">
              <img
                src="/images/about-page.png"
                alt="Focus Web Media collaborative workspace"
                decoding="async"
              />
            </div>
          </Enter>
        </div>
      </section>

      <section
        className="fwm-about-statement-section"
        aria-label="Our agency approach"
      >
        <div className="wrap">
          <AboutStatement />
        </div>
      </section>

      <section
        className="fwm-about-philosophy"
        aria-labelledby="fwm-about-philosophy-title"
      >
        <div className="wrap">
          <Enter className="fwm-about-reference-heading">
            <span className="fwm-about-reference-label">Our philosophy</span>
            <h2 id="fwm-about-philosophy-title">
              Everything your
              <br />
              brand needs.
              <br />
              <em>One focused partner.</em>
            </h2>
          </Enter>
          <div className="fwm-about-philosophy-grid">
            {philosophy.map(([title, text], i) => (
              <motion.div
                key={title}
                className="fwm-about-philosophy-card"
                initial={false}
                whileInView={
                  reduced
                    ? { opacity: 1, y: 0 }
                    : {
                        opacity: [0.4, 1],
                        y: [35, 0],
                        scale: [0.97, 1],
                      }
                }
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
                transition={{
                  duration: reduced ? 0 : 0.85,
                  delay: reduced ? 0 : i * 0.15,
                  ease,
                }}
              >
                <small>0{i + 1}</small>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="fwm-about-values">
        <div className="wrap">
          <Enter>
            <span className="fwm-about-kicker">WHAT GUIDES US</span>
            <h2>
              Direction before <em>execution.</em>
            </h2>
          </Enter>
          <div className="fwm-about-values-grid">
            <Enter className="fwm-about-value" delay={0.12}>
              <span className="fwm-about-kicker">OUR VISION</span>
              <h3>Creativity with Direction.</h3>
              <p>
                To bring strategy, design and technology together to shape distinctive brands that communicate with clarity and purpose.
              </p>
            </Enter>
            <Enter className="fwm-about-value" delay={0.24}>
              <span className="fwm-about-kicker">OUR MISSION</span>
              <h3>Connected thinking. Purposeful Execution.</h3>
              <p>
                To understand each business, identify its potential and deliver integrated creative, digital and advertising solutions that build stronger brands.
              </p>
            </Enter>
          </div>
        </div>
      </section>

      <section
        className="fwm-about-connected"
        aria-labelledby="fwm-about-connected-title"
      >
        <div className="wrap">
          <Enter className="fwm-about-reference-heading">
            <span className="fwm-about-reference-label">
              What we bring together
            </span>
            <h2 id="fwm-about-connected-title">
              Five capabilities.
              <br />
              One brand experience.
            </h2>
          </Enter>
          <motion.div
            className="fwm-about-connected-diagram"
            initial={reduced ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <div className="fwm-about-connected-pills">
              {capabilities.map(([title, href], i) => (
                <motion.div
                  key={href}
                  className="fwm-about-connected-drop"
                  variants={{
                    hidden: { opacity: 0, y: -36 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{
                    duration: reduced ? 0 : 0.55,
                    delay: reduced ? 0 : i * 0.16,
                    ease,
                  }}
                >
                  <Link href={href} className="fwm-about-connected-pill">
                    {title}
                  </Link>
                </motion.div>
              ))}
            </div>
            <motion.span
              className="fwm-about-connected-line"
              aria-hidden="true"
              variants={{ hidden: { scaleY: 0 }, visible: { scaleY: 1 } }}
              transition={{
                duration: reduced ? 0 : 0.55,
                delay: reduced ? 0 : 1.22,
                ease,
              }}
            />
            <motion.span
              className="fwm-about-connected-brand"
              variants={{
                hidden: { opacity: 0, scale: 0.85 },
                visible: { opacity: 1, scale: 1 },
              }}
              transition={{
                duration: reduced ? 0 : 0.5,
                delay: reduced ? 0 : 1.77,
                ease,
              }}
            >
              Your brand
            </motion.span>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
