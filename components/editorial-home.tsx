"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Reveal } from "./ui";
import { BrandCarousel } from "./home-creative";
import { projects } from "@/lib/data";
import { projectWebsite } from "@/lib/project-websites";

const capabilities = [
  {
    title: "Strategy & Brand",
    headline: "Be recognised at a glance.",
    description:
      "Positioning, identity and guidelines that make your brand unmistakable.",
    items:
      "Brand strategy · Positioning · Identity · Logo systems · Rebranding · Guidelines · Packaging",
    slug: "strategy",
    project: "vikaas",
  },
  {
    title: "Web & Technology",
    headline: "Turn visitors into enquiries.",
    description:
      "Websites and platforms that are fast, clear and built to convert.",
    items: "Websites · E-commerce · Web applications · UI/UX · Landing pages",
    slug: "web-development",
    project: "gosalites",
  },
  {
    title: "Digital Marketing",
    headline: "Reach the right people.",
    description:
      "Strategy, creativity and performance across search, social and paid.",
    items:
      "Social media · SEO · Content marketing · Google Ads · Meta Ads · Lead generation",
    slug: "digital-marketing",
    project: "sri-bhramara",
  },
  {
    title: "Media & Production",
    headline: "Stories people stop for.",
    description:
      "Photography and film planned around the strategy, so every frame works where it will be seen.",
    items:
      "Photography · Videography · Corporate films · Reels · Campaign content",
    slug: "media-production",
    project: "antera",
  },
  {
    title: "Offline Media",
    headline: "Own the street.",
    description:
      "Outdoor, print and event branding that carries your brand into the physical world.",
    items:
      "Hoardings · Billboards · Print · Promotional material · Events · Exhibitions",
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
const process = [
  ["Discover", "Understand the business, the audience and the goal."],
  ["Define", "Set the strategy, the direction and the creative idea."],
  ["Create", "Design, build and produce every asset and experience."],
  ["Execute", "Launch the platforms, campaigns and media."],
  ["Optimise", "Measure what works, refine it and keep improving."],
];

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

const industries = [
  [
    "Education",
    "KITS · KHIT · KITS Akshar · Sri Gosalites · Akshara Vidyalayam",
  ],
  ["Healthcare", "Vikaas Hospitals"],
  ["Real estate", "NAREDCO · Luxurio · SLV Elite · Sri Bhramara"],
  ["Hospitality", "AnTeRa Bar & Grill"],
  ["Sports & fitness", "More Than Pickleball · Fortius"],
  ["Non-profit", "Sujana Foundation"],
  ["Public sector", "APEPDCL"],
  ["Infrastructure", "Mourya Constructions"],
  ["Retail & lifestyle", "Kanaka Mahalakshmi Silks"],
];
const compare = [
  [
    "Who owns the brand?",
    "Five vendors, five interpretations",
    "One team, one direction",
  ],
  [
    "Briefing",
    "You brief everyone, separately",
    "One brief, shared across disciplines",
  ],
  [
    "Consistency",
    "Website, ads and hoardings drift apart",
    "Every touchpoint looks and sounds the same",
  ],
  [
    "Speed",
    "Hand-offs and waiting between agencies",
    "Strategy, design and production in one room",
  ],
  [
    "Accountability",
    "Everyone owns a piece",
    "One partner answers for the result",
  ],
];
function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)!;
}
function Artwork({ slug, eager = false }: { slug: string; eager?: boolean }) {
  const p = getProject(slug);
  return (
    <img
      src={slug === "luxurio" ? "/images/works/luxurio/luxurio.webp" : p.image}
      alt={`${workInfo[slug][0]} — portfolio artwork`}
      loading={eager ? "eager" : "lazy"}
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
    <a
      className="eh-project"
      href={projectWebsite(slug) ?? "/work"}
      target={projectWebsite(slug) ? "_blank" : undefined}
      rel={projectWebsite(slug) ? "noopener noreferrer" : undefined}
    >
      <div className="eh-project-image">
        <Artwork slug={slug} />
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
    </a>
  );
}
export function EditorialHome() {
  const [active, setActive] = useState<number | null>(1);
  const [heroSlide, setHeroSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const id = window.setTimeout(
      () => setHeroSlide((n) => (n + 1) % heroSlides.length),
      4000,
    );
    return () => window.clearTimeout(id);
  }, [heroSlide, paused]);
  return (
    <div className="fwm-editorial-home">
      <section className="eh-hero" aria-labelledby="eh-title">
        <div className="wrap">
          <div className="eh-hero-intro eh-hero-intro--carousel">
            <div className="eh-hero-copyblock">
              <p className="eh-kicker eh-hero-reveal">
                CREATIVE · DIGITAL · ADVERTISING — HYDERABAD, INDIA
              </p>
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
              >
                <div className="eh-service-rail">
                  {heroSlides.map((slide, i) => (
                    <button
                      key={slide.label}
                      type="button"
                      className={i === heroSlide ? "is-active" : undefined}
                      aria-pressed={i === heroSlide}
                      onClick={() => setHeroSlide(i)}
                    >
                      {slide.label}
                    </button>
                  ))}
                </div>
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
          <p className="eh-kicker">Why we exist</p>
          <Reveal>
            <h2 id="eh-why">
              Five specialists.
              <br />
              One team.
            </h2>
            <p className="eh-lead">
              Most businesses hire a designer, a developer, an ad agency, a
              production house and a printer — then spend their time keeping
              them aligned. We are all five, in one team.
            </p>
            {/* <div className="eh-three">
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
              ].map(([t, d], i) => (
                <div key={t}>
                  <small>0{i + 1}</small>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div> */}

            <div className="eh-three">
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
                <div key={t}>
                  <small>0{i + 1}</small>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
            <Action href="/about">Discover Focus</Action>
          </Reveal>
        </div>
      </section>
      <section className="eh-section eh-services-v2" aria-labelledby="eh-services">
  <div className="wrap">
    <Reveal><div className="eh-services-heading"><p className="eh-kicker">What we do</p><h2 id="eh-services">Five capabilities.<br/>Every outcome connected.</h2></div></Reveal>
    <div className="eh-services-grid">
      {capabilities.map((s,i)=><Reveal key={s.slug} className="eh-service-reveal"><article className="eh-service-card">
        <div className="eh-service-card-copy"><p className="eh-service-label">{s.title}</p><h3>{s.headline}</h3>{i<2&&<p className="eh-service-description">{s.description}</p>}<Action href={`/services/${s.slug}`}>Learn more</Action></div>
        <div className="eh-service-card-image"><Artwork slug={i===0?"luxurio":i===4?"naredco":s.project}/></div>
      </article></Reveal>)}
    </div>
    <div className="eh-services-all"><Action href="/services">Explore all services</Action></div>
  </div>
</section>
<section className="eh-section eh-work-v2" aria-labelledby="eh-work">
  <div className="wrap">
    <Reveal><div className="eh-section-head"><div><p className="eh-kicker">Selected work</p><h2 id="eh-work">Ideas made visible.</h2><p className="eh-work-intro">A selection of work across brand, digital, technology and media.</p></div><Action href="/work">Explore all work</Action></div></Reveal>
    <div className="eh-work-grid">{["gosalites","vikaas","luxurio","antera","naredco","sri-bhramara","khit","kits","sujana"].map((s,i)=><Reveal key={s} className="eh-work-reveal"><ProjectCard slug={s} index={i}/></Reveal>)}</div>
  </div>
</section>
<section className="eh-section eh-warm" aria-labelledby="eh-partner">
        <div className="wrap">
          <Reveal>
            <div className="eh-section-head">
              <div>
                <p className="eh-kicker">Why Focus Web Media</p>
                <h2 id="eh-partner">
                  One partner.
                  <br />
                  Everything connected.
                </h2>
              </div>
              <p>
                The difference between hiring vendors and hiring a partner shows
                up in every touchpoint.
              </p>
            </div>
          </Reveal>
          <div className="eh-compare">
            <div className="eh-compare-row eh-compare-head">
              <span> </span>
              <span>The usual way</span>
              <span>The Focus way</span>
            </div>
            {compare.map(([t, a, b]) => (
              <div className="eh-compare-row" key={t}>
                <strong>{t}</strong>
                <span>{a}</span>
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="eh-section" aria-labelledby="eh-process">
        <div className="wrap">
          <Reveal>
            <div className="eh-section-head">
              <div>
                <p className="eh-kicker">How we work</p>
                <h2 id="eh-process">
                  From first thought
                  <br />
                  to final impact.
                </h2>
              </div>
              <p>
                A clear five-stage process, so you always know what is happening
                and what comes next.
              </p>
            </div>
          </Reveal>
          <div className="eh-process">
            {process.map(([t, d], i) => (
              <Reveal key={t}>
                <span className="eh-stage-number">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="eh-section eh-warm" aria-labelledby="eh-industries">
        <div className="wrap eh-industry-layout">
          <Reveal>
            <p className="eh-kicker">Industries</p>
            <h2 id="eh-industries">
              Different sectors.
              <br />
              One standard.
            </h2>
            <p className="eh-lead">
              Colleges, hospitals, townships, restaurants, sports clubs and
              causes get the same strategic thinking and the same craft.
            </p>
            <Action href="/clients">Meet our clients</Action>
          </Reveal>
          <div className="eh-industries">
            {industries.map(([t, d]) => (
              <div key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="eh-section eh-final">
        <div className="wrap eh-section-head">
          <div>
            <p className="eh-kicker">Start a conversation</p>
            <h2>
              Let’s bring your brand
              <br />
              into focus.
            </h2>
            <p>
              Tell us where you are and where you want to be. We’ll show you how
              to get there.
            </p>
          </div>
          <div className="eh-actions">
            <Action primary href="/contact">
              Start a project
            </Action>
            <a
              className="eh-link"
              href="https://wa.me/919705455526"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp our team <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
