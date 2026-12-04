"use client";
import { useState, useRef, useEffect, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowUpRight, ArrowUp, Menu, X, MessageCircle } from "lucide-react";
import Link from "next/link";
import "../app/header-footer.css";
import { usePathname } from "next/navigation";

export function Brand({ light = false }: { light?: boolean } = {}) {
  return (
    <Link href="/" className="brand" aria-label="Focus Web Media home">
      <img
        src={light ? "/images/fwm-logo-light.png" : "/images/fwm-logo.png"}
        alt="Focus Web Media"
        width="150"
        height="47"
      />
    </Link>
  );
}
const nav = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Our Work", "/work"],
  ["Clients", "/clients"],
];
export function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("pageshow", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("pageshow", update);
    };
  }, [path]);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 901px)");
    const resize = () => {
      if (desktop.matches) setOpen(false);
    };
    window.addEventListener("keydown", close);
    desktop.addEventListener("change", resize);
    return () => {
      window.removeEventListener("keydown", close);
      desktop.removeEventListener("change", resize);
    };
  }, [open]);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));
  const progress = useSpring(scrollYProgress);
  const darkHero =
    path === "/" ||
    path === "/about" ||
    /^\/(services|work|clients|contact)(\/|$)/.test(path ?? "");
  const transparentDark = darkHero && !scrolled && !open;
  return (
    <header
      className={`fwm-site-header${scrolled || open ? " is-solid" : ""}${transparentDark ? " is-dark-hero" : ""}`}
    >
      <motion.div className="progress" style={{ scaleX: progress }} />
      <div className="nav wrap">
        <Brand light={transparentDark} />
        <button
          className="menu"
          ref={menuRef}
          aria-controls="fwm-primary-nav"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="fwm-primary-nav"
          aria-label="Main navigation"
          className={open ? "navlinks opened" : "navlinks"}
        >
          {nav.map(([name, url]) => (
            <Link
              key={url}
              onClick={() => setOpen(false)}
              aria-current={path === url ? "page" : undefined}
              className={
                (url === "/" ? path === url : path.startsWith(url))
                  ? "active"
                  : ""
              }
              href={url}
            >
              {name}
            </Link>
          ))}
          <Link
            className="button"
            href="/contact"
            onClick={() => setOpen(false)}
          >
            Let's talk <ArrowUpRight size={18} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function CTA({
  href = "/contact",
  children,
}: {
  href?: string;
  children: ReactNode;
}) {
  return (
    <Link className="button" href={href}>
      {children}
      <ArrowUpRight size={20} />
    </Link>
  );
}
export function Photo({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={"photo " + className}>
      {failed ? (
        <div className="image-fallback">
          {alt}
          <small>Portfolio image unavailable</small>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
export function Footer() {
  return (
    <footer className="fwm-premium-footer">
      <div className="wrap fwm-footer-inner">
        <div className="fwm-footer-lead-new">
          <Reveal>
            <div className="fwm-cta-panel">
              <div className="fwm-cta-content">
                <span className="fwm-cta-kicker">NEXT STEP</span>

                <h2>
                  Your Brand Deserves
                  <br />
                  One Focused Partner.
                </h2>

                <p>
                  Tell us what you're building, what you're solving or where you
                  want to go. We'll help you figure out what comes next.
                </p>
              </div>

              <div className="fwm-cta-contact">
                <div className="fwm-cta-contact-head">
                  <span className="fwm-cta-icon">↗</span>

                  <div>
                    <small>START A CONVERSATION</small>
                    <h3>One brief. One connected team.</h3>
                  </div>
                </div>

                <Link href="/contact" className="fwm-cta-primary">
                  Book a Consultation
                  <span>↗</span>
                </Link>

                <a href="tel:+919705455526" className="fwm-cta-phone">
                  +91 97054 55526
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="fwm-footer-minimal">
          <p className="fwm-footer-company">
            Focus Web Media is a unit of Green FMC Advertising Firm, Hyderabad,
            Telangana, India.
          </p>

          <div className="fwm-footer-grid">
            <nav className="fwm-footer-links" aria-label="Footer navigation">
              <h3>Explore</h3>
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/work">Work</Link>
              <Link href="/clients">Clients</Link>
            </nav>

            <nav className="fwm-footer-links" aria-label="Footer services">
              <h3>Capabilities</h3>

              <Link href="/services/strategy">Strategy & Brand</Link>

              <Link href="/services/web-development">Web & Technology</Link>

              <Link href="/services/digital-marketing">Digital Marketing</Link>

              <Link href="/services/media-production">Media & Production</Link>

              <Link href="/services/offline-media">Offline Media</Link>
            </nav>

            <div className="fwm-footer-links">
              <h3>Contact</h3>

              <a href="mailto:info@focuswebmedia.in">info@focuswebmedia.in</a>

              <a href="tel:+919705455526">+91 97054 55526</a>

              <a
                href="https://wa.me/919705455526"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us
              </a>
            </div>

            <div className="fwm-footer-links">
              <h3>Follow</h3>

              <a
                href="https://www.instagram.com/focuswebmedia/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>

              <a
                href="https://www.linkedin.com/company/focus-web-media/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>

              <a
                href="https://www.facebook.com/focuswebmedia.in"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>

              <a
                href="https://x.com/focus_web_media"
                target="_blank"
                rel="noopener noreferrer"
              >
                X
              </a>
            </div>

            <div className="fwm-footer-identity">
              <Link href="/" className="brand">
                <img
                  src="/images/fwm-logo.png"
                  alt="Focus Web Media"
                  width={125}
                  height={50}
                />
              </Link>

              <p>
                An integrated creative, digital and advertising agency bringing
                strategy, design and technology together to build stronger
                brands.
              </p>
            </div>
          </div>

          <div className="fwm-footer-legal">
            <span>
              © {new Date().getFullYear()} Focus Web Media. All rights reserved.
            </span>

            <span>Strategy. Creativity. Technology.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
export function Floating() {
  return (
    <div className="floating">
      <a
        href="https://wa.me/919705455526"
        aria-label="Open WhatsApp enquiry"
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle />
      </a>
      <button
        aria-label="Back to top"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "instant"
              : "smooth",
          })
        }
      >
        <ArrowUp />
      </button>
    </div>
  );
}
