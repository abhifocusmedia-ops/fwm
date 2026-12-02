// "use client";
// import { useState, useRef, useEffect, type ReactNode } from "react";
// import {
//   motion,
//   useReducedMotion,
//   useScroll,
//   useSpring,
//   useMotionValueEvent,
// } from "framer-motion";
// import { ArrowUpRight, ArrowUp, Menu, X, MessageCircle } from "lucide-react";
// import Link from "next/link";
// import "../app/header-footer.css";
// import { usePathname } from "next/navigation";
// import { projects, services } from "@/lib/data";
// export function Brand({ light = false }: { light?: boolean } = {}) {
//   return (
//     <Link href="/" className="brand" aria-label="Focus Web Media home">
//       <img
//         src={light ? "/images/fwm-logo-light.png" : "/images/fwm-logo.png"}
//         alt="Focus Web Media"
//         width="150"
//         height="47"
//       />
//     </Link>
//   );
// }
// const nav = [
//   ["Home", "/"],
//   ["About", "/about"],
//   ["Services", "/services"],
//   ["Our Work", "/work"],
//   ["Clients", "/clients"],
// ];
// export function Header() {
//   const [open, setOpen] = useState(false);
//   const menuRef = useRef<HTMLButtonElement>(null);
//   const path = usePathname();
//   const { scrollY, scrollYProgress } = useScroll();
//   const [scrolled, setScrolled] = useState(false);
//   useEffect(() => {
//     const update = () => setScrolled(window.scrollY > 12);
//     update();
//     window.addEventListener("scroll", update, { passive: true });
//     window.addEventListener("pageshow", update);
//     return () => {
//       window.removeEventListener("scroll", update);
//       window.removeEventListener("pageshow", update);
//     };
//   }, [path]);
//   useEffect(() => {
//     setOpen(false);
//   }, [path]);
//   useEffect(() => {
//     if (!open) return;
//     const close = (e: KeyboardEvent) => {
//       if (e.key === "Escape") {
//         setOpen(false);
//         menuRef.current?.focus();
//       }
//     };
//     const desktop = window.matchMedia("(min-width: 901px)");
//     const resize = () => {
//       if (desktop.matches) setOpen(false);
//     };
//     window.addEventListener("keydown", close);
//     desktop.addEventListener("change", resize);
//     return () => {
//       window.removeEventListener("keydown", close);
//       desktop.removeEventListener("change", resize);
//     };
//   }, [open]);
//   useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));
//   const progress = useSpring(scrollYProgress);
//   const darkHero =
//     path === "/" ||
//     (/^\/(services|work|clients|contact)(\/|$)/.test(path ?? "") &&
//       path !== "/services");
//   const transparentDark = darkHero && !scrolled && !open;
//   return (
//     <header
//       className={`fwm-site-header${scrolled || open ? " is-solid" : ""}${transparentDark ? " is-dark-hero" : ""}`}
//     >
//       <motion.div className="progress" style={{ scaleX: progress }} />
//       <div className="nav wrap">
//         <Brand light={transparentDark} />
//         <button
//           className="menu"
//           ref={menuRef}
//           aria-controls="fwm-primary-nav"
//           aria-label={open ? "Close navigation" : "Open navigation"}
//           aria-expanded={open}
//           onClick={() => setOpen(!open)}
//         >
//           {open ? <X /> : <Menu />}
//         </button>
//         <nav
//           id="fwm-primary-nav"
//           aria-label="Main navigation"
//           className={open ? "navlinks opened" : "navlinks"}
//         >
//           {nav.map(([name, url]) => (
//             <Link
//               key={url}
//               onClick={() => setOpen(false)}
//               aria-current={path === url ? "page" : undefined}
//               className={
//                 (url === "/" ? path === url : path.startsWith(url))
//                   ? "active"
//                   : ""
//               }
//               href={url}
//             >
//               {name}
//             </Link>
//           ))}
//           <Link
//             className="button"
//             href="/contact"
//             onClick={() => setOpen(false)}
//           >
//             Let's talk <ArrowUpRight size={18} />
//           </Link>
//         </nav>
//       </div>
//     </header>
//   );
// }
// export function Reveal({
//   children,
//   className = "",
// }: {
//   children: ReactNode;
//   className?: string;
// }) {
//   const reduce = useReducedMotion();
//   return (
//     <motion.div
//       className={className}
//       initial={reduce ? false : { opacity: 0, y: 28 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.12 }}
//       transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
//     >
//       {children}
//     </motion.div>
//   );
// }
// export function CTA({
//   href = "/contact",
//   children,
// }: {
//   href?: string;
//   children: ReactNode;
// }) {
//   return (
//     <Link className="button" href={href}>
//       {children}
//       <ArrowUpRight size={20} />
//     </Link>
//   );
// }
// export function Hero() {
//   const ref = useRef<HTMLDivElement>(null);
//   const reduce = useReducedMotion();
//   return (
//     <section
//       className="hero"
//       onPointerMove={(e) => {
//         if (reduce) return;
//         const r = e.currentTarget.getBoundingClientRect();
//         ref.current?.style.setProperty(
//           "--rx",
//           `${(e.clientY - r.top - r.height / 2) / 35}deg`,
//         );
//         ref.current?.style.setProperty(
//           "--ry",
//           `${(e.clientX - r.left - r.width / 2) / 35}deg`,
//         );
//       }}
//       onPointerLeave={() => {
//         ref.current?.style.setProperty("--rx", "0deg");
//         ref.current?.style.setProperty("--ry", "0deg");
//       }}
//     >
//       <div className="wrap hero-inner">
//         <div className="hero-copy">
//           <Reveal>
//             <span className="eyebrow">
//               <i /> INDEPENDENT THINKING. CONNECTED EXECUTION.
//             </span>
//             <h1>
//               Ideas into
//               <br />
//               <em>impact.</em>
//             </h1>
//             <p>
//               Strategy, creativity and technology working together to move your
//               brand forward.
//             </p>
//             <div className="actions">
//               <CTA>Start a project</CTA>
//               <Link className="textlink" href="/work">
//                 Explore our work ↗
//               </Link>
//             </div>
//           </Reveal>
//         </div>
//         <div className="orb-stage" aria-hidden="true">
//           <div className="orb" ref={ref}>
//             {Array.from({ length: 12 }, (_, i) => (
//               <span
//                 key={i}
//                 style={{ transform: `rotateY(${i * 15}deg) rotateX(24deg)` }}
//               />
//             ))}
//             <div className="orb-core">
//               F<span>.</span>
//             </div>
//           </div>
//           <div className="orbit-label">01 / THE FOCUS EFFECT</div>
//         </div>
//         <div className="hero-bottom">
//           <span>STRATEGY / DESIGN / DIGITAL / MEDIA</span>
//           <span>SCROLL TO EXPLORE ↓</span>
//         </div>
//       </div>
//     </section>
//   );
// }
// export function Ticker() {
//   const words = [
//     "Strategy",
//     "Branding",
//     "Digital",
//     "Technology",
//     "Production",
//     "Media",
//   ];
//   return (
//     <div className="ticker" aria-label={words.join(", ")}>
//       <div>
//         {[0, 1, 2, 3].map((n) => (
//           <span key={n} aria-hidden="true">
//             {words.map((w) => (
//               <b key={w}>
//                 {w} <i>✳</i>{" "}
//               </b>
//             ))}
//           </span>
//         ))}
//       </div>
//     </div>
//   );
// }
// export function ServiceGrid({ limit }: { limit?: number }) {
//   return (
//     <div className="service-grid">
//       {services.slice(0, limit ?? services.length).map((s, i) => (
//         <Reveal key={s.slug}>
//           <Link className="service-card" href={"/services/" + s.slug}>
//             <div className="card-top">
//               <span>/{String(i + 1).padStart(2, "0")}</span>
//               <ArrowUpRight />
//             </div>
//             <div className="service-symbol">
//               {["◉", "✳", "▧", "◇", "⌘", "↗"][i % 6]}
//             </div>
//             <h3>{s.title}</h3>
//             <p>{s.description}</p>
//           </Link>
//         </Reveal>
//       ))}
//     </div>
//   );
// }
// export function Photo({
//   src,
//   alt,
//   className = "",
// }: {
//   src: string;
//   alt: string;
//   className?: string;
// }) {
//   const [failed, setFailed] = useState(false);
//   return (
//     <div className={"photo " + className}>
//       {failed ? (
//         <div className="image-fallback">
//           {alt}
//           <small>Portfolio image unavailable</small>
//         </div>
//       ) : (
//         <img
//           src={src}
//           alt={alt}
//           loading="lazy"
//           onError={() => setFailed(true)}
//         />
//       )}
//     </div>
//   );
// }
// export function WorkGrid({ limit }: { limit?: number }) {
//   const [filter, setFilter] = useState("All");
//   return (
//     <>
//       {!limit && (
//         <div className="filters" aria-label="Filter projects">
//           {["All", "Branding", "Digital", "Offline"].map((f) => (
//             <button
//               key={f}
//               onClick={() => setFilter(f)}
//               aria-pressed={filter === f}
//             >
//               {f}
//             </button>
//           ))}
//         </div>
//       )}
//       <div className="work-grid">
//         {projects
//           .filter((p) => filter === "All" || p.category === filter)
//           .slice(0, limit ?? projects.length)
//           .map((p) => (
//             <Reveal key={p.slug}>
//               <Link className="work-card" href={"/work/" + p.slug}>
//                 <Photo src={p.image} alt={p.title + " portfolio artwork"} />
//                 <div className="work-caption">
//                   <div>
//                     <small>{p.category}</small>
//                     <h3>{p.title}</h3>
//                   </div>
//                   <ArrowUpRight />
//                 </div>
//               </Link>
//             </Reveal>
//           ))}
//       </div>
//     </>
//   );
// }
// export function ContactForm() {
//   const [status, setStatus] = useState("");
//   return (
//     <form
//       className="contact-form"
//       onSubmit={(e) => {
//         e.preventDefault();
//         const d = new FormData(e.currentTarget);
//         const body = `Name: ${d.get("name")}\nEmail: ${d.get("email")}\nService: ${d.get("service")}\n\n${d.get("message")}`;
//         window.location.href =
//           "mailto:info@focuswebmedia.in?subject=" +
//           encodeURIComponent("New project enquiry") +
//           "&body=" +
//           encodeURIComponent(body);
//         setStatus(
//           "Your email draft is ready to open in your email app. Please send it there.",
//         );
//       }}
//     >
//       <label>
//         Your name
//         <input name="name" required placeholder="Name" autoComplete="name" />
//       </label>
//       <label>
//         Email address
//         <input
//           type="email"
//           name="email"
//           required
//           placeholder="you@company.com"
//           autoComplete="email"
//         />
//       </label>
//       <label>
//         What are you looking for?
//         <select name="service" required>
//           <option value="">Choose a service</option>
//           {services.map((s) => (
//             <option key={s.slug}>{s.title}</option>
//           ))}
//           <option>Something else</option>
//         </select>
//       </label>
//       <label>
//         Tell us about your project
//         <textarea
//           name="message"
//           required
//           rows={5}
//           placeholder="A little about your goals..."
//         />
//       </label>
//       <button className="button" type="submit">
//         Prepare enquiry email <ArrowUpRight />
//       </button>
//       <p role="status">{status}</p>
//     </form>
//   );
// }
// export function Footer() {
//   const reduce = useReducedMotion();
//   return (
//     <footer className="fwm-premium-footer">
//       <div className="wrap fwm-footer-inner">
//         {/* <div className="fwm-footer-lead">
//           <svg
//             className="fwm-footer-art"
//             viewBox="0 0 480 380"
//             fill="none"
//             aria-hidden="true"
//           >
//             {Array.from({ length: 9 }, (_, i) => (
//               <motion.path
//                 key={i}
//                 d={`M${-40 + i * 18} 380 C${20 + i * 14} 60 ${220 + i * 12} -70 ${510 + i * 8} ${100 + i * 24}`}
//                 stroke="currentColor"
//                 strokeWidth="1.2"
//                 initial={reduce ? false : { pathLength: 0 }}
//                 whileInView={{ pathLength: 1 }}
//                 viewport={{ once: true, amount: 0.15 }}
//                 transition={{
//                   duration: 2.6,
//                   delay: i * 0.14,
//                   ease: [0.22, 1, 0.36, 1],
//                 }}
//               />
//             ))}
//           </svg>
//           <div className="fwm-footer-lead-copy">
//             <span className="eyebrow">LET’S MAKE SOMETHING MATTER.</span>
//             <h2>
//               Ready to <em>focus?</em>
//             </h2>
//             <p>Strategy, creativity and technology. One focused partner.</p>
//           </div>
//           <div className="fwm-footer-action">
//             <CTA>Start a conversation</CTA>
//           </div>
//         </div> */}
//         <div className="fwm-footer-lead-new">
//           <Reveal>
//             <div className="fwm-cta-panel">
//               <div className="fwm-cta-content">
//                 <span className="fwm-cta-kicker">NEXT STEP</span>

