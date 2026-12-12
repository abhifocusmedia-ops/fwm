"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import {
  motion,
  animate,
  useInView,
  useReducedMotion,
  useTransform,
  useMotionValue,
  type MotionValue,
  type MotionStyle,
} from "framer-motion";
import type { ReactNode } from "react";
import { BrandCarousel } from "./home-creative";
import { projects } from "@/lib/data";
declare global {
  interface Window {
    __fwmHomeMounted?: boolean;
  }
}

const capabilities = [
  {
    title: "STRATEGY & BRAND",
    headline: "Give Your Brand Its Identity.",
    description:
      "From positioning and naming to visual identity, we build the foundations that define how a brand is seen and remembered.",
    slug: "strategy",
    project: "vikaas",
  },
  {
    title: "WEB & TECHNOLOGY",
    headline: "Build Beyond the Ordinary.",
    description:
      "We create digital platforms that bring together design, usability and technology to give brands a stronger online presence.",
    slug: "web-development",
    project: "gosalites",
  },
  {
    title: "DIGITAL MARKETING",
    headline: "Turn Attention Into Action.",
    description:
      "We connect strategy, search, content and advertising to put brands in front of the right people and move audiences to act.",
    slug: "digital-marketing",
    project: "sri-bhramara",
  },
  {
    title: "MEDIA & PRODUCTION",
    headline: "Make Your Brand Seen and Heard.",
    description:
      "From photography and films to video production, we create visual communication that captures attention and carries meaning.",
    slug: "media-production",
    project: "antera",
  },
  {
    title: "OFFLINE MEDIA",
    headline: "Take Your Message Into the World.",
    description:
      "We bring brand communication to life through print, outdoor advertising, event branding and physical media.",
    slug: "offline-media",
    project: "kits",
  },
];
const workInfo: Record<string, [string, string, string]> = {
  gosalites: [
    "Sri Gosalites Medical Academy",
    "Education",
    "Branding & identity · Website",
  ],
  kanaka: [
    "Kanaka Mahalakshmi Silks",
    "Retail & Fashion",
    "Logo design · Brand identity · Print collateral",
  ],
  vikaas: [
    "Vikaas Hospitals",
    "Healthcare",
    "Branding & identity · Print collateral",
  ],
  luxurio: ["Luxurio", "Real estate", "Brand identity · Digital marketing"],
  naredco: [
    "NAREDCO Property Show",
    "Real estate",
    "Event branding · Calendar · Print",
  ],
  antera: ["AnTeRa Bar & Grill", "Hospitality", "Strategy · Brand system"],
  "sri-bhramara": [
    "Sri Bhramara",
    "Real estate",
    "Posters & danglers · Outdoor · Social",
  ],
  khit: ["KHIT", "Education", "Flyer & invitation card · Brochures"],
  kits: ["KITS", "Education", "Exhibition stall · Branding"],
  sujana: ["Sujana Foundation", "Non-profit", "Campaign · Packaging"],
};

const heroSlides = [
  {
    label: "BRAND",
    prompt: "We shape powerful",
    emphasis: "BRAND",
    chips: ["Identity", "Logo Design", "Brand Kit"],
    image: "hero-branding.webp",
  },
  {
    label: "WEBSITES",
    prompt: "We craft digital",
    emphasis: "WEBSITE",
    chips: ["UI / UX", "Web Development", "Landing Pages"],
    image: "hero-web.webp",
  },
  {
    label: "GROWTH",
    prompt: "We accelerate",
    emphasis: "GROWTH",
    chips: ["SEO", "Advertising", "Strategy"],
    image: "hero-digital.webp",
  },
  {
    label: "SOCIAL MEDIA",
    prompt: "We influence through",
    emphasis: "SOCIAL MEDIA",
    chips: ["Content", "Reels", "Social Strategy"],
    image: "hero-social.webp",
  },
  {
    label: "FILMS",
    prompt: "We bring ideas to life through",
    emphasis: "FILMS",
    chips: ["Photography", "Video", "Production"],
    image: "hero-film.webp",
  },
  {
    label: "PRINT",
    prompt: "We make brands tangible through",
    emphasis: "PRINT",
    chips: ["Brochures", "Flyers", "Packaging"],
    image: "hero-print.webp",
  },
];

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Section-local motion: shared Reveal and inner pages stay untouched.
function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduce ? 0 : 0.65,
            delay: reduce ? 0 : delay,
            ease,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
