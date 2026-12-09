"use client";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useRef, useEffect, useState } from "react";
import {
  motion,
  useReducedMotion,
  useInView,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { HomeApproachSection } from "./editorial-home";
import { services } from "@/lib/data";
import {
  servicePageExtra,
  serviceImpactMetrics,
  strategyImpactTags,
  type ServiceDetailData,
} from "./service-detail-content";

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
const MotionLink = motion.create(Link);

function reveal(reduced: boolean | null, delay = 0, y = 28, x = 0) {
  return {
    initial: reduced ? (false as const) : { opacity: 0, y, x },
    whileInView: { opacity: 1, y: 0, x: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: {
      duration: reduced ? 0 : 1.4,
      delay: reduced ? 0 : delay,
      ease,
    },
  };
}
const technologyIcons: Record<string, string> = {
  "Adobe Illustrator": "logos:adobe-illustrator",
  "Adobe Photoshop": "logos:adobe-photoshop",
  "Adobe InDesign": "logos:adobe-indesign",
  "Adobe After Effects": "logos:adobe-after-effects",
  "Adobe Premiere Pro": "logos:adobe-premiere",
  "Adobe Audition": "simple-icons:adobeaudition",
  "Adobe Lightroom": "logos:adobe-lightroom",
  "Adobe Acrobat": "simple-icons:adobeacrobatreader",
  "Adobe Express": "simple-icons:adobeexpress",

  Figma: "logos:figma",
  Miro: "logos:miro-icon",
  CorelDRAW: "simple-icons:coreldraw",
  Canva: "simple-icons:canva",

  "Next.js": "logos:nextjs-icon",
  React: "logos:react",
  TypeScript: "logos:typescript-icon",
  JavaScript: "logos:javascript",
  HTML5: "logos:html-5",
  CSS3: "logos:css-3",
  "Tailwind CSS": "logos:tailwindcss-icon",
  WordPress: "logos:wordpress-icon",
  "Node.js": "logos:nodejs-icon",
  "Wix Studio": "simple-icons:wix",
  GitHub: "logos:github-icon",

  Shopify: "logos:shopify",
  WooCommerce: "logos:woocommerce-icon",
  Razorpay: "simple-icons:razorpay",
  Stripe: "logos:stripe",

  Supabase: "logos:supabase-icon",
  PostgreSQL: "logos:postgresql",
  MySQL: "logos:mysql-icon",
  Docker: "logos:docker-icon",
  Coolify: "simple-icons:coolify",
  Vercel: "logos:vercel-icon",

  "Google Ads": "logos:google-ads",
  "Meta Ads": "logos:meta-icon",
  "Google Analytics": "logos:google-analytics",
  "Google Tag Manager": "logos:google-tag-manager",
  "Google Search Console": "simple-icons:googlesearchconsole",
  "Google Trends": "simple-icons:google",
  "Meta Business Suite": "logos:meta-icon",
  "LinkedIn Ads": "logos:linkedin-icon",
  "Looker Studio": "simple-icons:looker",

  Semrush: "simple-icons:semrush",
  Ahrefs: "simple-icons:ahrefs",
  "Screaming Frog": "simple-icons:screamingfrog",
  "PageSpeed Insights": "simple-icons:pagespeedinsights",

  "DaVinci Resolve": "simple-icons:davinciresolve",
  Blender: "logos:blender",
};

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
function ImpactCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {
    once: true,
    amount: 0.3,
  });

  const reduced = useReducedMotion();

  const target = Number(value.replace(/[^\d.]/g, ""));
  const prefix = value.startsWith("+") ? "+" : value.startsWith("−") ? "−" : "";

  const suffix = value.endsWith("%") ? "%" : value.endsWith("x") ? "x" : "";

  const decimals = value.includes(".") ? 1 : 0;

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduced) {
      setCount(target);
      return;
    }

    if (!inView) return;

    let frame: number;
    const start = performance.now();
    const duration = 1800;

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);

      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(target * eased);

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    }

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, target]);

  return (
    <span ref={ref} aria-label={value}>
      {prefix}
      {(reduced ? target : count).toFixed(decimals)}
      {suffix}
    </span>
  );
}
export function ServiceDetail({
  service,
  detail,
  related,
}: {
  service: Service;
  detail: ServiceDetailData;
  projects: FeaturedProject[];
  related: Service[];
}) {
  const reduced = useReducedMotion();
  const extra = servicePageExtra[service.slug];

  return (
    <div className="fwm-detail">
      <section
        className="fwm-detail-hero fwm-inner-hero"
        aria-labelledby="service-title"
      >
        <div className="wrap fwm-inner-hero-wrap">
          <motion.div
            className="fwm-detail-hero-top"
            {...reveal(reduced, 0, 12)}
          >
            <Link href="/services" className="fwm-detail-back">
              <ArrowLeft size={15} /> All services
            </Link>
            <span className="fwm-detail-kicker is-light">
              Services / {detail.group}
            </span>
          </motion.div>
          <div className="fwm-inner-hero-grid">
            <div className="fwm-inner-copy">
              <motion.span
                className="fwm-detail-kicker is-light"
                {...reveal(reduced, 0.08, 12)}
              >
                {service.title}
              </motion.span>
              <motion.h1 id="service-title" {...reveal(reduced, 0.16, 32)}>
                {extra.hero}
              </motion.h1>
              <motion.p {...reveal(reduced, 0.26)}>
                {service.description} {detail.overviewBody}
              </motion.p>
              <motion.div
                className="fwm-inner-actions"
                {...reveal(reduced, 0.36, 16)}
              >
                <a className="fwm-inner-button" href="#service-start">
                  Start a project <ArrowUpRight size={18} />
                </a>
                <a className="fwm-inner-outline" href="#deliverables-kicker">
                  Explore deliverables
                </a>
              </motion.div>
            </div>
            <div
              className={`fwm-inner-art ${extra.secondaryImage ? "has-two" : ""}`}
            >
              <motion.figure
                className="fwm-inner-art-main"
                {...reveal(reduced, 0.12, 24)}
              >
                <motion.img
                  src={detail.image}
                  alt={`${service.title} portfolio artwork`}
                  initial={reduced ? false : { scale: 1.06 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: reduced ? 0 : 1.1, ease }}
                />
              </motion.figure>
              {extra.secondaryImage && (
                <motion.figure
                  className="fwm-inner-art-secondary"
                  {...reveal(reduced, 0.25, 28)}
                >
                  <motion.img
                    initial={reduced ? false : { scale: 1.08 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: reduced ? 0 : 1.1, ease }}
                    src={extra.secondaryImage}
                    alt="Additional FWM portfolio artwork"
                  />
                </motion.figure>
              )}
            </div>
          </div>
        </div>
      </section>
      <section
        className="fwm-detail-section is-white fwm-inner-new"
        aria-labelledby="fit-title"
      >
        <div className="wrap fwm-detail-stack">
          <motion.div {...reveal(reduced)}>
            <span className="fwm-detail-kicker">(01) Service fit</span>
            <h2 id="fit-title">Is this the right service for you?</h2>
          </motion.div>
          <div className="fwm-inner-two">
            <motion.article
              className="fwm-inner-card"
              {...reveal(reduced, 0.08, 18, -16)}
            >
              <motion.h3 {...reveal(reduced, 0.12, 12)}>
                Start here if…
              </motion.h3>
              <ul>
                {extra.fit.map((item, i) => (
                  <motion.li
                    key={item}
                    {...reveal(reduced, 0.12 + i * 0.08, 12)}
                  >
                    ✓ {item}
                  </motion.li>
                ))}
              </ul>
            </motion.article>
            <motion.article
              className="fwm-inner-card fwm-inner-fit-alternative"
              {...reveal(reduced, 0.16, 18, 16)}
            >
              <motion.h3 {...reveal(reduced, 0.18, 12)}>
                Probably not yet if…
              </motion.h3>

              <ul>
                {extra.alternatives.map((item, i) => {
                  const target = services.find(
                    (s) => s.slug === extra.links[i],
                  );

                  return (
                    <motion.li
                      key={item}
                      {...reveal(reduced, 0.18 + i * 0.08, 12)}
                    >
                      <span>{item.replace(/[.!?]+$/, "")}. </span>

                      {target && (
                        <>
                          Explore{" "}
                          <Link href={`/services/${target.slug}`}>
                            {target.title}
                            <ArrowUpRight size={14} />
                          </Link>
                          .
                        </>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
            </motion.article>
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
              <motion.span
                id="deliverables-kicker"
                className="fwm-detail-kicker"
                {...reveal(reduced, 0, 12)}
              >
                (02) Deliverables
              </motion.span>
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
                {...reveal(reduced, (i % 3) * 0.12, 32)}
                whileHover={
                  reduced
                    ? undefined
                    : { y: -4, transition: { duration: 0.25, ease } }
                }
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

      {/* Technology Section */}

      {extra.tools.length > 0 && (
        <section
          className="fwm-detail-section is-paper fwm-inner-new"
          aria-labelledby="tools-title"
        >
          <div className="wrap fwm-detail-stack">
            <motion.div {...reveal(reduced)}>
              <span className="fwm-detail-kicker">Technology</span>

              <h2 id="tools-title">Technology we use.</h2>
            </motion.div>

            <div className="fwm-technology-grid">
              {extra.tools.map((tool, i) => {
                return (
                  <motion.div
                    className="fwm-technology-item"
                    key={tool}
                 {...reveal(reduced, (i % 6) * 0.15)}
                  >
                    <div className="fwm-technology-icon">
                      <Icon
                        icon={technologyIcons[tool] || "lucide:layers"}
                        width="100%"
                        height="100%"
                        aria-hidden="true"
                      />
                    </div>

                    <span>{tool}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}
      <section
        className="fwm-detail-section is-white fwm-inner-new"
        aria-labelledby="impact-title"
      >
        <div className="wrap fwm-detail-stack">
          <motion.div {...reveal(reduced)}>
            <span className="fwm-detail-kicker">The impact</span>

            <h2 id="impact-title">What changes after.</h2>

            <p className="fwm-detail-body">
              How we measure whether our work is making a meaningful difference.
            </p>
          </motion.div>

          <div className="fwm-inner-impact-grid">
            {/* Left side — Animated metrics */}
            <div className="fwm-impact-left">
              <div className="fwm-inner-impact-values">
                {(serviceImpactMetrics[service.slug] ?? []).map((item, i) => (
                  <motion.article
                    key={item.label}
                    className="fwm-inner-impact-value"
                    {...reveal(reduced, i * 0.12)}
                  >
                    <ImpactCounter value={item.value} />

                    <h3>{item.label}</h3>
                  </motion.article>
                ))}
              </div>

              {/* Impact tags */}
              <motion.div className="fwm-impact-tags" {...reveal(reduced, 0.2)}>
                {(service.slug === "strategy"
                  ? strategyImpactTags
                  : extra.impact
                ).map((tag, i) => (
                  <motion.span key={tag} {...reveal(reduced, i * 0.07, 10)}>
                    {tag}
                  </motion.span>
                ))}
              </motion.div>

              <motion.small
                className="fwm-impact-note"
                {...reveal(reduced, 0.2, 8)}
              >
                Illustrative performance metrics.
              </motion.small>
            </div>

            {/* Right side — Image with text overlay */}
            <motion.figure
              className="fwm-impact-artwork"
              {...reveal(reduced, 0.2, 24)}
            >
              <div className="fwm-impact-image-frame">
                <img
                  src={extra.secondaryImage || detail.image}
                  alt={`${service.title} — Portfolio artwork`}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <motion.figcaption
                className="fwm-impact-caption"
                {...reveal(reduced, 0.35, 20, -20)}
              >
                {detail.headline}
              </motion.figcaption>
            </motion.figure>
          </div>
        </div>
      </section>
      <section
        className="fwm-detail-section is-paper fwm-inner-new"
        aria-labelledby="faq-title"
      >
        <div className="wrap fwm-inner-two">
          <motion.div {...reveal(reduced)}>
            <span className="fwm-detail-kicker">FAQ</span>
            <h2 id="faq-title">Questions we hear most.</h2>
          </motion.div>
          <div>
            {extra.faq.map((item, i) => (
              <motion.details
                name="service-faq"
                key={item.question}
                className="fwm-inner-faq"
                {...reveal(reduced, Math.min(i * 0.09, 0.36), 16)}
              >
                <summary>
                  {item.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{item.answer}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>
      {/* <section
        id="service-start"
        className="fwm-detail-section is-dark fwm-inner-new"
      >
        <div className="wrap fwm-inner-two">
          <motion.div {...reveal(reduced)}>
            <span className="fwm-detail-kicker is-light">
              Let's get started
            </span>
            <h2>Ready to move forward?</h2>
          </motion.div>
          <motion.div {...reveal(reduced, 0.12)}>
            <p>
              Tell us about your {service.title.toLowerCase()} requirements. We
              can discuss your goals and define the right next steps.
            </p>
            <Link href="/contact" className="fwm-inner-button">
              Start a conversation <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section> */}
      {related.length > 0 && (
        <section className="fwm-detail-section is-white fwm-inner-new">
          <div className="wrap fwm-detail-stack">
            <motion.div {...reveal(reduced)}>
              <span className="fwm-detail-kicker">Related services</span>
              <h2>Where to go next.</h2>
            </motion.div>
            <div className="fwm-inner-three">
              {related.map((item, i) => (
                <MotionLink
                  className="fwm-inner-card fwm-inner-related"
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  {...reveal(reduced, i * 0.12)}
                  whileHover={
                    reduced
                      ? undefined
                      : { y: -4, transition: { duration: 0.25 } }
                  }
                >
                  <ArrowUpRight size={22} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </MotionLink>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