//                 <h2>
//                   Your Brand Deserves
//                   <br />
//                   One Focused Partner.
//                 </h2>

//                 <p>
//                   Tell us what you're building, what you're solving or where you
//                   want to go. We'll help you figure out what comes next.
//                 </p>
//               </div>

//               <div className="fwm-cta-contact">
//                 <div className="fwm-cta-contact-head">
//                   <span className="fwm-cta-icon">↗</span>

//                   <div>
//                     <small>START A CONVERSATION</small>
//                     <h3>One brief. One connected team.</h3>
//                   </div>
//                 </div>

//                 <Link href="/contact" className="fwm-cta-primary">
//                   Book a Consultation
//                   <span>↗</span>
//                 </Link>

//                 <a href="tel:+919705455526" className="fwm-cta-phone">
//                   +91 97054 55526
//                 </a>
//               </div>
//             </div>
//           </Reveal>
//         </div>
//         {/* <div className="fwm-footer-columns">
//           <div className="fwm-footer-brand">
//             <Brand light />
//             <p>A unit of Green FMC Advertising Firm.</p>
//           </div>
//           <nav aria-label="Footer navigation" className="fwm-footer-links">
//             <h3>Explore</h3>
//             {nav.map(([name, url]) => (
//               <Link key={url} href={url}>
//                 {name}
//               </Link>
//             ))}
//             <Link href="/contact">Contact</Link>
//           </nav>
//           <nav aria-label="Footer services" className="fwm-footer-links">
//             <h3>Capabilities</h3>
//             {[
//               "Strategy & Brand",
//               "Web & Technology",
//               "Digital Marketing",
//               "Media & Production",
//               "Offline Media",
//             ].map((name) => (
//               <Link key={name} href="/services">
//                 {name}
//               </Link>
//             ))}
//           </nav>
//           <div className="fwm-footer-links fwm-footer-contact">
//             <h3>Get in touch</h3>
//             <a href="mailto:info@focuswebmedia.in">
//               info@focuswebmedia.in <ArrowUpRight size={15} />
//             </a>
//             <a href="tel:+919705455526">
//               +91 97054 55526 <ArrowUpRight size={15} />
//             </a>
//             <a
//               href="https://wa.me/919705455526"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               WhatsApp <ArrowUpRight size={15} />
//             </a>
//           </div>
//         </div> */}
//         <div className="fwm-footer-minimal">
//           <p className="fwm-footer-company">
//             Focus Web Media is a unit of Green FMC Advertising Firm, Hyderabad,
//             Telangana, India.
//           </p>

