"use client";
import { useState, useRef, useEffect } from "react";
import {
  motion,
  useReducedMotion,
  AnimatePresence,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  PenTool,
  MonitorCog,
  ChartNoAxesCombined,
  Video,
  Presentation,
  Users,
  Code,
  ShoppingCart,
  Layout,
  Box,
  Search,
  Compass,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { CTA, Reveal, Photo } from "./ui";
import { services, projects } from "@/lib/data";

const categories = [
  {
    title: "Strategy & Brand",
    description: "Build with purpose.",
    photo: "strategy.jpg",
    slugs: ["strategy", "branding"],
  },
  {
    title: "Web & Technology",
    description: "Build digital experiences that work.",
    photo: "website-development.jpg",
    slugs: ["web-development", "ecommerce", "technology"],
  },
  {
    title: "Digital Marketing",
    description: "Connect with the right audience.",
    photo: "digital-marketing.jpg",
    slugs: [
      "digital-marketing",
      "seo",
      "social-media",
      "performance-marketing",
    ],
  },
  {
    title: "Media & Production",
    description: "Tell stories worth watching.",
    photo: "film-video.jpg",
    slugs: ["media-production"],
  },
  {
    title: "Offline Media",
    description: "Make an impact beyond the screen.",
    photo: "outdoor-hoardings.jpg",
    slugs: ["offline-media"],
  },
];
const eyebrows = [
  "BRAND DIRECTION",
  "DIGITAL SYSTEMS",
  "BUSINESS GROWTH",
  "CREATIVE STORIES",
  "BEYOND DIGITAL",
];
const serviceIcons = [
  PenTool,
  MonitorCog,
  ChartNoAxesCombined,
  Video,
  Presentation,
];
const capabilityIcons = [Code, Layout, Box, ShoppingCart];
export function HomeServices() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const selected = categories[active];
  const links = selected.slugs.flatMap((slug) =>
    services
      .filter((s) => s.slug === slug)
      .flatMap((s) =>
        active >= 3
          ? s.items.map((item) => ({ title: item, slug }))
          : [{ title: s.title, slug }],
      ),
  );
  if (active === 1)
    links.splice(1, 0, { title: "UI / UX Design", slug: "web-development" });
  return (
    <section
      className="section capability-showcase"
      aria-labelledby="capability-heading"
    >
      <div className="wrap capability-wrap">
        <Reveal className="capability-heading">
          <div>
            <span className="eyebrow">WHAT WE DO</span>
            <h2 id="capability-heading">
              Different disciplines.
              <br />
              <em>One direction.</em>
            </h2>
            <p>Five connected capabilities. One focused team.</p>
          </div>
          <CTA href="/services">Explore all services</CTA>
        </Reveal>
        <div className="capability-layout">
          <div
            className="capability-menu"
            role="group"
            aria-label="Explore capabilities"
          >
            {categories.map((category, i) => {
              const Icon = serviceIcons[i];
              return (
                <motion.button
                  key={category.title}
                  type="button"
                  className={
                    "capability-option" + (active === i ? " is-active" : "")
                  }
                  aria-pressed={active === i}
                  aria-controls="capability-panel"
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setActive(i);
                  }}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  initial={reduce ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reduce ? 0 : 0.55,
                    delay: reduce ? 0 : i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="capability-icon">
                    <Icon size={25} strokeWidth={1.65} />
                  </span>
                  <span className="capability-number">0{i + 1}</span>
                  <span className="capability-option-copy">
                    <strong>{category.title}</strong>
                    <small>{category.description}</small>
                  </span>
                  <span className="capability-arrow">
                    <ArrowRight size={19} />
                  </span>
                </motion.button>
              );
            })}
          </div>
          <div className="capability-main">
            <Reveal className="capability-panel">
              <div className="capability-image" aria-hidden="true">
                {categories.map((category, i) => (
                  <motion.img
                    key={category.photo}
                    src={"/images/services/" + category.photo}
                    alt=""
                    initial={false}
                    animate={{
                      opacity: active === i ? 1 : 0,
                      clipPath:
                        active === i ? "inset(0 0 0 0)" : "inset(0 0 0 100%)",
                      x: reduce ? 0 : active === i ? 0 : 24,
                    }}
                    transition={{
                      duration: reduce ? 0 : 0.65,
                      ease: [0.22, 1, 0.36, 1],
                      opacity: {
                        duration: reduce ? 0 : 0.3,
                        delay: active === i ? 0 : 0.35,
                      },
                    }}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.visibility = "hidden";
                    }}
                  />
                ))}
                <span className="capability-image-line" />
              </div>
              <div
                id="capability-panel"
                className="capability-detail"
                aria-live="polite"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: reduce ? 0 : 0.2 }}
                  >
                    <div className="capability-detail-top">
                      <div>
                        <span className="capability-label">
                          0{active + 1} / {eyebrows[active]}
                        </span>
                        <h3>{selected.title}</h3>
                        <p>{selected.description}</p>
                      </div>
                      <Link
                        className="capability-detail-arrow"
                        href={"/services/" + selected.slugs[0]}
                        aria-label={"Explore " + selected.title}
                      >
                        <ArrowUpRight size={27} />
                      </Link>
                    </div>
                    <div
                      className="capability-links"
                      style={
                        {
                          "--cap-count": Math.min(links.length, 4),
                        } as React.CSSProperties
                      }
                    >
                      {links.map((item, i) => {
                        const Icon =
                          capabilityIcons[i % capabilityIcons.length];
                        return (
                          <Link
                            key={item.title}
                            href={"/services/" + item.slug}
                          >
                            <Icon size={23} strokeWidth={1.6} />
                            <span>{item.title}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
            <Reveal>
              <Link className="capability-contact" href="/contact">
                <span className="capability-icon">
                  <Users size={27} />
                </span>
                <span>
                  <small>ONE CONNECTED TEAM</small>
                  <strong>
                    Have a project in mind? <em>Let's talk.</em>
                  </strong>
                </span>
                <span className="capability-contact-arrow">
                  <ArrowUpRight size={25} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const workLabels = [
  ["Brand Systems", "Branding & Identity"],
  ["Brand Systems", "Branding & Identity"],
  ["Brand Systems", "Digital Marketing"],
  ["Brand Systems", "Strategy"],
  ["Calendar", "Print & Packaging"],
  ["Poster & Dangler", "Outdoor & Hoardings"],
  ["Flyer & Invitation Card", "Brochures & Flyers"],
  ["Exhibition Stall", "Branding & Identity"],
  ["Packaging", "Print & Packaging"],
];
function WorkWords({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <span className="work-words" aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden="true" className="work-word-mask">
          <span
            style={
              {
                "--word-delay": `${0.46 + (offset + i) * 0.075}s`,
              } as React.CSSProperties
            }
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}
export function HomeWork() {
  return (
    <section className="section refined-work live-inspired-work">
      <div className="wrap">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">SELECTED WORK</span>
            <h2>
              Work That Had A <em>Purpose.</em>
            </h2>
            <p>
              A selection of work across brand, digital, technology and media.
            </p>
          </div>
          <CTA href="/work">View portfolio</CTA>
        </Reveal>
        <div className="refined-work-grid masonry-work-grid">
          {projects.map((p, i) => (
            <Reveal
              key={p.slug}
              className={`masonry-work-item masonry-work-item-${i + 1}`}
            >
              <Link
                href={"/work/" + p.slug}
                className="refined-project"
                aria-label={`View ${p.title}: ${workLabels[i]?.join(", ") ?? p.category}`}
              >
                <div className="refined-project-image">
                  <Photo src={p.image} alt={p.title + " portfolio artwork"} />
                  <div className="work-hover-overlay" />
                  <div className="work-hover-copy">
                    <small>
                      <WorkWords text={workLabels[i]?.[0] ?? p.category} />
                    </small>
                    <h3>
                      <WorkWords text={p.title} offset={3} />
                    </h3>
                    <p>
                      <WorkWords
                        text={workLabels[i]?.[1] ?? p.category}
                        offset={3 + p.title.split(" ").length}
                      />
                    </p>
                  </div>
                  <span className="refined-project-arrow">
                    <ArrowUpRight size={21} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const approach = [
  {
    title: "Discover",
    description: "Research & insights",
    detail: "Understand the business, the audience and the challenge.",
    icon: Search,
    color: "#dcebd5",
    ink: "#18371c",
    points: "250,20 350,120 250,220 150,120",
    x: 250,
    y: 120,
    dx: 0,
    dy: -24,
  },
  {
    title: "Define",
    description: "Strategy & direction",
    detail: "Establish a direction and agree on the objectives.",
    icon: Compass,
    color: "#b9d8ab",
    ink: "#18371c",
    points: "350,120 450,220 350,320 250,220",
    x: 350,
    y: 220,
    dx: 24,
    dy: 0,
  },
  {
    title: "Create",
    description: "Design & execution",
    detail: "Bring the plan to life across the relevant channels.",
    icon: Sparkles,
    color: "#329b20",
    ink: "#fff",
    points: "250,220 350,320 250,420 150,320",
    x: 250,
    y: 320,
    dx: 0,
    dy: 24,
  },
  {
    title: "Refine",
    description: "Measure & improve",
    detail: "Review the work, learn and improve.",
    icon: TrendingUp,
    color: "#245c2a",
    ink: "#fff",
    points: "150,120 250,220 150,320 50,220",
    x: 150,
    y: 220,
    dx: -24,
    dy: 0,
  },
];
export function HomeApproach() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const [formed, setFormed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [manual, setManual] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.25 });
  const openedAt = useRef(0);
  useEffect(() => {
    if (!inView || formed) return;
    const timer = window.setTimeout(() => setFormed(true), reduce ? 0 : 3100);
    return () => window.clearTimeout(timer);
  }, [inView, formed, reduce]);
  useEffect(() => {
    if (!formed || !inView || paused || interacting || reduce) return;
    const timer = window.setTimeout(
      () =>
        setActive((previous) => {
          if (previous === null) {
            openedAt.current = Date.now();
            return 0;
          }
          return (previous + 1) % approach.length;
        }),
      active === null ? 150 : 4300,
    );
    return () => window.clearTimeout(timer);
  }, [formed, inView, paused, interacting, reduce, active, manual]);
  const select = (i: number, fromPointer = false) => {
    if (fromPointer && active !== null && Date.now() - openedAt.current < 1100)
      return;
    if (active === null) openedAt.current = Date.now();
    setActive(i);
    setManual((n) => n + 1);
  };
  const selected = active === null ? null : approach[active];
  return (
    <section className="section refined-approach">
      <div className="wrap">
        <Reveal className="refined-approach-head">
          <span className="eyebrow">OUR APPROACH</span>
          <h2>
            From insight to <em>impact.</em>
          </h2>
          <p>
            A connected process, from the first conversation to continuous
            improvement.
          </p>
        </Reveal>
        <div
          ref={stageRef}
          className={
            "approach-interaction" + (active !== null ? " is-open" : "")
          }
        >
          <motion.div
            className="combined-approach"
            initial={reduce ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: reduce ? 0 : 0.65 } },
            }}
          >
            <svg
              className="combined-diamond"
              viewBox="35 5 430 430"
              aria-label="Four connected stages of our approach"
              role="group"
            >
              {approach.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.g
                    key={s.title}
                    className={
                      "combined-segment" + (active === i ? " is-active" : "")
                    }
                    role="button"
                    tabIndex={0}
                    aria-label={s.title + ": " + s.detail}
                    aria-pressed={active === i}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") {
                        setInteracting(true);
                        select(i, true);
                      }
                    }}
                    onPointerLeave={() => setInteracting(false)}
                    onPointerMove={(e) => {
                      if (e.pointerType === "mouse" && active !== i)
                        select(i, true);
                    }}
                    onFocus={() => {
                      setInteracting(true);
                      select(i);
                    }}
                    onBlur={() => setInteracting(false)}
                    onClick={() => select(i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        select(i);
                      }
                    }}
                    variants={{
                      hidden: { opacity: 0, x: s.dx, y: s.dy, scale: 0.94 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        y: 0,
                        scale: 1,
                        transition: {
                          duration: reduce ? 0 : 0.85,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }}
                    style={{ transformOrigin: `${s.x}px ${s.y}px` }}
                  >
                    <polygon
                      points={s.points}
                      fill={s.color}
                      stroke="#f8faf7"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <g fill={s.ink} textAnchor="middle" pointerEvents="none">
                      <Icon
                        x={s.x - 11}
                        y={s.y - 38}
                        width={22}
                        height={22}
                        strokeWidth={1.5}
                        color={s.ink}
                      />
                      <text x={s.x} y={s.y + 5} fontSize="20" fontWeight="700">
                        {s.title}
                      </text>
                      <text x={s.x} y={s.y + 23} fontSize="10.5">
                        {s.description}
                      </text>
                    </g>
                  </motion.g>
                );
              })}
              <motion.g
                pointerEvents="none"
                variants={{
                  hidden: { opacity: 0, scale: 0.5 },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    transition: { duration: reduce ? 0 : 0.65 },
                  },
                }}
                style={{ transformOrigin: "250px 220px" }}
              >
                <rect
                  x="234"
                  y="204"
                  width="32"
                  height="32"
                  rx="4"
                  fill="white"
                  transform="rotate(45 250 220)"
                />
                <text
                  x="250"
                  y="227"
                  fill="#329b20"
                  fontSize="21"
                  fontWeight="800"
                  textAnchor="middle"
                >
                  F.
                </text>
              </motion.g>
            </svg>
          </motion.div>
          <div className="approach-detail-slot" aria-live="polite">
            <AnimatePresence mode="wait">
              {selected && active !== null && (
                <motion.div
                  className="approach-detail-panel"
                  key={selected.title}
                  initial={reduce ? false : { opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{
                    duration: reduce ? 0 : 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="approach-detail-index">
                    0{active + 1} / 04
                  </span>
                  <selected.icon size={42} strokeWidth={1.4} />
                  <h3>
                    {selected.title}
                    <em>.</em>
                  </h3>
                  <h4>{selected.description}</h4>
                  <p>{selected.detail}</p>
                  <div className="approach-detail-progress" aria-hidden="true">
                    {approach.map((stage, i) => (
                      <i
                        key={stage.title}
                        className={i === active ? "is-current" : ""}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <p className="approach-hint">
          {active === null
            ? "Explore each stage — hover or tap a segment."
            : "Hover or tap any stage to explore at your own pace."}
        </p>
        <button
          type="button"
          className="approach-play"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
        >
          {paused ? "Resume automatic playback" : "Pause automatic playback"}
        </button>
      </div>
    </section>
  );
}

// Section-local scroll progress draws a connected family of decorative curves.
const homeArtPaths = {
  about: [
    "M-120 590 C230 720 400 530 610 250 S1100 -110 1540 130",
    "M-90 650 C270 790 460 610 700 310 S1170 -50 1530 210",
  ],
  services: [
    "M-110 760 C220 420 720 920 1070 320 S1440 -40 1570 70",
    "M-90 820 C260 490 770 980 1140 390 S1470 20 1600 130",
  ],
  work: [
    "M-120 120 C270 -120 410 570 750 500 S1190 80 1540 420",
    "M-100 180 C280 -60 440 630 790 570 S1230 150 1560 490",
  ],
  approach: [
    "M-120 640 C180 810 310 260 650 310 S1130 740 1530 100",
    "M-100 700 C230 850 350 320 700 370 S1170 800 1560 160",
  ],
};
export function HomeArtSection({
  variant,
  children,
}: {
  variant: keyof typeof homeArtPaths;
  children: React.ReactNode;
}) {
  const target = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start 95%", "end 45%"],
  });
  const first = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const second = useTransform(scrollYProgress, [0.1, 0.95], [0, 1]);
  return (
    <div ref={target} className={`home-art-section home-art-${variant}`}>
      <svg
        className="home-scroll-art"
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        {homeArtPaths[variant].map((d, i) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={i === 0 ? 1.5 : 1}
            vectorEffect="non-scaling-stroke"
            style={
              reduce ? undefined : { pathLength: i === 0 ? first : second }
            }
          />
        ))}
      </svg>
      {children}
    </div>
  );
}
