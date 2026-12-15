"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import "./services-motion.css";

type Kind = "digital" | "film" | "web" | "offline" | "strategy";

function useServiceMotion(kind: Kind) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const section = root.querySelector<HTMLElement>(
      {
        digital: "#fwm-dm",
        film: "#fwm-film",
        web: "#fwm-wt",
        offline: "#fwm-om",
        strategy: "#fwm-sb",
      }[kind],
    );
    const stage = root.querySelector<HTMLElement>(".stage");
    const canvas = root.querySelector<HTMLElement>(".canvas");
    if (!section || !stage || !canvas) return;
    const elements = Array.from(section.querySelectorAll<HTMLElement>(".el"));
    const numbers = Array.from(
      section.querySelectorAll<HTMLElement>("[data-count]"),
    );
    const timecode = section.querySelector<HTMLElement>(".tc");
    const toggle = root.querySelector<HTMLButtonElement>(".film-motion-toggle");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timers = new Set<number>();
    const frames = new Set<number>();
    let clock: number | undefined;
    let visible = false;
    let played = false;
    let paused = false;
    let clockReady = false;
    let disposed = false;
    let clockStart = 0;
    let elapsed = 0;
    function later(fn: () => void, delay: number) {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        if (!disposed) fn();
      }, delay);
      timers.add(timer);
    }
    function frame(fn: FrameRequestCallback) {
      const id = window.requestAnimationFrame((now) => {
        frames.delete(id);
        if (!disposed) fn(now);
      });
      frames.add(id);
    }
    function format(el: HTMLElement, value: number) {
      const { fmt, dec, pre, suf } = el.dataset;
      const text =
        fmt === "k"
          ? value >= 100000
            ? Math.round(value / 1000) + "K"
            : (value / 1000).toFixed(1) + "K"
          : fmt === "int"
            ? Math.round(value).toLocaleString("en-IN")
            : value.toFixed(Number(dec) || 0);
      el.textContent = (pre || "") + text + (suf || "");
    }
    function fit() {
      if (!stage || !canvas) return;
      const w = kind === "film" ? 700 : 940,
        h = 550;
      const expanded =
        !section?.classList.contains("shift") &&
        window.innerWidth > 900 &&
        !preference.matches;
      const scale = Math.min(
        (stage.clientWidth / w) * (expanded ? 1.65 : 1),
        stage.clientHeight / h,
        1,
      );
      canvas.style.transform = `scale(${scale})`;
      canvas.style.left = `${(stage.clientWidth - w * scale) / 2}px`;
      canvas.style.top = `${(stage.clientHeight - h * scale) / 2}px`;
    }
    function stopClock() {
      if (clock !== undefined) {
        window.clearInterval(clock);
        clock = undefined;
        elapsed += performance.now() - clockStart;
      }
    }
    function startClock() {
      if (
        !timecode ||
        !clockReady ||
        !visible ||
        paused ||
        preference.matches ||
        clock !== undefined ||
        document.hidden
      )
        return;
      clockStart = performance.now();
      const pad = (n: number) => String(n).padStart(2, "0");
      clock = window.setInterval(() => {
        const d = elapsed + performance.now() - clockStart;
        timecode.textContent = `00:${pad(Math.floor(d / 60000) % 60)}:${pad(Math.floor(d / 1000) % 60)}:${pad(Math.floor((d * 24) / 1000) % 24)}`;
      }, 1000 / 24);
    }
    function finish() {
      timers.forEach(window.clearTimeout);
      timers.clear();
      frames.forEach(window.cancelAnimationFrame);
      frames.clear();
      elements.forEach((el) => el.classList.add("in"));
      numbers.forEach((el) => format(el, Number(el.dataset.count)));
      section?.classList.add("on", "shift", "copy-on");
      fit();
      stopClock();
    }
    function run() {
      if (played || !root || !section) return;
      played = true;
      if (preference.matches) {
        finish();
        return;
      }
      root.classList.add("motion-ready");
      numbers.forEach((el) => format(el, Number(el.dataset.from) || 0));
      // Force the initial CSS state before applying the reveal classes.
      void section.offsetWidth;
      // Headings appear only when the completed artwork moves into position.
      const speed = 0.52;
      const step = kind === "film" ? 200 : 340;
      let artworkEnd = 0;
      elements.forEach((el, i) => {
        const at = 120 + i * step;
        // Allow the longest finite artwork animation to finish before shifting.
        artworkEnd = Math.max(
          artworkEnd,
          at + (kind === "film" ? 1450 : 4200) * speed,
        );
        later(() => {
          el.classList.add("in");
          if (el === timecode) {
            clockReady = true;
            startClock();
          }
        }, at);
        el.querySelectorAll<HTMLElement>("[data-count]").forEach((n) => {
          const countDelay = (500 + (Number(n.dataset.delay) || 0)) * speed;
          artworkEnd = Math.max(artworkEnd, at + countDelay + 1800 * speed);
          later(() => {
            const start = performance.now(),
              from = Number(n.dataset.from) || 0,
              to = Number(n.dataset.count);
            const tick = (now: number) => {
              const p = Math.min(1, (now - start) / (1800 * speed));
              format(n, from + (to - from) * (1 - Math.pow(1 - p, 3)));
              if (p < 1) frame(tick);
            };
            frame(tick);
          }, at + countDelay);
        });
      });
      const end = Math.ceil(artworkEnd + 120);
      later(() => {
        section.classList.add("shift", "on", "copy-on");
        fit();
      }, end);
    }
    function visibility(next: boolean) {
      visible = next;
      root?.classList.toggle("motion-visible", next && !document.hidden);
      if (next && !document.hidden) {
        run();
        startClock();
      } else stopClock();
    }
    // Make the visuals start from the reference pose only once hydration is ready.
    if (!preference.matches) root.classList.add("motion-ready");
    fit();
    const resize =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(fit)
        : undefined;
    resize?.observe(stage);
    window.addEventListener("resize", fit);
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => visibility(entries[0].isIntersecting),
            { threshold: 0.15 },
          )
        : undefined;
    if (observer) observer.observe(stage);
    else visibility(true);
    const onPreference = () => {
      if (preference.matches) {
        played = true;
        root.classList.remove("motion-ready");
        finish();
      }
    };
    const onVisibility = () => visibility(visible);
    const onToggle = () => {
      paused = !paused;
      root.classList.toggle("motion-paused", paused);
      if (toggle) {
        toggle.textContent = paused
          ? "Resume film motion"
          : "Pause film motion";
        toggle.setAttribute("aria-pressed", String(paused));
      }
      if (paused) stopClock();
      else startClock();
    };
    toggle?.addEventListener("click", onToggle);
    preference.addEventListener("change", onPreference);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      disposed = true;
      toggle?.removeEventListener("click", onToggle);
      observer?.disconnect();
      resize?.disconnect();
      window.removeEventListener("resize", fit);
      preference.removeEventListener("change", onPreference);
      document.removeEventListener("visibilitychange", onVisibility);
      timers.forEach(window.clearTimeout);
      frames.forEach(window.cancelAnimationFrame);
      stopClock();
      root.classList.remove("motion-ready", "motion-visible", "motion-paused");
      if (toggle) {
        toggle.textContent = "Pause film motion";
        toggle.setAttribute("aria-pressed", "false");
      }
      section.classList.remove("on", "shift", "copy-on");
      elements.forEach((el) => el.classList.remove("in"));
      numbers.forEach((el) => format(el, Number(el.dataset.count)));
    };
  }, [kind]);
  return ref;
}

