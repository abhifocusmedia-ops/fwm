"use client";
import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CTA } from "./ui";
const clients = [
  { name: "Akshara Vidyalayam", src: "/images/client-wall/client-01.webp" },
  { name: "Amaravati Galam", src: "/images/client-wall/client-02.webp" },
  { name: "AnTeRa", src: "/images/client-wall/client-03.webp" },
  { name: "NAREDCO", src: "/images/client-wall/client-04.webp" },
  {
    name: "APEPDCL — Eastern Power",
    src: "/images/client-wall/client-05.webp",
  },
  {
    name: "Sri Bhramara — Bankers’ Colony",
    src: "/images/client-wall/client-06.webp",
  },
  { name: "Fortius", src: "/images/client-wall/client-07.webp" },
  { name: "Gosalites", src: "/images/client-wall/client-08.webp" },
  {
    name: "Kanaka Mahalakshmi Silks",
    src: "/images/client-wall/client-09.webp",
  },
  { name: "KHIT", src: "/images/client-wall/client-10.webp" },
  { name: "KITS Akshar", src: "/images/client-wall/client-11.webp" },
  { name: "KITS Guntur", src: "/images/client-wall/client-12.webp" },
  { name: "More Than Pickleball", src: "/images/client-wall/client-13.webp" },
  { name: "Mourya Constructions", src: "/images/client-wall/client-14.webp" },
  { name: "Sujana Foundation", src: "/images/client-wall/client-15.webp" },
  { name: "Sunshine Spaces", src: "/images/client-wall/client-16.webp" },
  { name: "Sai Tirumula", src: "/images/client-wall/client-17.webp" },
  { name: "Yaganti", src: "/images/client-wall/client-18.webp" },
  { name: "Vikaas", src: null },
  { name: "Luxurio", src: null },
];
function ClientArt({ hero = false }: { hero?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <svg
      className={hero ? "fwm-clients-hero-art" : "fwm-clients-wall-art"}
      viewBox="0 0 600 400"
      fill="none"
      aria-hidden="true"
    >
      {Array.from({ length: 9 }, (_, i) => (
        <motion.path
          key={i}
          d={`M ${-60 + i * 20} 390 C ${40 + i * 25} 20 ${250 + i * 17} -30 ${440 + i * 18} 190 S ${560 + i * 12} 390 ${680 + i * 12} 20`}
          stroke="currentColor"
          strokeWidth="1.4"
          strokeOpacity=".38"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{
            duration: reduce ? 0 : 2.6,
            delay: reduce ? 0 : 0.2 + i * 0.15,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}
export function ClientsShowcase() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);
  return (
    <div className="fwm-clients-page">
      <section className="fwm-clients-hero">
        <div className="wrap fwm-clients-hero-grid">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.85 }}
          >
            <span className="fwm-clients-kicker">OUR CLIENTS</span>
            <h1>
              Better, <em>together.</em>
            </h1>
            <p>
              Brands we’ve had the opportunity to build with. Different
              businesses, shared ambition and one focused partner.
            </p>
            <CTA href="#client-wall">Meet our clients</CTA>
          </motion.div>
          <div className="fwm-clients-visual">
            <ClientArt hero />
            <span aria-hidden="true">
              Connected
              <br />
              by purpose.
            </span>
          </div>
        </div>
      </section>
      <section id="client-wall" className="fwm-clients-wall">
        <ClientArt />
        <div className="wrap">
          <div className="fwm-clients-heading">
            <div>
              <span className="fwm-clients-kicker">BRANDS WE WORK WITH</span>
              <h2>
                Built on <em>relationships.</em>
              </h2>
            </div>
            <p>
              Across education, real estate, healthcare, hospitality, sports and
              more.
            </p>
          </div>
          <ul className="fwm-clients-grid" aria-label="Client brands">
            {clients.map((client, i) => (
              <motion.li
                key={client.name}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: reduce ? 0 : 0.7,
                  delay: reduce ? 0 : (i % 4) * 0.09,
                }}
              >
                <button
                  type="button"
                  className="fwm-client-card"
                  aria-label={client.name}
                  aria-pressed={active === client.name}
                  onClick={(event) => {
                    if (
                      event.detail === 0 ||
                      !window.matchMedia("(hover: hover) and (pointer: fine)")
                        .matches
                    )
                      setActive((value) =>
                        value === client.name ? null : client.name,
                      );
                  }}
                  onBlur={() =>
                    setActive((value) => (value === client.name ? null : value))
                  }
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setActive(null);
                  }}
                >
                  <span className="fwm-client-surface" aria-hidden="true" />
                  <span className="fwm-client-logo">
                    {client.src ? (
                      <img
                        src={client.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <strong className="fwm-client-textmark">
                        {client.name}
                      </strong>
                    )}
                  </span>
                  <span className="fwm-client-name" aria-hidden="true">
                    {client.name}
                  </span>
                  <span className="fwm-client-hover-name" aria-hidden="true">
                    {client.name.split(" ").map((word, index) => (
                      <span className="fwm-client-word-mask" key={index}>
                        <span
                          className="fwm-client-word"
                          style={
                            {
                              "--word-delay": `${0.32 + index * 0.065}s`,
                            } as CSSProperties
                          }
                        >
                          {word}
                        </span>
                      </span>
                    ))}
                  </span>
                </button>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
      {/* <section className="fwm-clients-closing">
        <div className="wrap">
          <div>
            <span className="fwm-clients-kicker">LET’S WORK TOGETHER</span>
            <h2>We’d like to add your brand to this page.</h2>
            <p>Bring the brief, or bring the problem. Either works.</p>
          </div>
          <CTA>Start a conversation</CTA>
        </div>
      </section> */}
    </div>
  );
}