//           <div className="fwm-footer-grid">
//             {/* Explore */}
//             <nav className="fwm-footer-links" aria-label="Footer navigation">
//               <h3>Explore</h3>
//               <Link href="/">Home</Link>
//               <Link href="/about">About</Link>
//               <Link href="/work">Work</Link>
//               <Link href="/clients">Clients</Link>
//             </nav>

//             {/* Capabilities */}
//             <nav className="fwm-footer-links" aria-label="Footer services">
//               <h3>Capabilities</h3>
//               <Link href="/services">Strategy & Brand</Link>
//               <Link href="/services">Web & Technology</Link>
//               <Link href="/services">Digital Marketing</Link>
//               <Link href="/services">Media & Production</Link>
//               <Link href="/services">Offline Media</Link>
//             </nav>

//             {/* Contact */}
//             <div className="fwm-footer-links">
//               <h3>Contact</h3>

//               <a href="mailto:info@focuswebmedia.in">info@focuswebmedia.in</a>

//               <a href="tel:+919705455526">+91 97054 55526</a>

//               <a
//                 href="https://wa.me/919705455526"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 WhatsApp us
//               </a>
//             </div>

//             {/* Social media */}
//             <div className="fwm-footer-links">
//               <h3>Follow</h3>
//               <span>Instagram</span>
//               <span>LinkedIn</span>
//               <span>Facebook</span>
//               <span>X</span>
//             </div>

