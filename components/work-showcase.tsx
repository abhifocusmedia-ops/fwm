"use client";

import { motion, useReducedMotion } from "framer-motion";

import { HomeWorkSection } from "./editorial-home";

export function WorkShowcase() {
  const reduced = useReducedMotion();

  return (
    <div className="fwm-work-page">
      {/* Text-only hero */}

      <section className="fwm-work-text-hero">
        <div className="wrap">
          <motion.span
            className="fwm-work-text-kicker"
            initial={reduced ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.6 }}
          >
            OUR WORK
          </motion.span>

          <h1>
            <span className="fwm-work-title-mask">
              <motion.span
                initial={reduced ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.85,
                  delay: reduced ? 0 : 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                Work that had
              </motion.span>
            </span>

            <span className="fwm-work-title-mask">
              <motion.span
                initial={reduced ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.85,
                  delay: reduced ? 0 : 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <em>a purpose.</em>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduced ? 0 : 0.7,
              delay: reduced ? 0 : 0.65,
            }}
          >
            Explore our work across brand, digital, technology and media.
          </motion.p>
        </div>
      </section>

      {/* Same portfolio section as homepage */}

      <div className="fwm-editorial-home">
        <HomeWorkSection showExploreLink={false} />
      </div>
    </div>
  );
}
