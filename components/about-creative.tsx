"use client";
import type { ReactNode } from "react";
import { useState, useRef, useEffect, useId } from "react";
import {
  motion,
  useReducedMotion,
  useInView,
  AnimatePresence,
} from "framer-motion";
import {
  PenTool,
  MonitorCog,
  ChartNoAxesCombined,
  Video,
  Presentation,
  ArrowUpRight,
} from "lucide-react";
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

// function AboutStatement() {
//   const ref = useRef<HTMLParagraphElement>(null);
//   const visible = useInView(ref, { once: true, amount: 0.2 });
//   const reduced = useReducedMotion();
//   let index = 0;
//   return (
//     <p
//       ref={ref}
//       aria-label={statement}
//       className={`fwm-about-statement${visible || reduced ? " is-visible" : ""}${reduced ? " is-static" : ""}`}
//     >
//       <span aria-hidden="true">
//         {statement.split(" ").map((word, wordIndex) => {
//           const start = index;
//           index += word.length + 1;
//           return (
//             <span key={wordIndex} className="fwm-about-typing-word">
//               {Array.from(word).map((letter, letterIndex) => (
//                 <span
//                   key={letterIndex}
//                   className={`fwm-about-typing-letter ${
//                     (start >= statement.indexOf("disconnected services.") &&
//                       start <
//                         statement.indexOf("disconnected services.") +
//                           "disconnected services.".length) ||
//                     start >= statement.indexOf("clear goal.")
//                       ? "is-highlight"
//                       : ""
//                   }`}
//                   style={
//                     {
//                       "--letter-delay": `${(start + letterIndex) * 18}ms`,
//                     } as CSSProperties
//                   }
//                 >
//                   {letter === " " ? "\u00A0" : letter}
//                 </span>
//               ))}{" "}
//             </span>
//           );
//         })}
//       </span>
//     </p>
//   );
// }

const pentagonIcons = [
  PenTool,
  MonitorCog,
  ChartNoAxesCombined,
  Video,
  Presentation,
];

const pentagonLabels = [
  ["STRATEGY", "& BRAND"],
  ["WEB &", "TECHNOLOGY"],
  ["DIGITAL", "MARKETING"],
  ["MEDIA &", "PRODUCTION"],
  ["OFFLINE", "MEDIA"],
];

// Temporary content — we can update this later.
const pentagonDetails = [
  {
    subtitle: "Clarity, strategy and direction.",
    description:
      "Bringing strategy and brand thinking together to establish a clear direction and a distinctive identity.",
  },
  {
    subtitle: "Design meets technology.",
    description:
      "Bringing web and technology together to create connected, functional and meaningful digital experiences.",
  },
  {
    subtitle: "Connecting brands and audiences.",
    description:
      "Bringing digital marketing and communication together to reach the right audiences across relevant channels.",
  },
  {
    subtitle: "Ideas brought to life.",
    description:
      "Bringing media and production together to communicate ideas through purposeful visual storytelling.",
  },
  {
    subtitle: "Impact beyond the screen.",
    description:
      "Bringing offline media and creative communication together to build a consistent brand presence.",
  },
];

const pentagonCenter = 260;

function pentagonPoint(radius: number, angle: number) {
  const rad = (angle * Math.PI) / 180;

  return {
    x: pentagonCenter + radius * Math.cos(rad),
    y: pentagonCenter + radius * Math.sin(rad),
  };
}

