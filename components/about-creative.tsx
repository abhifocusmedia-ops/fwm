"use client";
import { useRef, type ReactNode, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Link from "next/link";
// import { useState, type ReactNode } from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import Link from "next/link";
// import {
//   ArrowUpRight,
//   Target,
//   Monitor,
//   Megaphone,
//   Video,
//   Layers,
//   Eye,
//   Compass,
// } from "lucide-react";

// const capabilities = [
//   {
//     title: "Strategy & Brand",
//     text: "Establish a clear direction and a recognizable identity.",
//     Icon: Target,
//     href: "/services/strategy",
//   },
//   {
//     title: "Web & Technology",
//     text: "Create useful, intuitive digital experiences.",
//     Icon: Monitor,
//     href: "/services/web-development",
//   },
//   {
//     title: "Digital Marketing",
//     text: "Connect the right message with the right audience.",
//     Icon: Megaphone,
//     href: "/services/digital-marketing",
//   },
//   {
//     title: "Media & Production",
//     text: "Bring ideas to life through visual storytelling.",
//     Icon: Video,
//     href: "/services/media-production",
//   },
//   {
//     title: "Offline Media",
//     text: "Extend the brand beyond the screen.",
//     Icon: Layers,
//     href: "/services/offline-media",
//   },
// ];
// const ease = [0.22, 1, 0.36, 1] as const;
// function Enter({
//   children,
//   delay = 0,
//   className = "",
// }: {
//   children: ReactNode;
//   delay?: number;
//   className?: string;
// }) {
//   const reduced = useReducedMotion();
//   return (
//     <motion.div
//       className={className}
//       initial={reduced ? false : { opacity: 0, y: 22 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.15 }}
//       transition={{ duration: 0.8, delay: reduced ? 0 : delay, ease }}
//     >
//       {children}
//     </motion.div>
//   );
// }
// function OfficeImage({
//   src,
//   alt,
//   reverse = false,
// }: {
//   src: string;
//   alt: string;
//   reverse?: boolean;
// }) {
//   const [source, setSource] = useState(src);
//   return (
//     <div className={`fwm-about-photo${reverse ? " photo-reverse" : ""}`}>
//       <img
//         src={source}
//         onError={() => {
//           if (source !== "/images/home-hero.png")
//             setSource("/images/home-hero.png");
//         }}
//         alt={alt}
//         loading="eager"
//         decoding="async"
//       />
//     </div>
//   );
// }
// export function AboutCreative() {
//   return (
//     <div className="fwm-about">
//       <section className="fwm-about-intro">
//         <div className="wrap fwm-about-hero-grid">
//           <Enter className="fwm-about-intro-copy">
//             <span className="fwm-about-kicker">ABOUT FOCUS WEB MEDIA</span>
//             <h1>
//               One team.
//               <br />
//               <em>Many perspectives.</em>
//             </h1>
//           </Enter>
//           <OfficeImage
//             src="/images/about-page.png"
//             alt="Focus Web Media office and collaborative workspace"
//             reverse
//           />
//           <Enter delay={0.24} className="fwm-about-hero-right">
//             <span className="fwm-about-kicker">ONE CONNECTED TEAM</span>
//             <p>
//               A creative and digital partner built around the way modern brands
//               work.
//             </p>
//             <Link className="button" href="/services">
//               Explore our capabilities <ArrowUpRight size={19} />
//             </Link>
//           </Enter>
//         </div>
//       </section>
//       {/* <section className="fwm-about-story">
//         <div className="wrap fwm-about-split">
//           <OfficeImage
//             src="/images/about-page1.png"
//             alt="Focus Web Media creative workspace"
//           />
//           <Enter className="fwm-about-story-copy">
//             <span className="fwm-about-kicker">OUR STORY</span>
//             <h2>
//               Connected by <em>purpose.</em>
//             </h2>
//             <p>
//               Focus Web Media is a unit of Green FMC Advertising Firm. Our
//               approach brings brand development, web technology, marketing and
//               production into one coordinated team.
//             </p>
//             <p>
//               We believe the strongest creative work starts with understanding
//               the business and connecting every decision to a clear objective.
//             </p>
//             <Link className="button" href="/work">
//               See our work <ArrowUpRight size={18} />
//             </Link>
//           </Enter>
//         </div>
//       </section> */}
//       <section className="fwm-about-values">
//         <div className="wrap">
//           <Enter>
//             <span className="fwm-about-kicker">WHAT GUIDES US</span>
//             <h2>
//               Direction before <em>execution.</em>
//             </h2>
//           </Enter>
//           <div className="fwm-about-values-grid">
//             <Enter className="fwm-about-value" delay={0.12}>
//               {/* <div className="fwm-about-flip-icon">
//                 <Eye size={34} strokeWidth={1.5} />
//               </div> */}
//               <span className="fwm-about-kicker">OUR VISION</span>
//               <h3>Creativity with direction.</h3>
//               <p>
//                 To bring strategy, design and technology together so brands can
//                 communicate with clarity and purpose.
//               </p>
//             </Enter>
//             <Enter className="fwm-about-value" delay={0.24}>
//               {/* <div className="fwm-about-flip-icon">
//                 <Compass size={34} strokeWidth={1.5} />
//               </div> */}
//               <span className="fwm-about-kicker">OUR MISSION</span>
//               <h3>Connected thinking. Purposeful execution.</h3>
//               <p>
//                 To understand each business, define the right direction and
//                 deliver coordinated creative and digital work.
//               </p>
//             </Enter>
//           </div>
//         </div>
//       </section>
//       {/* <section className="fwm-about-capabilities">
//         <div className="wrap">
//           <Enter>
//             <span className="fwm-about-kicker">WHY FOCUS WEB MEDIA</span>
//             <h2>
//               Five capabilities.
//               <br />
//               <em>One connected team.</em>
//             </h2>
//             <p>
//               From the initial idea to its execution, our disciplines work
//               towards a shared objective.
//             </p>
//           </Enter>
//           <div className="fwm-about-cap-grid">
//             {capabilities.map(({ title, text, Icon, href }, i) => (
//               <Enter
//                 key={title}
//                 delay={i * 0.09}
//                 className="fwm-about-cap-wrap"
//               >
//                 <Link href={href} className="fwm-about-cap">
//                   <div className="fwm-about-cap-top">
//                     <span className="fwm-about-flip-icon">
//                       <Icon size={30} strokeWidth={1.6} />
//                     </span>
//                     <span className="fwm-about-cap-index">0{i + 1}</span>
//                   </div>
//                   <h3>{title}</h3>
//                   <p>{text}</p>
//                   <ArrowUpRight className="fwm-about-cap-arrow" size={20} />
//                 </Link>
//               </Enter>
//             ))}
//           </div>
//         </div>
//       </section> */}
//     </div>
//   );
// }
const capabilities = [
  ["Strategy & Brand", "/services/strategy"],
  ["Web & Technology", "/services/web-development"],
  ["Digital Marketing", "/services/digital-marketing"],
  ["Media & Production", "/services/media-production"],
  ["Offline Media", "/services/offline-media"],
];

const philosophy = [
  [
    "Direction before execution.",
    "We agree on the goal and the strategy before anything is designed, built or printed.",
  ],
  [
    "One brief, one voice.",
    "Every discipline works from the same brief, so your brand speaks as one.",
  ],
  [
    "Craft at every touchpoint.",
    "A hoarding, a reel and a checkout page deserve the same care.",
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
const statementLead = "Great brands need more than disconnected services.";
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
                The whole <em>picture.</em>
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
              <h3>Creativity with direction.</h3>
              <p>
                To bring strategy, design and technology together so brands can
                communicate with clarity and purpose.
              </p>
            </Enter>
            <Enter className="fwm-about-value" delay={0.24}>
              <span className="fwm-about-kicker">OUR MISSION</span>
              <h3>Connected thinking. Purposeful execution.</h3>
              <p>
                To understand each business, define the right direction and
                deliver coordinated creative and digital work.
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