function Heading({ id, children }: { id: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  return (
    <h2 ref={ref} id={id} className="eh-heading-mask">
      <motion.span
        initial={false}
        animate={
          inView && !reduce
            ? { y: [12, 0], opacity: [0.8, 1] }
            : { y: 0, opacity: 1 }
        }
        transition={{ duration: inView && !reduce ? 0.65 : 0, ease }}
      >
        {children}
      </motion.span>
    </h2>
  );
}
function ImageReveal({ slug }: { slug: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  return (
    <div ref={ref} className="eh-image-reveal">
      <motion.div
        style={{ width: "100%", height: "100%" }}
        initial={false}
        animate={
          inView && !reduce
            ? { clipPath: ["inset(100% 0 0 0)", "inset(0% 0 0 0)"] }
            : { clipPath: "inset(0% 0 0 0)" }
        }
        transition={{ duration: inView && !reduce ? 0.95 : 0, ease }}
      >
        <Artwork slug={slug} />
      </motion.div>
    </div>
  );
}

function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)!;
}
function Artwork({ slug }: { slug: string }) {
  const p = getProject(slug);
  return (
    <img
      src={slug === "luxurio" ? "/images/works/luxurio/luxurio.webp" : p.image}
      alt={`${workInfo[slug][0]} — portfolio artwork`}
      loading="lazy"
      decoding="async"
    />
  );
}
function Action({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <Link className={primary ? "eh-button" : "eh-link"} href={href}>
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}
function ProjectCard({ slug, index }: { slug: string; index: number }) {
  const [title, industry, service] = workInfo[slug];
  return (
    <Link className="eh-project" href={`/work/${slug}`}>
      <div className="eh-project-image">
        <ImageReveal slug={slug} />
      </div>
      <div className="eh-project-caption">
        <div>
          <small>
            {String(index + 1).padStart(2, "0")} — {industry}
          </small>
          <h3>{title}</h3>
          <p>{service}</p>
        </div>
        <ArrowUpRight size={23} aria-hidden="true" />
      </div>
    </Link>
  );
}
const process = [
  ["DISCOVER", "Get to the heart of the business, its audience and its needs."],
  [
    "STRATEGISE",
    "Find the right direction, define the approach and establish the creative vision.",
  ],
  [
    "CREATE",
    "Translate the vision into design, technology, content and communication.",
  ],
  [
    "DELIVER",
    "Bring every element together through coordinated execution and launch.",
  ],
  [
    "EVOLVE",
    "Review the results, identify opportunities and make every next step count.",
  ],
];
function ProcessStep({
  title,
  description,
  index,
  progress,
  reduce,
}: {
  title: string;
  description: string;
  index: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const start = index / 5;
  const end = (index + 1) / 5;

  const nodeOpacity = useTransform(progress, [start, start + 0.06], [0.4, 1]);

  const nodeScale = useTransform(progress, [start, start + 0.06], [0.85, 1]);

  const lineProgress = useTransform(progress, [start + 0.06, end], [0, 1]);

  return (
    <li className="eh-scroll-step">
      {index < 4 && (
        <div className="eh-scroll-track">
          <motion.div
            className="eh-scroll-line"
            style={
              {
                "--line-progress": reduce ? 1 : lineProgress,
              } as MotionStyle
            }
          />
        </div>
      )}

      <motion.div
        className="eh-scroll-node"
        style={{
          opacity: reduce ? 1 : nodeOpacity,
          scale: reduce ? 1 : nodeScale,
        }}
      >
        <span>0{index + 1}</span>
      </motion.div>

      <div className="eh-scroll-copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </li>
  );
}

function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const isInView = useInView(ref, {
    amount: 0.15,
  });

  const progress = useMotionValue(0);

  useEffect(() => {
    if (reduce) {
      progress.set(1);
      return;
    }

    if (!isInView) {
      progress.set(0);
      return;
    }

    progress.set(0);

    const animation = animate(progress, [0, 1, 1], {
      duration: 6,
      times: [0, 0.8, 1],
      ease: "linear",
      repeat: Infinity,
      repeatType: "loop",
    });

    return () => animation.stop();
  }, [isInView, reduce, progress]);

  return (
    <div ref={ref} className="eh-scroll-timeline">
      <ol className="eh-scroll-stages" aria-label="Our five-stage process">
        {process.map(([title, description], i) => (
          <ProcessStep
            key={title}
            title={title}
            description={description}
            index={i}
            progress={progress}
            reduce={Boolean(reduce)}
          />
        ))}
      </ol>
    </div>
  );
}

export function EditorialHome() {
  const reduceMotion = useReducedMotion();
  const [heroReady, setHeroReady] = useState(false);
  const [heroDelay, setHeroDelay] = useState(1.72);

  useEffect(() => {
    const visited = sessionStorage.getItem("fwm-home-visited");

    const firstVisit = !visited || !window.__fwmHomeMounted;

    setHeroDelay(firstVisit ? 1.72 : 0);

    window.__fwmHomeMounted = true;

    sessionStorage.setItem("fwm-home-visited", "true");

    setHeroReady(true);
  }, []);
  const [heroSlide, setHeroSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const id = window.setTimeout(
      () => setHeroSlide((n) => (n + 1) % heroSlides.length),
      3000,
    );

    return () => window.clearTimeout(id);
  }, [heroSlide, paused]);
  return (
    <div className="fwm-editorial-home">
      <section
        className={`eh-hero ${heroReady ? "is-ready" : ""}`}
        aria-labelledby="eh-title"
        style={
          {
            "--eh-delay": `${heroDelay}s`,
          } as React.CSSProperties
        }
      >
        <div className="wrap">
          <div className="eh-hero-intro">
            <div className="eh-hero-copyblock">
              <h1 id="eh-title">
                {["We Don't Just Build Businesses.", "We Build Brands."].map(
                  (line, i) => (
                    <span className="eh-mask" key={line}>
                      <span
                        style={{
                          animationDelay: `calc(var(--eh-delay) + ${i * 0.13}s)`,
                        }}
                      >
                        {line}
                      </span>
                    </span>
                  ),
                )}
              </h1>
              <div className="eh-hero-copy eh-hero-reveal">
                <p>
                  Focus Web Media brings strategy, branding, technology, digital
                  marketing and media together to create distinctive brands
                  through integrated thinking, creative direction and purposeful
                  execution.
                </p>
                <div className="eh-actions">
                  <Action primary href="/contact">
                    Start a project
                  </Action>
                  <Action href="/work">See Our Work</Action>
                </div>
              </div>
            </div>
            <div className="eh-hero-showcase eh-hero-reveal">
              <div
                className="eh-service-carousel"
                role="region"
                aria-label="Our services carousel"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onFocusCapture={() => setPaused(true)}
                onBlurCapture={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget))
                    setPaused(false);
                }}
              >
                <div className="eh-service-stage">
                  {heroSlides.map((slide, i) => {
                    return (
                      <div
                        key={slide.label}
                        className={
                          i === heroSlide
                            ? "eh-service-slide is-active"
                            : "eh-service-slide"
                        }
                        aria-hidden={i !== heroSlide}
                      >
                        <div className="eh-service-slide-copy">
                          <p>{slide.prompt}</p>
                          <h3>{slide.emphasis}</h3>
                        </div>
                        <div className="eh-service-visual">
                          <img
                            className="eh-character"
                            src={`/images/hero-carousel/${slide.image}`}
                            alt=""
                            width={900}
                            height={900}
                            decoding="async"
                          />
                        </div>
                        <div className="eh-service-chips">
                          {slide.chips.map((chip) => (
                            <span key={chip}>{chip}</span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="eh-service-dots">
                  {heroSlides.map((slide, i) => (
                    <button
                      key={slide.label}
                      type="button"
                      aria-label={`Show ${slide.label} slide`}
                      aria-pressed={i === heroSlide}
                      onClick={() => setHeroSlide(i)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="eh-hero-foot">
            <span>A unit of Green FMC Advertising Firm</span>
            <a href="#home-brands">
              Scroll to explore <ArrowDown size={14} />
            </a>
          </div>
        </div>
      </section>
      <BrandCarousel />
      <section className="eh-section" aria-labelledby="eh-why">
        <div className="wrap eh-split">
          <div>
            <p className="eh-kicker">Why we exist</p>
          </div>
          <div>
            <Heading id="eh-why">
              A Brand Needs More Than
              <br />
              One Discipline.
            </Heading>
            <p className="eh-lead">
              A brand is shaped by everything people see, experience and
              remember. We bring the essential disciplines together to create a
              consistent brand presence across every touchpoint.
            </p>

            <motion.div
              className="eh-three"
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.5,
                margin: "0px 0px -80px 0px",
              }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    delayChildren: 0.2,
                    staggerChildren: 0.25,
                  },
                },
              }}
            >
              {[
                [
                  "Strategy That Sets Direction.",
                  "We uncover what makes a business matter and turn it into a clear brand direction.",
                ],
                [
                  "Branding That Builds Recognition.",
                  "We create distinctive identities and visual systems that give brands a consistent presence.",
                ],
                [
                  "Marketing That Drives Growth.",
                  "We connect brands with the right audiences through strategic campaigns, digital marketing and advertising.",
                ],
                [
                  "Media That Tells Your Story.",
                  "We produce photography, films and creative content that communicate your brand with impact.",
                ],
                [
                  "Advertising That Extends Your Reach.",
                  "We bring brands into the physical world through print, outdoor and on-ground advertising.",
                ],
              ].map(([t, d], i) => (
                <motion.div
                  key={t}
                  className="eh-why-roll"
                  variants={{
                    hidden: {
                      opacity: 0,
                      x: -150,
                      rotateY: -90,
                    },
                    visible: {
                      opacity: 1,
                      x: 0,
                      rotateY: 0,
                      transition: {
                        duration: 1.0,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                >
                  <small>0{i + 1}</small>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </motion.div>
              ))}
            </motion.div>
            <Action href="/about">Discover Focus</Action>
          </div>
        </div>
      </section>
      <section
        className="eh-section eh-services-v2"
        aria-labelledby="eh-services"
      >
        <div className="wrap">
          <div>
            <div className="eh-services-heading">
              <p className="eh-kicker">What we do</p>
              <Heading id="eh-services">
                Every Medium.
                <br />
                One Brand Vision.
              </Heading>
            </div>
          </div>
          <div className="eh-services-grid">
            {capabilities.map((s, i) => (
              <Reveal
                key={s.slug}
                className="eh-service-reveal"
                delay={(i < 2 ? i : i - 2) * 0.1}
              >
                <article className="eh-service-card">
                  <div className="eh-service-card-copy">
                    <p className="eh-service-label">{s.title}</p>
                    <h3>{s.headline}</h3>
                    {i < 2 && (
                      <p className="eh-service-description">{s.description}</p>
                    )}
                    <Action href={`/services/${s.slug}`}>Learn more</Action>
                  </div>
                  <div className="eh-service-card-image">
                    <ImageReveal
                      slug={
                        i === 0 ? "luxurio" : i === 4 ? "naredco" : s.project
                      }
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="eh-services-all">
            <Action href="/services">Explore all services</Action>
          </div>
        </div>
      </section>
      {/* <section className="eh-section eh-work-v2" aria-labelledby="eh-work">
        <div className="wrap">
          <div>
            <div className="eh-section-head">
              <div>
                <p className="eh-kicker">Selected work</p>
                <Heading id="eh-work">Ideas made visible.</Heading>
                <p className="eh-work-intro">
                  A selection of work across brand, digital, technology and
                  media.
                </p>
              </div>
              <Action href="/work">Explore all work</Action>
            </div>
          </div>
          <div className="eh-work-grid">
            {[
              "gosalites",
              "vikaas",
              "luxurio",
              "antera",
              "naredco",
              "sri-bhramara",
              "khit",
              "kits",
              "sujana",
            ].map((s, i) => (
              <Reveal key={s} className="eh-work-reveal" delay={(i % 3) * 0.09}>
                <ProjectCard slug={s} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

      <HomeWorkCarousel />

      <HomeApproachSection />
    </div>
  );
}
export function HomeApproachSection() {
  return (
    <section className="eh-section eh-approach-v3" aria-labelledby="eh-process">
      <div className="wrap">
        <div className="eh-section-head">
          <div>
            <p className="eh-kicker">Our Approach</p>

            <Heading id="eh-process">
              Good Work Begins
              <br />
              With Good Thinking.
            </Heading>
          </div>

          <p>
            We follow a considered process that takes every project from
            understanding the challenge to delivering the right solution.
          </p>
        </div>

        <ProcessTimeline />
      </div>
    </section>
  );
}
function HomeWorkCarousel({
  showExploreLink = true,
}: {
  showExploreLink?: boolean;
}) {
  const workItems = [
    "gosalites",
    "kanaka",
    "vikaas",
    "luxurio",
    "antera",
    "naredco",
    "sri-bhramara",
    "khit",
    "kits",
    "sujana",
  ];

  const total = workItems.length;

  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const inView = useInView(sectionRef, {
    amount: 0.2,
  });

  const next = () => {
    setActive((current) => (current + 1) % total);
  };

  const previous = () => {
    setActive((current) => (current - 1 + total) % total);
  };

  useEffect(() => {
    if (hovered || focused || reduce || !inView) return;

    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % total);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [active, hovered, focused, reduce, inView, total]);
  return (
    <section
      ref={sectionRef}
      className="eh-section eh-work-v2 eh-work-slider-section"
      aria-labelledby="eh-work"
    >
      <div className="wrap">
        <div className="eh-section-head">
          <div>
            <p className="eh-kicker">Selected work</p>

            <Heading id="eh-work">
              Different Industries. Distinctive Expressions.
            </Heading>

            <p className="eh-work-intro">
              Every business has a different story to tell. Explore how we
              translate ideas, ambitions and identities into creative brand
              experiences.
            </p>
          </div>

          {showExploreLink && <Action href="/work">Explore all work</Action>}
        </div>

        <div
          className="eh-work-carousel"
          role="region"
          aria-label="Selected projects carousel"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setFocused(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              previous();
            }

            if (event.key === "ArrowRight") {
              event.preventDefault();
              next();
            }
          }}
        >
          <motion.div
            className="eh-work-stage"
            onPanEnd={(_, info) => {
              if (info.offset.x < -60) next();
              if (info.offset.x > 60) previous();
            }}
          >
            {workItems.map((slug, index) => {
              let offset = index - active;

              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const distance = Math.abs(offset);
              const isActive = offset === 0;
              const isVisible = distance <= 1;

              return (
                <motion.div
                  key={slug}
                  className={`eh-work-slide ${isActive ? "is-active" : ""}`}
                  initial={false}
                  animate={{
                    x: `${offset * 96}%`,
                    scale: isActive ? 1 : 0.8,
                    opacity: isVisible ? 1 : 0,
                  }}
                  transition={{
                    duration: reduce || distance > 2 ? 0 : 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    zIndex: isActive ? 5 : 4 - distance,
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  aria-hidden={!isActive}
                  inert={!isActive}
                >
                  <ProjectCard slug={slug} index={index} />
                </motion.div>
              );
            })}
          </motion.div>

          <div className="eh-work-controls">
            <div className="eh-work-navigation">
              <button
                type="button"
                aria-label="Previous project"
                onClick={previous}
              >
                <ArrowLeft size={23} />
              </button>

              <button type="button" aria-label="Next project" onClick={next}>
                <ArrowRight size={23} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


export function HomeWorkSection({
  showExploreLink = true,
}: {
  showExploreLink?: boolean;
}) {
  return (
    <section
      className="eh-section eh-work-v2"
      aria-labelledby="eh-work"
    >
      <div className="wrap">
        <div className="eh-section-head">
          <div>
            <p className="eh-kicker">Selected work</p>

            <Heading id="eh-work">
              Different Industries. Distinctive Expressions.
            </Heading>

            <p className="eh-work-intro">
              Every business has a different story to tell.
              Explore how we translate ideas, ambitions and
              identities into creative brand experiences.
            </p>
          </div>

          {showExploreLink && (
            <Action href="/work">Explore all work</Action>
          )}
        </div>

        <div className="eh-work-grid">
          {[
            "gosalites",
            "kanaka",
            "vikaas",
            "luxurio",
            "antera",
            "naredco",
            "sri-bhramara",
            "khit",
            "kits",
            "sujana",
          ].map((s, i) => (
            <Reveal
              key={s}
              className="eh-work-reveal"
              delay={(i % 3) * 0.09}
            >
              <ProjectCard slug={s} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