export function DigitalMarketingMotion() {
  const ref = useServiceMotion("digital");
  return (
    <section
      id="capability-3"
      ref={ref}
      className="fwm-motion-section fwm-motion-digital"
      aria-label="Digital Marketing"
    >
      <div className="wrap">
        <span className="fwm-visual-disclaimer">
          Illustrative visuals · sample data
        </span>
        <div id="fwm-dm">
          <div className="head">
            <span className="num hd">03</span>
            <div className="ttl hd">
              <h2>DIGITAL MARKETING</h2>
              <p>
                Put your brand in front of the right people through strategic 
                campaigns across search, social media and digital advertising.
              </p>
            </div>
            <ul className="chips">
              <li>
                <Link href="/services/digital-marketing">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/seo">SEO & Content</Link>
              </li>
              <li>
                <Link href="/services/social-media">Social Media</Link>
              </li>
              <li>
                <Link href="/services/performance-marketing">
                  Performance Marketing
                </Link>
              </li>
            </ul>
          </div>
          <div className="grid">
            <div className="stage" aria-hidden="true">
              <div className="canvas">
                <div className="el tool kd">
                  <div className="fav">
                    <i></i>yourbrand.com
                  </div>
                  <small>Keyword difficulty</small>
                  <div className="kdrow">
                    <svg className="dn" viewBox="0 0 42 42">
                      <g transform="rotate(-90 21 21)">
                        <circle className="tk" cx="21" cy="21" r="15.9" />
                        <circle
                          className="pg"
                          pathLength="100"
                          cx="21"
                          cy="21"
                          r="15.9"
                        />
                      </g>
                    </svg>
                    <b data-count="44.2" data-dec="1">
                      44.2
                    </b>
                  </div>
                  <div className="kw">
                    <span>brand strategy</span>
                    <i></i>
                    <em data-count="1" data-from="9" data-pre="#">
                      #1
                    </em>
                  </div>
                </div>
                <div className="el tool trf">
                  <small>Estimated traffic</small>
                  <b data-count="512000" data-from="12000" data-fmt="k">
                    512K
                  </b>
                  <div className="tbs">
                    <i
                      style={{ "--h": "14px", "--i": "0" } as CSSProperties}
                    ></i>
                    <i
                      style={{ "--h": "24px", "--i": "1" } as CSSProperties}
                    ></i>
                    <i
                      style={{ "--h": "34px", "--i": "2" } as CSSProperties}
                    ></i>
                    <i
                      style={{ "--h": "48px", "--i": "3" } as CSSProperties}
                    ></i>
                    <i
                      style={{ "--h": "64px", "--i": "4" } as CSSProperties}
                    ></i>
                  </div>
                </div>

                <div className="el box content">
                  <h4>
                    Content{" "}
                    <span
                      className="chip"
                      data-count="24"
                      data-suf=" posts live"
                    >
                      24 posts live
                    </span>
                  </h4>
                  <div className="post">
                    <span className="th"></span>
                    <div>
                      <b>How video lifts ad conversions</b>
                      <small>
                        Blog ·{" "}
                        <span data-count="12400" data-fmt="k" data-delay="1200">
                          12.4K
                        </span>{" "}
                        views
                      </small>
                    </div>
                    <span className="tag">Live</span>
                  </div>
                  <div className="post">
                    <span className="th"></span>
                    <div>
                      <b>A 30-second brand story, step by step</b>
                      <small>
                        Guide ·{" "}
                        <span data-count="8900" data-fmt="k" data-delay="1800">
                          8.9K
                        </span>{" "}
                        views
                      </small>
                    </div>
                    <span className="tag">Live</span>
                  </div>
                  <div className="post">
                    <span className="th"></span>
                    <div>
                      <b>Reels that bring leads, not just likes</b>
                      <small>
                        Blog ·{" "}
                        <span data-count="5300" data-fmt="k" data-delay="2400">
                          5.3K
                        </span>{" "}
                        views
                      </small>
                    </div>
                    <span className="tag">Live</span>
                  </div>
                </div>

                <div className="el phone">
                  <div className="notch"></div>
                  <div className="pt">
                    <svg className="ic" viewBox="0 0 24 24">
                      <rect x="3" y="6" width="18" height="14" rx="3" />
                      <circle cx="12" cy="13" r="3.5" />
                    </svg>
                    <span>
                      <svg className="ic" viewBox="0 0 24 24">
                        <rect x="2" y="6" width="14" height="12" rx="2" />
                        <path d="M16 10l6-3v10l-6-3z" />
                      </svg>
                      <svg className="ic" viewBox="0 0 24 24">
                        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
                      </svg>
                    </span>
                  </div>
                  <div className="pr">
                    <span className="ring">
                      <span className="avc">YB</span>
                    </span>
                    <div className="stats">
                      <div>
                        <b data-count="248">248</b>
                        <small>Posts</small>
                      </div>
                      <div>
                        <b data-count="150000" data-from="1200" data-fmt="k">
                          150K
                        </b>
                        <small>Followers</small>
                      </div>
                      <div>
                        <b>120</b>
                        <small>Following</small>
                      </div>
                    </div>
                  </div>
                  <div className="nm">
                    <b>yourbrand</b>
                    <small>Brand profile</small>
                  </div>
                  <div className="eb">View profile</div>
                  <div className="hl">
                    <span>
                      <i></i>
                      <small>Work</small>
                    </span>
                    <span>
                      <i></i>
                      <small>Reels</small>
                    </span>
                    <span>
                      <i></i>
                      <small>Team</small>
                    </span>
                    <span>
                      <i></i>
                      <small>Reviews</small>
                    </span>
                  </div>
                  <div className="tabs">
                    <svg className="ic f" viewBox="0 0 24 24">
                      <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
                    </svg>
                    <svg className="ic" viewBox="0 0 24 24">
                      <rect x="4" y="4" width="16" height="16" />
                    </svg>
                    <svg className="ic" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 8v8M8 12h8" />
                    </svg>
                    <svg className="ic" viewBox="0 0 24 24">
                      <rect x="4" y="3" width="16" height="18" rx="2" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div className="pgrid">
                    <span
                      className="tile s1"
                      style={
                        {
                          "--i": "0",
                          background: "linear-gradient(135deg,#f9c74f,#f3722c)",
                        } as CSSProperties
                      }
                    >
                      <em>♥ 2.1K</em>
                    </span>
                    <span
                      className="tile s3"
                      style={
                        {
                          "--i": "1",
                          background: "linear-gradient(135deg,#577590,#277da1)",
                        } as CSSProperties
                      }
                    >
                      <u>▶</u>
                      <em>♥ 3.4K</em>
                    </span>
                    <span
                      className="tile s2"
                      style={
                        {
                          "--i": "2",
                          background: "linear-gradient(135deg,#90be6d,#43aa8b)",
                        } as CSSProperties
                      }
                    >
                      <em>♥ 5.8K</em>
                    </span>
                    <span
                      className="tile s1"
                      style={
                        {
                          "--i": "3",
                          background: "linear-gradient(135deg,#f94144,#8338ec)",
                        } as CSSProperties
                      }
                    >
                      <em>♥ 1.9K</em>
                    </span>
                    <span
                      className="tile s3"
                      style={
                        {
                          "--i": "4",
                          background: "linear-gradient(135deg,#2b2d42,#8d99ae)",
                        } as CSSProperties
                      }
                    >
                      <em>♥ 7.2K</em>
                    </span>
                    <span
                      className="tile s2"
                      style={
                        {
                          "--i": "5",
                          background: "linear-gradient(135deg,#ffd6a5,#ff7b54)",
                        } as CSSProperties
                      }
                    >
                      <u>▶</u>
                      <em>♥ 9.6K</em>
                    </span>
                    <span
                      className="tile s1"
                      style={
                        {
                          "--i": "6",
                          background: "linear-gradient(135deg,#5fc23c,#1d5a2a)",
                        } as CSSProperties
                      }
                    >
                      <em>♥ 4.4K</em>
                    </span>
                    <span
                      className="tile s3"
                      style={
                        {
                          "--i": "7",
                          background: "linear-gradient(135deg,#e5989b,#6d597a)",
                        } as CSSProperties
                      }
                    >
                      <em>♥ 6.1K</em>
                    </span>
                    <span
                      className="tile s2"
                      style={
                        {
                          "--i": "8",
                          background: "linear-gradient(135deg,#4cc9f0,#4361ee)",
                        } as CSSProperties
                      }
                    >
                      <em>♥ 8.3K</em>
                    </span>
                  </div>
                  <div className="pnav">
                    <svg className="ic f" viewBox="0 0 24 24">
                      <path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" />
                    </svg>
                    <svg className="ic" viewBox="0 0 24 24">
                      <circle cx="10" cy="10" r="6.5" />
                      <path d="M15 15l6 6" />
                    </svg>
                    <svg className="ic" viewBox="0 0 24 24">
                      <rect x="3" y="3" width="18" height="18" rx="3" />
                      <path d="M12 8v8M8 12h8" />
                    </svg>
                    <svg className="ic" viewBox="0 0 24 24">
                      <path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.800-8 11-8 11z" />
                    </svg>
                    <svg className="ic" viewBox="0 0 24 24">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21c0-5 4-7 8-7s8 2 8 7" />
                    </svg>
                  </div>
                </div>

                <div className="el box fb">
                  <div className="fh">
                    <span className="fa">YB</span>
                    <div>
                      <b>YourBrand</b>
                      <small>Sponsored · Public</small>
                    </div>
                  </div>
                  <p>
                    Behind the scenes of our latest brand film. Watch how one
                    idea became a 30-second story. 🎬
                  </p>
                  <div className="fimg"></div>
                  <div className="fr">
                    <span>
                      👍❤️{" "}
                      <b data-count="2400" data-from="120" data-fmt="k">
                        2.4K
                      </b>
                    </span>
                    <span>
                      <b data-count="186" data-from="12">
                        186
                      </b>{" "}
                      comments ·{" "}
                      <b data-count="92" data-from="4">
                        92
                      </b>{" "}
                      shares
                    </span>
                  </div>
                  <div className="fact">
                    <span className="lk">👍 Like</span>
                    <span>💬 Comment</span>
                    <span>↗ Share</span>
                  </div>
                </div>

                <div className="el mon">
                  <div className="scr">
                    <div className="mh">
                      <span>
                        <i></i>
                        <i></i>
                        <i></i>
                      </span>
                      Digital Marketing
                    </div>
                    <div className="mk">
                      <div>
                        <small>Conversion Rate</small>
                        <b
                          data-count="4.5"
                          data-from="0.4"
                          data-dec="1"
                          data-suf="%"
                        >
                          4.5%
                        </b>
                      </div>
                      <div>
                        <small>Click-Through Rate</small>
                        <b
                          data-count="2.1"
                          data-from="0.3"
                          data-dec="1"
                          data-suf="%"
                        >
                          2.1%
                        </b>
                      </div>
                      <div>
                        <small>Engagement Level</small>
                        <b data-count="78" data-from="12" data-suf="%">
                          78%
                        </b>
                      </div>
                      <div>
                        <small>ROI</small>
                        <b data-count="150" data-from="20" data-suf="%">
                          150%
                        </b>
                      </div>
                    </div>
                    <div className="mc">
                      <div className="pn">
                        <small>Web Traffic Analysis</small>
                        <svg
                          className="area"
                          viewBox="0 0 120 70"
                          preserveAspectRatio="none"
                        >
                          <path
                            className="fill"
                            d="M0 60 L20 52 L40 56 L60 36 L80 28 L100 14 L120 4 L120 70 L0 70Z"
                          />
                          <path
                            className="o"
                            pathLength="1"
                            d="M0 62 L20 58 L40 55 L60 50 L80 44 L100 38 L120 30"
                          />
                          <path
                            className="g"
                            pathLength="1"
                            d="M0 60 L20 52 L40 56 L60 36 L80 28 L100 14 L120 4"
                          />
                        </svg>
                      </div>
                      <div className="pn">
                        <small>Traffic Sources</small>
                        <svg className="dnut" viewBox="0 0 42 42">
                          <g transform="rotate(-90 21 21)">
                            <circle cx="21" cy="21" r="15.9" stroke="#2a3b5c" />
                            <circle
                              pathLength="100"
                              cx="21"
                              cy="21"
                              r="15.9"
                              stroke="#43d9a3"
                              strokeDasharray="45 55"
                            />
                            <circle
                              pathLength="100"
                              cx="21"
                              cy="21"
                              r="15.9"
                              stroke="#ff9f43"
                              strokeDasharray="30 70"
                              strokeDashoffset="-45"
                            />
                            <circle
                              pathLength="100"
                              cx="21"
                              cy="21"
                              r="15.9"
                              stroke="#a78bfa"
                              strokeDasharray="25 75"
                              strokeDashoffset="-75"
                            />
                          </g>
                        </svg>
                      </div>
                      <div className="pn">
                        <small>Ad Spend Optimization</small>
                        <div className="bars">
                          <i
                            style={
                              { "--h": "30%", "--i": "0" } as CSSProperties
                            }
                          ></i>
                          <i
                            style={
                              { "--h": "44%", "--i": "1" } as CSSProperties
                            }
                          ></i>
                          <i
                            style={
                              { "--h": "36%", "--i": "2" } as CSSProperties
                            }
                          ></i>
                          <i
                            style={
                              { "--h": "58%", "--i": "3" } as CSSProperties
                            }
                          ></i>
                          <i
                            style={
                              { "--h": "50%", "--i": "4" } as CSSProperties
                            }
                          ></i>
                          <i
                            style={
                              { "--h": "72%", "--i": "5" } as CSSProperties
                            }
                          ></i>
                          <i
                            style={
                              { "--h": "64%", "--i": "6" } as CSSProperties
                            }
                          ></i>
                          <i
                            style={
                              { "--h": "86%", "--i": "7" } as CSSProperties
                            }
                          ></i>
                          <i
                            style={
                              { "--h": "78%", "--i": "8" } as CSSProperties
                            }
                          ></i>
                          <i
                            style={
                              { "--h": "100%", "--i": "9" } as CSSProperties
                            }
                          ></i>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="neck"></div>
                  <div className="base"></div>
                </div>
              </div>
            </div>
            <div className="copy">
              <h3>
                <span className="ln">
                  <span>Make Every Digital</span>
                </span>
                <span className="ln">
                  <span>Interaction Count.</span>
                </span>
              </h3>
              <p className="fade f1">
                We bring search, content, social media and performance marketing together to strengthen your digital presence, engage 
                the right audiences and turn attention into meaningful business outcomes.
              </p>
              <Link className="cta fade f2" href="/services/digital-marketing">
                Explore Digital Marketing ↗
              </Link>
              <p className="demo-note">
                Illustrative marketing dashboard · sample data
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MediaProductionMotion() {
  const ref = useServiceMotion("film");
  return (
    <section
      id="capability-4"
      ref={ref}
      className="fwm-motion-section fwm-motion-film"
      aria-label="Media & Production"
    >
      <div className="wrap">
        <div className="film-head">
  <span className="film-index">04</span>

  <div>
    <h2>MEDIA &amp; PRODUCTION</h2>
    <p>Creative Stories, Brought to Life.</p>
  </div>

  <div className="film-head-actions">
    <ul className="film-service-chips">
      <li>
        <Link href="/services/media-production">
          Film &amp; Video
        </Link>
      </li>

      <li>
        <Link href="/services/media-production">
          UGC &amp; Creators
        </Link>
      </li>
    </ul>

    {/* <button
      type="button"
      className="film-motion-toggle"
      aria-pressed="false"
    >
      Pause film motion
    </button> */}
  </div>
</div>
        <div id="fwm-film">
          <div className="stage" aria-hidden="true">
            <div className="canvas">
              <div className="el strip">
                <div className="frames">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
              </div>
              <div className="el reel">
                <svg viewBox="0 0 200 200">
                  <circle
                    cx="100"
                    cy="100"
                    r="96"
                    fill="#0a1118"
                    stroke="#3b556a"
                    strokeWidth="3"
                  />
                  <g fill="#1b2e3d" stroke="#3b556a" strokeWidth="2">
                    <circle cx="100" cy="42" r="22" />
                    <circle cx="150" cy="71" r="22" />
                    <circle cx="150" cy="129" r="22" />
                    <circle cx="100" cy="158" r="22" />
                    <circle cx="50" cy="129" r="22" />
                    <circle cx="50" cy="71" r="22" />
                  </g>
                  <circle cx="100" cy="100" r="14" fill="#ffb547" />
                </svg>
              </div>
              <div className="el clap">
                <div className="stripes base"></div>
                <div className="stripes arm"></div>
                <div className="body">
                  <span>SCENE 12</span>
                  <span>TAKE 3</span>
                  <span>CAM A</span>
                </div>
              </div>
              <div className="el lens"></div>
              <div className="el rec">REC</div>
              <div className="el tc">00:00:00:00</div>
              <div className="el play"></div>
            </div>
          </div>
          <div className="copy">
            <h3>
              <span className="ln">
                <span>Stories That Capture Attention.Visuals</span>
              </span>
              <span className="ln">
                <span>That Stay With You.</span>
              </span>
            </h3>
            <p className="fade f1">
              We transform ideas into compelling visual content through films,
              videos, reels and creator collaborations—bringing 
              your brand story to life with creativity and purpose.
            </p>
            <ul className="tags fade f2">
              <li>Film & video</li>
              <li>Reels</li>
              <li>Creator content</li>
              <li>Brand films</li>
            </ul>
            <Link className="cta fade f3" href="/services/media-production">
              Explore Media & Production ↗
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WebTechnologyMotion() {
  const ref = useServiceMotion("web");
  return (
    <section
      id="capability-2"
      ref={ref}
      className="fwm-motion-section fwm-motion-web"
      aria-label="Web & Technology"
    >
      <div className="wrap">
        <span className="fwm-visual-disclaimer">
          Illustrative visuals · sample data
        </span>
        <div id="fwm-wt" aria-label="Web and technology">
          <div className="head">
            <span className="num hd">02</span>
            <div className="ttl hd">
              <h2>WEB &amp; TECHNOLOGY</h2>
              <p>
                Create seamless digital experiences and 
                intelligent platforms designed around your business needs and ambitions.
              </p>
            </div>
            <ul className="chips">
              <li>
                <Link href="/services/web-development">
                  Website Development
                </Link>
              </li>
              <li>
                <Link href="/services/ecommerce">E-Commerce</Link>
              </li>
              <li>
                <Link href="/services/technology">Web Applications</Link>
              </li>
            </ul>
          </div>
          <div className="grid">
            <div className="stage" aria-hidden="true">
              <div className="canvas">
                <div className="el ed">
                  <div className="eh">
                    <span className="dots">
                      <i></i>
                      <i></i>
                      <i></i>
                    </span>
                    <b>index.html</b>
                    <span>app.js</span>
                    <span>styles.css</span>
                  </div>
                  <div className="code">
                    <div className="cl" style={{ "--i": "0" } as CSSProperties}>
                      <span className="t">&lt;section</span>{" "}
                      <span className="a">class</span>=
                      <span className="s">"hero"</span>
                      <span className="t">&gt;</span>
                    </div>
                    <div className="cl" style={{ "--i": "1" } as CSSProperties}>
                      {" "}
                      <span className="t">&lt;h1&gt;</span>Your store, always
                      open.<span className="t">&lt;/h1&gt;</span>
                    </div>
                    <div className="cl" style={{ "--i": "2" } as CSSProperties}>
                      {" "}
                      <span className="t">&lt;button</span>{" "}
                      <span className="a">id</span>=
                      <span className="s">"buy"</span>
                      <span className="t">&gt;</span>Shop now
                      <span className="t">&lt;/button&gt;</span>
                    </div>
                    <div className="cl" style={{ "--i": "3" } as CSSProperties}>
                      <span className="t">&lt;/section&gt;</span>
                    </div>
                    <div className="cl" style={{ "--i": "4" } as CSSProperties}>
                      {" "}
                    </div>
                    <div className="cl" style={{ "--i": "5" } as CSSProperties}>
                      <span className="a">.hero</span> &#123;{" "}
                      <span className="t">display</span>:{" "}
                      <span className="s">grid</span>;{" "}
                      <span className="t">gap</span>:{" "}
                      <span className="s">24px</span>; &#125;
                    </div>
                    <div className="cl" style={{ "--i": "6" } as CSSProperties}>
                      {" "}
                    </div>
                    <div className="cl" style={{ "--i": "7" } as CSSProperties}>
                      <span className="k">const</span> cart = [];
                    </div>
                    <div className="cl" style={{ "--i": "8" } as CSSProperties}>
                      buy.onclick = () <span className="k">=&gt;</span>{" "}
                      cart.push(item);
                    </div>
                    <div className="cl" style={{ "--i": "9" } as CSSProperties}>
                      <span className="k">await</span> deploy(
                      <span className="s">"production"</span>);
                    </div>
                  </div>
                  <div className="es">✓ Build passed · 0 errors</div>
                </div>

                <div className="el win br">
                  <div className="bc">
                    <span className="dots">
                      <i></i>
                      <i></i>
                      <i></i>
                    </span>
                    <span className="url">🔒 yourbrand.com</span>
                  </div>
                  <div className="bp">
                    <div
                      className="nav b"
                      style={{ "--d": "0" } as CSSProperties}
                    >
                      <i></i>
                      <i></i>
                      <i></i>
                      <i></i>
                      <em>Cart (3)</em>
                    </div>
                    <div className="hero">
                      <div>
                        <h2
                          className="b"
                          style={{ "--d": "1" } as CSSProperties}
                        >
                          Your store, always open.
                        </h2>
                        <p
                          className="b"
                          style={{ "--d": "2" } as CSSProperties}
                        >
                          Fast pages, secure checkout and a site that grows with
                          your business.
                        </p>
                        <button
                          className="b"
                          style={{ "--d": "3" } as CSSProperties}
                          tabIndex={-1}
                          type="button"
                        >
                          Shop now
                        </button>
                      </div>
                      <div
                        className="himg b"
                        style={{ "--d": "2" } as CSSProperties}
                      ></div>
                    </div>
                    <div className="fts">
                      <div
                        className="ft b"
                        style={{ "--d": "4" } as CSSProperties}
                      >
                        <u></u>
                        <i></i>
                        <i></i>
                      </div>
                      <div
                        className="ft b"
                        style={{ "--d": "5" } as CSSProperties}
                      >
                        <u></u>
                        <i></i>
                        <i></i>
                      </div>
                      <div
                        className="ft b"
                        style={{ "--d": "6" } as CSSProperties}
                      >
                        <u></u>
                        <i></i>
                        <i></i>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="el tool lh">
                  <h5>Site audit</h5>
                  <div className="scs">
                    <div className="sc">
                      <svg viewBox="0 0 42 42">
                        <g transform="rotate(-90 21 21)">
                          <circle className="tk" cx="21" cy="21" r="15.9" />
                          <circle
                            className="pg"
                            pathLength="100"
                            style={{ strokeDasharray: "98 2" } as CSSProperties}
                            cx="21"
                            cy="21"
                            r="15.9"
                          />
                        </g>
                      </svg>
                      <b data-count="98">98</b>
                      <small>Speed</small>
                    </div>
                    <div className="sc">
                      <svg viewBox="0 0 42 42">
                        <g transform="rotate(-90 21 21)">
                          <circle className="tk" cx="21" cy="21" r="15.9" />
                          <circle
                            className="pg"
                            pathLength="100"
                            style={
                              { strokeDasharray: "100 0" } as CSSProperties
                            }
                            cx="21"
                            cy="21"
                            r="15.9"
                          />
                        </g>
                      </svg>
                      <b data-count="100">100</b>
                      <small>Access.</small>
                    </div>
                    <div className="sc">
                      <svg viewBox="0 0 42 42">
                        <g transform="rotate(-90 21 21)">
                          <circle className="tk" cx="21" cy="21" r="15.9" />
                          <circle
                            className="pg"
                            pathLength="100"
                            style={
                              { strokeDasharray: "100 0" } as CSSProperties
                            }
                            cx="21"
                            cy="21"
                            r="15.9"
                          />
                        </g>
                      </svg>
                      <b data-count="100">100</b>
                      <small>Security</small>
                    </div>
                    <div className="sc">
                      <svg viewBox="0 0 42 42">
                        <g transform="rotate(-90 21 21)">
                          <circle className="tk" cx="21" cy="21" r="15.9" />
                          <circle
                            className="pg"
                            pathLength="100"
                            style={
                              { strokeDasharray: "100 0" } as CSSProperties
                            }
                            cx="21"
                            cy="21"
                            r="15.9"
                          />
                        </g>
                      </svg>
                      <b data-count="100">100</b>
                      <small>SEO</small>
                    </div>
                  </div>
                </div>

                <div className="el win st">
                  <div className="ord">
                    <i>✓</i> New order · ₹2,499
                  </div>
                  <div className="sh">
                    <b>YourBrand Store</b>
                    <span className="q"></span>
                    <span className="cart">
                      <svg viewBox="0 0 24 24">
                        <path d="M3 4h3l2 12h10l2-8H7" />
                        <circle cx="9" cy="20" r="1.3" />
                        <circle cx="17" cy="20" r="1.3" />
                      </svg>
                      <em data-count="12">12</em>
                    </span>
                  </div>
                  <div className="pds">
                    <div className="pd" style={{ "--i": "0" } as CSSProperties}>
                      <div
                        className="pi"
                        style={
                          {
                            background:
                              "linear-gradient(135deg,#f9c74f,#f3722c)",
                          } as CSSProperties
                        }
                      ></div>
                      <b>Classic Tee</b>
                      <div>
                        ₹1,299{" "}
                        <button tabIndex={-1} type="button">
                          Add
                        </button>
                      </div>
                    </div>
                    <div className="pd" style={{ "--i": "1" } as CSSProperties}>
                      <div
                        className="pi"
                        style={
                          {
                            background:
                              "linear-gradient(135deg,#577590,#277da1)",
                          } as CSSProperties
                        }
                      ></div>
                      <b>Canvas Bag</b>
                      <div>
                        ₹1,899{" "}
                        <button tabIndex={-1} type="button">
                          Add
                        </button>
                      </div>
                    </div>
                    <div className="pd" style={{ "--i": "2" } as CSSProperties}>
                      <div
                        className="pi"
                        style={
                          {
                            background:
                              "linear-gradient(135deg,#90be6d,#43aa8b)",
                          } as CSSProperties
                        }
                      ></div>
                      <b>Water Bottle</b>
                      <div>
                        ₹899{" "}
                        <button tabIndex={-1} type="button">
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="ss">
                    <div>
                      <small>Orders today</small>
                      <b data-count="1284" data-fmt="int">
                        1,284
                      </b>
                    </div>
                    <div>
                      <small>Revenue</small>
                      <b
                        data-count="8.6"
                        data-dec="1"
                        data-pre="₹"
                        data-suf="L"
                      >
                        ₹8.6L
                      </b>
                    </div>
                    <div>
                      <small>Conversion</small>
                      <b
                        data-count="3.8"
                        data-from="1.1"
                        data-dec="1"
                        data-suf="%"
                      >
                        3.8%
                      </b>
                    </div>
                  </div>
                </div>

                <div className="el win ap">
                  <div className="sb">
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                  <div className="am">
                    <div>
                      <h5>Orders</h5>
                      <div
                        className="tr"
                        style={{ "--i": "0" } as CSSProperties}
                      >
                        <s>AM</s>
                        <b>Aarav Mehta</b>
                        <span>₹4,200</span>
                        <em>Paid</em>
                      </div>
                      <div
                        className="tr"
                        style={{ "--i": "1" } as CSSProperties}
                      >
                        <s>PN</s>
                        <b>Priya Nair</b>
                        <span>₹2,899</span>
                        <em className="sp">Shipped</em>
                      </div>
                      <div
                        className="tr"
                        style={{ "--i": "2" } as CSSProperties}
                      >
                        <s>RD</s>
                        <b>Rohan Das</b>
                        <span>₹1,560</span>
                        <em>Paid</em>
                      </div>
                      <div
                        className="tr"
                        style={{ "--i": "3" } as CSSProperties}
                      >
                        <s>SK</s>
                        <b>Sara Khan</b>
                        <span>₹5,340</span>
                        <em className="pe">Pending</em>
                      </div>
                    </div>
                    <div className="au">
                      <small>Active users</small>
                      <b data-count="24800" data-from="1200" data-fmt="k">
                        24.8K
                      </b>
                      <svg viewBox="0 0 100 60" preserveAspectRatio="none">
                        <path
                          className="fl"
                          d="M0 50 L20 44 L40 46 L60 30 L80 18 L100 4 L100 60 L0 60Z"
                        />
                        <path
                          className="ln"
                          pathLength="1"
                          d="M0 50 L20 44 L40 46 L60 30 L80 18 L100 4"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="el tool dp">
                  <h5>Deployed to production</h5>
                  <div className="dr">
                    <i>✓</i>Build
                  </div>
                  <div className="dr">
                    <i>✓</i>Tests passed
                  </div>
                  <div className="dr">
                    <i>✓</i>Live worldwide
                  </div>
                  <div className="dm">
                    <div>
                      <small>Load time</small>
                      <b
                        data-count="0.9"
                        data-from="3.4"
                        data-dec="1"
                        data-suf="s"
                      >
                        0.9s
                      </b>
                    </div>
                    <div>
                      <small>Uptime</small>
                      <b
                        data-count="99.99"
                        data-from="90"
                        data-dec="2"
                        data-suf="%"
                      >
                        99.99%
                      </b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="copy">
              <h3>
                <span className="ln">
                  <span>Digital Platforms That Work </span>
                </span>
                <span className="ln">
                  <span>as Hard as Your Business.</span>
                </span>
              </h3>
              <p className="fade f1">
                From business websites and online stores to custom applications, we build digital solutions that simplify 
                interactions, streamline processes and adapt as your business grows.
              </p>
              <Link className="cta fade f2" href="/services/web-development">
                Explore Web &amp; Technology ↗
              </Link>
              <p className="demo-note">Illustrative interface · sample data</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OfflineMediaMotion() {
  const ref = useServiceMotion("offline");
  return (
    <section
      id="capability-5"
      ref={ref}
      className="fwm-motion-section fwm-motion-offline"
      aria-label="Offline Media"
    >
      <div className="wrap">
        <span className="fwm-visual-disclaimer">
          Illustrative visuals · sample data
        </span>
        <div id="fwm-om" aria-label="Offline media">
          <div className="head">
            <span className="num hd">05</span>
            <div className="ttl hd">
              <h2>OFFLINE MEDIA</h2>
              <p>Bring your brand into the physical spaces people see, visit and experience every day.</p>
            </div>
            <ul className="chips">
  <li>
    <Link href="/services/offline-media">
      Outdoor &amp; Hoardings
    </Link>
  </li>

  <li>
    <Link href="/services/offline-media">
      Brochures
    </Link>
  </li>

  <li>
    <Link href="/services/offline-media">
      Brochures &amp; Flyers
    </Link>
  </li>

  <li>
    <Link href="/services/offline-media">
      Print &amp; Packaging
    </Link>
  </li>
</ul>
          </div>
          <div className="grid">
            <div className="stage" aria-hidden="true">
              <div className="canvas">
                <div className="el hoard">
                  <span className="tag">Outdoor &amp; hoardings</span>
                  <span
                    className="bl"
                    style={
                      {
                        left: "6px",
                        width: "46px",
                        height: "96px",
                      } as CSSProperties
                    }
                  ></span>
                  <span
                    className="bl"
                    style={
                      {
                        left: "60px",
                        width: "34px",
                        height: "64px",
                      } as CSSProperties
                    }
                  ></span>
                  <span
                    className="bl"
                    style={
                      {
                        right: "8px",
                        width: "50px",
                        height: "110px",
                      } as CSSProperties
                    }
                  ></span>
                  <span
                    className="bl"
                    style={
                      {
                        right: "66px",
                        width: "38px",
                        height: "72px",
                      } as CSSProperties
                    }
                  ></span>
                  <span
                    className="pole"
                    style={{ left: "22%" } as CSSProperties}
                  ></span>
                  <span
                    className="pole"
                    style={{ left: "73%" } as CSSProperties}
                  ></span>
                  <div className="board">
                    <span
                      className="lamp"
                      style={{ "--i": "0" } as CSSProperties}
                    ></span>
                    <span
                      className="lamp"
                      style={{ "--i": "1" } as CSSProperties}
                    ></span>
                    <span
                      className="lamp"
                      style={{ "--i": "2" } as CSSProperties}
                    ></span>
                    <span
                      className="lamp"
                      style={{ "--i": "3" } as CSSProperties}
                    ></span>
                    <div className="poster">
                      <div>
                        <h3>Fresh starts here.</h3>
                        <p>New season. New look.</p>
                        <em>Visit Lumen</em>
                      </div>
                      <span className="art"></span>
                      <span
                        className="sp"
                        style={{ "--i": "0" } as CSSProperties}
                      ></span>
                      <span
                        className="sp"
                        style={{ "--i": "1" } as CSSProperties}
                      ></span>
                      <span
                        className="sp"
                        style={{ "--i": "2" } as CSSProperties}
                      ></span>
                      <span
                        className="sp"
                        style={{ "--i": "3" } as CSSProperties}
                      ></span>
                      <span
                        className="sp"
                        style={{ "--i": "4" } as CSSProperties}
                      ></span>
                      <span
                        className="sp"
                        style={{ "--i": "5" } as CSSProperties}
                      ></span>
                      <span
                        className="sp"
                        style={{ "--i": "6" } as CSSProperties}
                      ></span>
                      <span
                        className="sp"
                        style={{ "--i": "7" } as CSSProperties}
                      ></span>
                      <span className="glow"></span>
                    </div>
                  </div>
                  <span className="ground"></span>
                  <span className="stat">
                    <span data-count="1.2" data-dec="1" data-suf="M">
                      1.2M
                    </span>{" "}
                    daily views
                  </span>
                </div>

                <div className="el bro">
                  <h5>Brochure</h5>
                  <div className="fold">
                    <div className="p p1">
                      <div className="im"></div>
                      <b>LUMEN</b>
                      <i></i>
                      <i className="s"></i>
                      <i></i>
                      <div className="p p2">
                        <div className="r">
                          <u></u>
                          <span>
                            <i></i>
                            <i className="s"></i>
                          </span>
                        </div>
                        <div className="r">
                          <u></u>
                          <span>
                            <i></i>
                            <i className="s"></i>
                          </span>
                        </div>
                        <div className="r">
                          <u></u>
                          <span>
                            <i></i>
                            <i className="s"></i>
                          </span>
                        </div>
                        <div className="r">
                          <u></u>
                          <span>
                            <i></i>
                            <i className="s"></i>
                          </span>
                        </div>
                        <div className="p p3">
                          <b>VISIT US</b>
                          <i></i>
                          <i className="s"></i>
                          <div className="qr"></div>
                          <i></i>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="cap">
                    <span>Tri-fold · A4</span>
                    <span>Print-ready ✓</span>
                  </div>
                </div>

                <div className="el fly">
                  <h5>Flyers</h5>
                  <div className="fys">
                    <div className="fy" style={{ "--i": "0" } as CSSProperties}>
                      GRAND
                      <br />
                      OPENING<strong>Sat 12</strong>
                    </div>
                    <div className="fy" style={{ "--i": "1" } as CSSProperties}>
                      <div className="im"></div>
                      <i></i>
                      <i></i>
                      <i style={{ width: "60%" } as CSSProperties}></i>
                    </div>
                    <div className="fy" style={{ "--i": "2" } as CSSProperties}>
                      SEASON SALE<strong>30%</strong>OFF
                    </div>
                  </div>
                  <div className="fc">
                    <b data-count="12000" data-fmt="int">
                      12,000
                    </b>
                    <small>handed out</small>
                  </div>
                </div>

                <div className="el box">
                  <h5>Packaging</h5>
                  <div className="scene">
                    <div className="cube">
                      <div className="f a">LUMEN</div>
                      <div className="f b"></div>
                      <div className="f c"></div>
                      <div className="f d"></div>
                      <div className="f e"></div>
                    </div>
                  </div>
                  <div className="pk">
                    <span style={{ "--i": "0" } as CSSProperties}>Boxes</span>
                    <span style={{ "--i": "1" } as CSSProperties}>Labels</span>
                    <span style={{ "--i": "2" } as CSSProperties}>Bags</span>
                    <b>
                      <span
                        style={
                          {
                            opacity: "1",
                            border: "0",
                            padding: "0",
                          } as CSSProperties
                        }
                        data-count="25"
                        data-suf="K packs"
                      >
                        25K packs
                      </span>
                    </b>
                  </div>
                </div>

                <div className="el prs">
                  <h5>Print production</h5>
                  <div className="pw">
                    <div className="sheet">
                      <span className="cm"></span>
                      <span className="cm"></span>
                      <span className="cm"></span>
                      <span className="cm"></span>
                      <div className="art">
                        <i
                          style={
                            { top: "100px", width: "70%" } as CSSProperties
                          }
                        ></i>
                        <i
                          style={
                            { top: "112px", width: "50%" } as CSSProperties
                          }
                        ></i>
                      </div>
                      <span className="roll"></span>
                      <div className="cmyk">
                        <i></i>
                        <i></i>
                        <i></i>
                        <i></i>
                      </div>
                      <span className="reg"></span>
                    </div>
                    <div className="inks">
                      <div className="ik">
                        <span>C</span>
                        <div>
                          <i
                            style={
                              {
                                "--i": "0",
                                "--w": "82%",
                                background: "#1fb5e8",
                              } as CSSProperties
                            }
                          ></i>
                        </div>
                      </div>
                      <div className="ik">
                        <span>M</span>
                        <div>
                          <i
                            style={
                              {
                                "--i": "1",
                                "--w": "76%",
                                background: "#e5338f",
                              } as CSSProperties
                            }
                          ></i>
                        </div>
                      </div>
                      <div className="ik">
                        <span>Y</span>
                        <div>
                          <i
                            style={
                              {
                                "--i": "2",
                                "--w": "90%",
                                background: "#f6d33c",
                              } as CSSProperties
                            }
                          ></i>
                        </div>
                      </div>
                      <div className="ik">
                        <span>K</span>
                        <div>
                          <i
                            style={
                              {
                                "--i": "3",
                                "--w": "64%",
                                background: "#222",
                              } as CSSProperties
                            }
                          ></i>
                        </div>
                      </div>
                      <div className="sc">
                        <b data-count="50000" data-fmt="int">
                          50,000
                        </b>
                        <small>sheets printed</small>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="el map">
                  <h5>Outdoor sites</h5>
                  <div className="mpv">
                    <u
                      style={
                        {
                          left: "8%",
                          top: "10%",
                          width: "50px",
                          height: "24px",
                        } as CSSProperties
                      }
                    ></u>
                    <u
                      style={
                        {
                          left: "66%",
                          top: "60%",
                          width: "60px",
                          height: "30px",
                        } as CSSProperties
                      }
                    ></u>
                    <u
                      style={
                        {
                          left: "40%",
                          top: "70%",
                          width: "36px",
                          height: "20px",
                        } as CSSProperties
                      }
                    ></u>
                    <span
                      className="pin"
                      style={
                        { "--i": "0", left: "12%", top: "30%" } as CSSProperties
                      }
                    ></span>
                    <span
                      className="pin"
                      style={
                        { "--i": "1", left: "30%", top: "58%" } as CSSProperties
                      }
                    ></span>
                    <span
                      className="pin"
                      style={
                        { "--i": "2", left: "44%", top: "22%" } as CSSProperties
                      }
                    ></span>
                    <span
                      className="pin"
                      style={
                        { "--i": "3", left: "56%", top: "52%" } as CSSProperties
                      }
                    ></span>
                    <span
                      className="pin"
                      style={
                        { "--i": "4", left: "70%", top: "26%" } as CSSProperties
                      }
                    ></span>
                    <span
                      className="pin"
                      style={
                        { "--i": "5", left: "84%", top: "48%" } as CSSProperties
                      }
                    ></span>
                    <span
                      className="pin"
                      style={
                        { "--i": "6", left: "76%", top: "72%" } as CSSProperties
                      }
                    ></span>
                  </div>
                  <div className="ms">
                    <div>
                      <small>Sites live</small>
                      <b data-count="42">42</b>
                    </div>
                    <div>
                      <small>Impressions</small>
                      <b data-count="4.8" data-dec="1" data-suf="M">
                        4.8M
                      </b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="copy">
              <h3>
                <span className="ln">
                  <span>Make Your Brand Visible</span>
                </span>
                <span className="ln">
                  <span>Beyond the Screen.</span>
                </span>
              </h3>
              <p className="fade f1">
                From impactful outdoor displays to thoughtfully crafted print and packaging, we create physical brand 
                experiences that command attention and carry your identity into the world.
              </p>
              <Link className="cta fade f2" href="/services/offline-media">
                Explore Offline Media ↗
              </Link>
              <p className="demo-note">
                Illustrative campaign mockups · sample data
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StrategyBrandMotion() {
  const ref = useServiceMotion("strategy");
  return (
    <section
      id="capability-1"
      ref={ref}
      className="fwm-motion-section fwm-motion-strategy"
      aria-label="Strategy & Brand"
    >
      <div className="wrap">
        <span className="fwm-visual-disclaimer">
          Illustrative visuals · sample data
        </span>
        <div id="fwm-sb" aria-label="Strategy and brand">
          <div className="head">
            <span className="num hd">01</span>
            <div className="ttl hd">
              <h2>STRATEGY &amp; BRAND</h2>
              <p>
                Build a strong foundation for your brand through 
                clear strategy, purposeful positioning and a distinctive identity.
              </p>
            </div>
            <ul className="chips">
              <li>
                <Link href="/services/strategy">Strategy</Link>
              </li>
              <li>
                <Link href="/services/branding">Branding &amp; Identity</Link>
              </li>
            </ul>
          </div>
          <div className="grid">
            <div className="stage" aria-hidden="true">
              <div className="canvas">
                <div className="el lg">
                  <h5>Logo design</h5>
                  <svg className="lgs" viewBox="0 0 200 160">
                    <g className="cg">
                      <path
                        className="dr gd"
                        pathLength="1"
                        style={{ "--d": "0" } as CSSProperties}
                        d="M100 4V130"
                      />
                      <path
                        className="dr gd"
                        pathLength="1"
                        style={{ "--d": "0" } as CSSProperties}
                        d="M30 67H170"
                      />
                      <path
                        className="dr gd"
                        pathLength="1"
                        style={{ "--d": "1" } as CSSProperties}
                        d="M50 17L150 117"
                      />
                      <path
                        className="dr gd"
                        pathLength="1"
                        style={{ "--d": "1" } as CSSProperties}
                        d="M150 17L50 117"
                      />
                      <circle
                        className="dr co"
                        pathLength="1"
                        style={{ "--d": "2" } as CSSProperties}
                        cx="100"
                        cy="67"
                        r="58"
                      />
                      <circle
                        className="dr co"
                        pathLength="1"
                        style={{ "--d": "3" } as CSSProperties}
                        cx="100"
                        cy="67"
                        r="36"
                      />
                    </g>
                    <path
                      className="dr lo"
                      pathLength="1"
                      style={{ "--d": "4" } as CSSProperties}
                      d="M100 22C140 32 150 82 100 112C60 82 60 37 100 22Z"
                    />
                    <path
                      className="lf"
                      d="M100 22C140 32 150 82 100 112C60 82 60 37 100 22Z"
                    />
                    <path
                      className="vn"
                      d="M100 108V52"
                      stroke="#fff"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <g className="hn cg">
                      <path
                        className="hl"
                        d="M100 22L140 32M100 112L150 82M100 112L60 82M100 22L60 37"
                      />
                      <circle className="cp" cx="140" cy="32" r="2.6" />
                      <circle className="cp" cx="150" cy="82" r="2.6" />
                      <circle className="cp" cx="60" cy="82" r="2.6" />
                      <circle className="cp" cx="60" cy="37" r="2.6" />
                      <rect className="pt" x="96" y="18" width="8" height="8" />
                      <rect
                        className="pt"
                        x="96"
                        y="108"
                        width="8"
                        height="8"
                      />
                    </g>
                    <text className="wm" x="100" y="152" textAnchor="middle">
                      LUMEN
                    </text>
                  </svg>
                  <div className="vr">
                    <span
                      className="vt"
                      style={{ "--i": "0" } as CSSProperties}
                    ></span>
                    <span
                      className="vt"
                      style={{ "--i": "1" } as CSSProperties}
                    ></span>
                    <span
                      className="vt"
                      style={{ "--i": "2" } as CSSProperties}
                    ></span>
                  </div>
                </div>

                <div className="el pal">
                  <h5>Color theme</h5>
                  <div className="sws">
                    <div
                      className="sw"
                      style={
                        {
                          "--h": "150px",
                          "--i": "0",
                          background: "#1d5a2a",
                        } as CSSProperties
                      }
                    >
                      <span style={{ "--i": "0" } as CSSProperties}>Aa</span>
                    </div>
                    <div
                      className="sw"
                      style={
                        {
                          "--h": "150px",
                          "--i": "1",
                          background: "#5fc23c",
                          color: "#141414",
                        } as CSSProperties
                      }
                    >
                      <span style={{ "--i": "1" } as CSSProperties}>Aa</span>
                    </div>
                    <div
                      className="sw"
                      style={
                        {
                          "--h": "150px",
                          "--i": "2",
                          background: "#e8eed7",
                          color: "#141414",
                          boxShadow: "inset 0 0 0 1px #d4dac3",
                        } as CSSProperties
                      }
                    >
                      <span style={{ "--i": "2" } as CSSProperties}>Aa</span>
                    </div>
                    <div
                      className="sw"
                      style={
                        {
                          "--h": "150px",
                          "--i": "3",
                          background: "#f3d36b",
                          color: "#141414",
                        } as CSSProperties
                      }
                    >
                      <span style={{ "--i": "3" } as CSSProperties}>Aa</span>
                    </div>
                    <div
                      className="sw"
                      style={
                        {
                          "--h": "150px",
                          "--i": "4",
                          background: "#141414",
                        } as CSSProperties
                      }
                    >
                      <span style={{ "--i": "4" } as CSSProperties}>Aa</span>
                    </div>
                  </div>
                  <div className="names">
                    <div style={{ "--i": "0" } as CSSProperties}>
                      <b>Forest</b>
                      <small>#1D5A2A</small>
                    </div>
                    <div style={{ "--i": "1" } as CSSProperties}>
                      <b>Leaf</b>
                      <small>#5FC23C</small>
                    </div>
                    <div style={{ "--i": "2" } as CSSProperties}>
                      <b>Mist</b>
                      <small>#E8EED7</small>
                    </div>
                    <div style={{ "--i": "3" } as CSSProperties}>
                      <b>Sun</b>
                      <small>#F3D36B</small>
                    </div>
                    <div style={{ "--i": "4" } as CSSProperties}>
                      <b>Ink</b>
                      <small>#141414</small>
                    </div>
                  </div>
                  <div className="ct">
                    <i>AA</i>
                    <span>Contrast</span>
                    <em data-count="7.2" data-dec="1" data-suf=":1">
                      7.2:1
                    </em>
                  </div>
                </div>

                <div className="el bd">
                  <h5>Brand identity</h5>
                  <div className="c c1">
                    <span>LUMEN</span>
                  </div>
                  <div className="c c2">
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                  <div className="ic"></div>
                  <div className="tp">
                    <b>Aa</b>
                    <small>
                      Manrope
                      <br />
                      Bold · Regular
                    </small>
                    <span className="pl">
                      <span style={{ "--i": "0" } as CSSProperties}>Clear</span>
                      <span style={{ "--i": "1" } as CSSProperties}>Warm</span>
                      <span style={{ "--i": "2" } as CSSProperties}>Bold</span>
                    </span>
                  </div>
                </div>

                <div className="el rm">
                  <h5>Growth plan</h5>
                  <div className="rl">
                    <div className="ph" style={{ "--i": "0" } as CSSProperties}>
                      <div className="nd">1</div>
                      <b>Discover</b>
                      <small>Weeks 1–2</small>
                      <div className="dl">Audience and competitor audit</div>
                    </div>
                    <div className="ph" style={{ "--i": "1" } as CSSProperties}>
                      <div className="nd">2</div>
                      <b>Position</b>
                      <small>Weeks 3–4</small>
                      <div className="dl">Brand promise and messaging</div>
                    </div>
                    <div className="ph" style={{ "--i": "2" } as CSSProperties}>
                      <div className="nd">3</div>
                      <b>Launch</b>
                      <small>Weeks 5–8</small>
                      <div className="dl">Identity rollout and campaigns</div>
                    </div>
                    <div className="ph" style={{ "--i": "3" } as CSSProperties}>
                      <div className="nd">4</div>
                      <b>Scale</b>
                      <small>Month 3 on</small>
                      <div className="dl">Channels, content, optimisation</div>
                    </div>
                  </div>
                  <div className="pb">
                    <p>
                      <span>Plan completion</span>
                      <span data-count="100" data-suf="%">
                        100%
                      </span>
                    </p>
                    <div>
                      <i></i>
                    </div>
                  </div>
                </div>

                <div className="el gl">
                  <h5>Growth strategy</h5>
                  <svg
                    className="gs"
                    viewBox="0 0 100 60"
                    preserveAspectRatio="none"
                  >
                    <path
                      className="fl"
                      d="M0 52L20 46L40 48L60 30L80 18L100 4V60H0Z"
                    />
                    <path
                      className="ln"
                      pathLength="1"
                      d="M0 52L20 46L40 48L60 30L80 18L100 4"
                    />
                  </svg>
                  <div
                    className="kr"
                    style={{ "--i": "0", "--w": "86%" } as CSSProperties}
                  >
                    <p>
                      <span>Brand awareness</span>
                      <b data-count="240" data-pre="+" data-suf="%">
                        +240%
                      </b>
                    </p>
                    <div>
                      <i style={{ "--i": "0" } as CSSProperties}></i>
                    </div>
                  </div>
                  <div className="kr" style={{ "--w": "68%" } as CSSProperties}>
                    <p>
                      <span>Qualified leads</span>
                      <b data-count="180" data-pre="+" data-suf="%">
                        +180%
                      </b>
                    </p>
                    <div>
                      <i style={{ "--i": "1" } as CSSProperties}></i>
                    </div>
                  </div>
                  <div className="kr" style={{ "--w": "52%" } as CSSProperties}>
                    <p>
                      <span>Revenue</span>
                      <b data-count="120" data-pre="+" data-suf="%">
                        +120%
                      </b>
                    </p>
                    <div>
                      <i style={{ "--i": "2" } as CSSProperties}></i>
                    </div>
                  </div>
                </div>

                <div className="el pm">
                  <h5>Positioning</h5>
                  <div className="mp">
                    <div className="q"></div>
                    <small className="t">Premium</small>
                    <small className="b">Value</small>
                    <small className="l">Classic</small>
                    <small className="r">Modern</small>
                    <span
                      className="cd"
                      style={
                        { "--i": "0", left: "20%", top: "30%" } as CSSProperties
                      }
                    ></span>
                    <span
                      className="cd"
                      style={
                        { "--i": "1", left: "36%", top: "62%" } as CSSProperties
                      }
                    ></span>
                    <span
                      className="cd"
                      style={
                        { "--i": "2", left: "66%", top: "72%" } as CSSProperties
                      }
                    ></span>
                    <span
                      className="cd"
                      style={
                        { "--i": "3", left: "80%", top: "58%" } as CSSProperties
                      }
                    ></span>
                    <span className="you"></span>
                  </div>
                  <p className="cap">Own the modern, premium space</p>
                </div>
              </div>
            </div>
            <div className="copy">
              <h3>
                <span className="ln">
                  <span>A Brand and a Roadmap</span>
                </span>
                <span className="ln">
                  <span>for Growth.</span>
                </span>
              </h3>
              <p className="fade f1">
                We define what your brand stands for, how it is positioned and what makes 
                it distinctive. From shaping its voice and visual identity to charting
                 its growth, we create a clear foundation for the journey ahead.
              </p>
              <Link className="cta fade f2" href="/services/strategy">
                Explore Strategy &amp; Brand ↗
              </Link>
              <p className="demo-note">
                Illustrative brand concept · sample targets
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