function AboutPentagon() {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");

  const inView = useInView(stageRef, {
    once: true,
    amount: 0.75,
  });

  const [opened, setOpened] = useState(false);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const SelectedIcon = pentagonIcons[active];

  useEffect(() => {
    if (!inView) return;

    const timer = window.setTimeout(() => setOpened(true), reduced ? 0 : 2400);
    return () => window.clearTimeout(timer);
  }, [inView, reduced]);

  // Automatically rotate through the five capabilities.
  useEffect(() => {
    if (!opened || hovered || focused || reduced) return;

    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % capabilities.length);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [opened, active, hovered, focused, reduced]);

  const select = (index: number) => {
    setActive(index);
  };

  return (
    <div
      ref={stageRef}
      className={`about-pentagon-stage ${opened || reduced ? "is-open" : ""}`}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) {
          setFocused(true);
        }
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
    >
      <div
        className="about-pentagon-visual"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <motion.svg
          className="about-pentagon-svg"
          viewBox="0 0 520 520"
          role="group"
          aria-label="Five connected capabilities"
          initial="hidden"
          animate={inView || reduced ? "visible" : "hidden"}
          variants={{
            hidden: {},
            visible: {
              transition: {
                delayChildren: reduced ? 0 : 0.25,
                staggerChildren: reduced ? 0 : 0.25,
              },
            },
          }}
        >
          {capabilities.map(([title], i) => {
            const Icon = pentagonIcons[i];

            const startAngle = -90 + i * 72;
            const endAngle = startAngle + 72;
            const middleAngle = startAngle + 36;

            const outerStart = pentagonPoint(225, startAngle);
            const outerEnd = pentagonPoint(225, endAngle);

            const innerStart = pentagonPoint(67, startAngle);
            const innerEnd = pentagonPoint(67, endAngle);

            const label = pentagonPoint(
              i === 1 || i === 3 ? 116 : 132,
              middleAngle,
            );

            const offset = pentagonPoint(14, middleAngle);

            const points = [outerStart, outerEnd, innerEnd, innerStart]
              .map((p) => `${p.x},${p.y}`)
              .join(" ");

            const clipId = `${uid}-segment-${i}`;

            return (
              <motion.g
                key={title}
                className="about-pentagon-segment"
                role="button"
                tabIndex={0}
                aria-label={title}
                aria-pressed={active === i}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") {
                    select(i);
                  }
                }}
                onFocus={() => select(i)}
                onClick={() => select(i)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    select(i);
                  }
                }}
                variants={{
                  hidden: {
                    opacity: 0,
                    x: offset.x - pentagonCenter,
                    y: offset.y - pentagonCenter,
                  },
                  visible: {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    transition: {
                      duration: reduced ? 0 : 0.65,
                      ease,
                    },
                  },
                }}
              >
                <defs>
                  <clipPath id={clipId}>
                    <polygon points={points} />
                  </clipPath>
                </defs>

                {/* White segment */}
                <polygon points={points} fill="#ffffff" />

                {/* Bottom-to-top hover overlay */}
                <g clipPath={`url(#${clipId})`} pointerEvents="none">
                  <motion.rect
                    x="0"
                    y="0"
                    width="520"
                    height="520"
                    fill="#dcefd5"
                    initial={false}
                   animate={{
  y: active === i ? 0 : 520,
}}
                    transition={{
                      duration: reduced ? 0 : 0.5,
                      ease,
                    }}
                  />
                </g>

                {/* Border above the overlay */}
                <polygon
                  points={points}
                  fill="none"
                  stroke={active === i ? "#50b032" : "#bdbdb9"}
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                  pointerEvents="none"
                />

                {/* Icon and existing heading */}
                {/* Icon and existing heading */}
                <g
                  transform={`translate(${label.x}, ${label.y})`}
                  fill="#21211e"
                  textAnchor="middle"
                  pointerEvents="none"
                >
                  <Icon
                    x={-16}
                    y={-35}
                    width={32}
                    height={32}
                    strokeWidth={1.5}
                    color="#21211e"
                  />

                  <text
                    y={15}
                    className="about-pentagon-label"
                    style={{
                      fontSize: i === 1 || i === 3 ? "12px" : "14px",
                      letterSpacing: i === 1 || i === 3 ? "0px" : "0.25px",
                    }}
                  >
                    <tspan x="0">{pentagonLabels[i][0]}</tspan>

                    <tspan x="0" dy="19">
                      {pentagonLabels[i][1]}
                    </tspan>
                  </text>
                </g>
              </motion.g>
            );
          })}

          {/* Central brand pentagon */}
          {/* Central brand pentagon */}
          <motion.g
            pointerEvents="none"
            variants={{
              hidden: {
                opacity: 0,
                scale: 0.9,
              },
              visible: {
                opacity: 1,
                scale: 1,
                transition: {
                  duration: reduced ? 0 : 0.5,
                  ease,
                },
              },
            }}
            style={{
              transformOrigin: "260px 260px",
            }}
          >
            <polygon
              points={Array.from({ length: 5 }, (_, i) => {
                const p = pentagonPoint(67, -90 + i * 72);
                return `${p.x},${p.y}`;
              }).join(" ")}
              fill="#50b032"
              stroke="#50b032"
              strokeWidth="1.4"
            />

            <image
              href="/logo.svg"
              x="225"
              y="228"
              width="86"
              height="64"
              preserveAspectRatio="xMidYMid meet"
              className="about-pentagon-brand-logo"
            />
          </motion.g>
        </motion.svg>
      </div>

      {/* Right-side content */}
      <div className="about-pentagon-detail-slot">
        {(opened || reduced) && (
          <motion.div
            className="about-pentagon-detail"
            initial={reduced ? false : { opacity: 0, x: 24 }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: reduced ? 0 : 0.6,
              delay: reduced ? 0 : 0.45,
              ease,
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                className="about-pentagon-detail-copy"
                initial={reduced ? false : { opacity: 0, y: 15 }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: reduced ? 0 : -10,
                }}
                transition={{
                  duration: reduced ? 0 : 0.25,
                  ease,
                }}
              >
                <span className="about-pentagon-index">0{active + 1} / 05</span>

                <SelectedIcon
                  className="about-pentagon-detail-icon"
                  size={44}
                  strokeWidth={1.5}
                />

                <h3>
                  {capabilities[active][0]}
                  <em>.</em>
                </h3>

                <h4>{pentagonDetails[active].subtitle}</h4>

                <p>{pentagonDetails[active].description}</p>

                <Link
                  href={capabilities[active][1]}
                  className="about-pentagon-link"
                >
                  Explore capability
                  <ArrowUpRight size={18} />
                </Link>
              </motion.div>
            </AnimatePresence>

            <div className="about-pentagon-progress" aria-hidden="true">
              {capabilities.map(([title], i) => (
                <span
                  key={title}
                  className={active === i ? "is-current" : ""}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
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
              A creative, digital and advertising agency in Hyderabad, and a
              unit of Green FMC Advertising Firm.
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

      {/* <section
        className="fwm-about-statement-section"
        aria-label="Our agency approach"
      >
        <div className="wrap">
          <AboutStatement />
        </div>
      </section> */}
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
                To bring strategy, design and technology together to shape
                distinctive brands that communicate with clarity and purpose.
              </p>
            </Enter>
            <Enter className="fwm-about-value" delay={0.24}>
              <span className="fwm-about-kicker">OUR MISSION</span>
              <h3>Connected thinking. Purposeful Execution.</h3>
              <p>
                To understand each business, identify its potential and deliver
                integrated creative, digital and advertising solutions that
                build stronger brands.
              </p>
            </Enter>
          </div>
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

      {/* <section className="fwm-about-values">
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
      </section> */}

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

          <AboutPentagon />
        </div>
      </section>
    </div>
  );
}
