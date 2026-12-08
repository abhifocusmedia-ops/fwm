"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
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
    title: "Strategy & Brand",
    headline: "Be recognised at a glance.",
    description:
      "Positioning, identity and guidelines that make your brand unmistakable.",
    slug: "strategy",
    project: "vikaas",
  },
  {
    title: "Web & Technology",
    headline: "Turn visitors into enquiries.",
    description:
      "Websites and platforms that are fast, clear and built to convert.",
    slug: "web-development",
    project: "gosalites",
  },
  {
    title: "Digital Marketing",
    headline: "Reach the right people.",
    description:
      "Strategy, creativity and performance across search, social and paid.",
    slug: "digital-marketing",
    project: "sri-bhramara",
  },
  {
    title: "Media & Production",
    headline: "Stories people stop for.",
    description:
      "Photography and film planned around the strategy, so every frame works where it will be seen.",
    slug: "media-production",
    project: "antera",
  },
  {
    title: "Offline Media",
    headline: "Own the street.",
    description:
      "Outdoor, print and event branding that carries your brand into the physical world.",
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
    label: "Brand",
    prompt: "I need a stronger",
    emphasis: "BRAND",
    chips: ["Identity", "Logo", "Design"],
    image: "hero-branding.webp",
  },
  {
    label: "Web",
    prompt: "I need a better",
    emphasis: "WEBSITE",
    chips: ["UI / UX", "Web", "Landing pages"],
    image: "hero-web.webp",
  },
  {
    label: "Digital",
    prompt: "I need measurable",
    emphasis: "GROWTH",
    chips: ["SEO", "Ads", "Strategy"],
    image: "hero-digital.webp",
  },
  {
    label: "Social",
    prompt: "I need engaging",
    emphasis: "SOCIAL MEDIA",
    chips: ["Content", "Reels", "Social"],
    image: "hero-social.webp",
  },
  {
    label: "Film",
    prompt: "I need compelling",
    emphasis: "FILMS",
    chips: ["Photography", "Video", "Production"],
    image: "hero-film.webp",
  },
  {
    label: "Print",
    prompt: "I need striking",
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
  ["Discover", "Understand the business, the audience and the goal."],
  ["Define", "Set the strategy, the direction and the creative idea."],
  ["Create", "Design, build and produce every asset and experience."],
  ["Execute", "Launch the platforms, campaigns and media."],
  ["Optimise", "Measure what works, refine it and keep improving."],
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
                {["Brands that look,", "sound and work", "as one."].map(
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
                  marketing and media together under one roof — giving your
                  brand one connected team instead of a collection of
                  disconnected specialists.
                </p>
                <div className="eh-actions">
                  <Action primary href="/contact">
                    Start a project
                  </Action>
                  <Action href="/work">See our work</Action>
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
              Five specialists.
              <br />
              One team.
            </Heading>
            <p className="eh-lead">
              Most businesses hire a designer, a developer, an ad agency, a
              production house and a printer — then spend their time keeping
              them aligned. We are all five, in one team.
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
                  "We build brands.",
                  "Clear strategy and identities people recognise at a glance.",
                ],
                [
                  "We create digital experiences.",
                  "Websites, platforms and content that work as hard as they look.",
                ],
                [
                  "We drive growth.",
                  "Campaigns online and offline, aimed at enquiries, not applause.",
                ],
                [
                  "We bring stories to life.",
                  "Photography, film and creative content produced with purpose.",
                ],
                [
                  "We extend brands beyond the screen.",
                  "Print, outdoor advertising and physical brand experiences.",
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
                Five capabilities.
                <br />
                Every outcome connected.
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

      <HomeWorkSection />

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
              From first thought
              <br />
              to final impact.
            </Heading>
          </div>

          <p>
            A clear five-stage process, so you always know what is happening and
            what comes next.
          </p>
        </div>

        <ProcessTimeline />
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
    <section className="eh-section eh-work-v2" aria-labelledby="eh-work">
      <div className="wrap">
        <div className="eh-section-head">
          <div>
            <p className="eh-kicker">Selected work</p>

            <Heading id="eh-work">Ideas made visible.</Heading>

            <p className="eh-work-intro">
              A selection of work across brand, digital, technology and media.
            </p>
          </div>

          {showExploreLink && <Action href="/work">Explore all work</Action>}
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
            <Reveal key={s} className="eh-work-reveal" delay={(i % 3) * 0.09}>
              <ProjectCard slug={s} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