//             {/* Original logo */}
//             <div className="fwm-footer-identity">
//               <Link href="/" className="brand">
//                 <img
//                   src="/images/fwm-logo.png"
//                   alt="Focus Web Media"
//                   width={125}
//                   height={50}
//                 />

//               </Link>
//             </div>
//           </div>

//           <div className="fwm-footer-legal">
//             <span>
//               © {new Date().getFullYear()} Focus Web Media. All rights reserved.
//             </span>

//             <span>Strategy. Creativity. Technology.</span>
//           </div>
//         </div>
//         <div className="footer-bottom fwm-footer-bottom">
//           <span>© {new Date().getFullYear()} Focus Web Media</span>
//           <span>Built around your brand.</span>
//         </div>
//       </div>
//     </footer>
//   );
// }
// export function Floating() {
//   return (
//     <div className="floating">
//       <a
//         href="https://wa.me/919705455526"
//         aria-label="Open WhatsApp enquiry"
//         target="_blank"
//         rel="noreferrer"
//       >
//         <MessageCircle />
//       </a>
//       <button
//         aria-label="Back to top"
//         onClick={() =>
//           window.scrollTo({
//             top: 0,
//             behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
//               .matches
//               ? "instant"
//               : "smooth",
//           })
//         }
//       >
//         <ArrowUp />
//       </button>
//     </div>
//   );
// }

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
import { projects, services } from "@/lib/data";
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
    (/^\/(services|work|clients|contact)(\/|$)/.test(path ?? "") &&
      path !== "/services");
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
export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  return (
    <section
      className="hero"
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        ref.current?.style.setProperty(
          "--rx",
          `${(e.clientY - r.top - r.height / 2) / 35}deg`,
        );
        ref.current?.style.setProperty(
          "--ry",
          `${(e.clientX - r.left - r.width / 2) / 35}deg`,
        );
      }}
      onPointerLeave={() => {
        ref.current?.style.setProperty("--rx", "0deg");
        ref.current?.style.setProperty("--ry", "0deg");
      }}
    >
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <Reveal>
            <span className="eyebrow">
              <i /> INDEPENDENT THINKING. CONNECTED EXECUTION.
            </span>
            <h1>
              Ideas into
              <br />
              <em>impact.</em>
            </h1>
            <p>
              Strategy, creativity and technology working together to move your
              brand forward.
            </p>
            <div className="actions">
              <CTA>Start a project</CTA>
              <Link className="textlink" href="/work">
                Explore our work ↗
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="orb-stage" aria-hidden="true">
          <div className="orb" ref={ref}>
            {Array.from({ length: 12 }, (_, i) => (
              <span
                key={i}
                style={{ transform: `rotateY(${i * 15}deg) rotateX(24deg)` }}
              />
            ))}
            <div className="orb-core">
              F<span>.</span>
            </div>
          </div>
          <div className="orbit-label">01 / THE FOCUS EFFECT</div>
        </div>
        <div className="hero-bottom">
          <span>STRATEGY / DESIGN / DIGITAL / MEDIA</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </div>
    </section>
  );
}
export function Ticker() {
  const words = [
    "Strategy",
    "Branding",
    "Digital",
    "Technology",
    "Production",
    "Media",
  ];
  return (
    <div className="ticker" aria-label={words.join(", ")}>
      <div>
        {[0, 1, 2, 3].map((n) => (
          <span key={n} aria-hidden="true">
            {words.map((w) => (
              <b key={w}>
                {w} <i>✳</i>{" "}
              </b>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
export function ServiceGrid({ limit }: { limit?: number }) {
  return (
    <div className="service-grid">
      {services.slice(0, limit ?? services.length).map((s, i) => (
        <Reveal key={s.slug}>
          <Link className="service-card" href={"/services/" + s.slug}>
            <div className="card-top">
              <span>/{String(i + 1).padStart(2, "0")}</span>
              <ArrowUpRight />
            </div>
            <div className="service-symbol">
              {["◉", "✳", "▧", "◇", "⌘", "↗"][i % 6]}
            </div>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </Link>
        </Reveal>
      ))}
    </div>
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
export function WorkGrid({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState("All");
  return (
    <>
      {!limit && (
        <div className="filters" aria-label="Filter projects">
          {["All", "Branding", "Digital", "Offline"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              {f}
            </button>
          ))}
        </div>
      )}
      <div className="work-grid">
        {projects
          .filter((p) => filter === "All" || p.category === filter)
          .slice(0, limit ?? projects.length)
          .map((p) => (
            <Reveal key={p.slug}>
              <Link className="work-card" href={"/work/" + p.slug}>
                <Photo src={p.image} alt={p.title + " portfolio artwork"} />
                <div className="work-caption">
                  <div>
                    <small>{p.category}</small>
                    <h3>{p.title}</h3>
                  </div>
                  <ArrowUpRight />
                </div>
              </Link>
            </Reveal>
          ))}
      </div>
    </>
  );
}
export function ContactForm() {
  const [status, setStatus] = useState("");
  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const body = `Name: ${d.get("name")}\nEmail: ${d.get("email")}\nService: ${d.get("service")}\n\n${d.get("message")}`;
        window.location.href =
          "mailto:info@focuswebmedia.in?subject=" +
          encodeURIComponent("New project enquiry") +
          "&body=" +
          encodeURIComponent(body);
        setStatus(
          "Your email draft is ready to open in your email app. Please send it there.",
        );
      }}
    >
      <label>
        Your name
        <input name="name" required placeholder="Name" autoComplete="name" />
      </label>
      <label>
        Email address
        <input
          type="email"
          name="email"
          required
          placeholder="you@company.com"
          autoComplete="email"
        />
      </label>
      <label>
        What are you looking for?
        <select name="service" required>
          <option value="">Choose a service</option>
          {services.map((s) => (
            <option key={s.slug}>{s.title}</option>
          ))}
          <option>Something else</option>
        </select>
      </label>
      <label>
        Tell us about your project
        <textarea
          name="message"
          required
          rows={5}
          placeholder="A little about your goals..."
        />
      </label>
      <button className="button" type="submit">
        Prepare enquiry email <ArrowUpRight />
      </button>
      <p role="status">{status}</p>
    </form>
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
              <Link href="/services">Strategy & Brand</Link>
              <Link href="/services">Web & Technology</Link>
              <Link href="/services">Digital Marketing</Link>
              <Link href="/services">Media & Production</Link>
              <Link href="/services">Offline Media</Link>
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
              <span>Instagram</span>
              <span>LinkedIn</span>
              <span>Facebook</span>
              <span>X</span>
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
