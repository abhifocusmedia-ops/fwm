"use client";
import { useState } from "react";
import { projectWebsite } from "@/lib/project-websites";

const logos: [string, string, string?][] = [
  ["Akshara Vidyalayam", "Akshara Vidyalayam.webp", ""],
  ["Amaravati Galam", "amaravatigalam.png", ""],
  ["AnTeRa", "Antera.png", projectWebsite("antera")],
  ["NAREDCO", "ap-naredco.png", projectWebsite("naredco")],
  ["APEPDCL", "apepdcl.png", "https://www.apeasternpower.com/"],
  ["Sri Bhramara", "bankers.webp", projectWebsite("sri-bhramara")],
  ["Fortius", "Fortius.png", "https://www.fsaatl.com/"],
  ["Gosalites", "gosalites.png", projectWebsite("gosalites")],
  ["Kanaka Mahalakshmi Silks", "kanaka.webp", ""],
  ["KHIT", "KHIT.png", projectWebsite("khit")],
  ["KITS Akshar", "kits-akshar.png", "https://www.kitsakshar.ac.in/"],
  ["KITS Guntur", "kits-guntur.png", projectWebsite("kits")],
  ["More Than Pickleball", "more-than-pickle-Ball.png", "https://www.morethanpball.com/"],
  ["Mourya Constructions", "mourya.webp", ""],
  ["Sujana Foundation", "Sujana.png", projectWebsite("sujana")],
  ["Sunshine Spaces", "sunshine.png", ""],
  ["Sai Tirumula", "tirumula.webp", ""],
  ["Yaganti", "yaganti.webp", "https://www.yagantigroup.com/"],
  ["Green FMC", "greenfmc.png", ""],
];
function ClientLogo({
  name,
  file,
  website,
  duplicate = false,
}: {
  name: string;
  file: string;
  website?: string;
  duplicate?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  const content = failed ? (
    <span>{name}</span>
  ) : (
    <img
      src={"/images/carousel-logos/" + encodeURIComponent(file)}
      alt={name}
      onError={() => setFailed(true)}
    />
  );

  return website ? (
    <a
      className="home-logo"
      href={website}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${name} website (opens in new tab)`}
      tabIndex={duplicate ? -1 : 0}
    >
      {content}
    </a>
  ) : (
    <div className="home-logo">{content}</div>
  );
}
export function BrandCarousel() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      id="home-brands"
      className="home-brands"
      aria-label="Our client brands"
    >
      <div className="brand-strip-heading">
        <h2>BRANDS WE’VE BUILT WITH</h2>
        <button
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play client carousel" : "Pause client carousel"}
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <div className="brand-strip-window">
        <div className={"brand-strip-track" + (paused ? " paused" : "")}>
          {[0, 1].map((n) => (
            <div
              className="brand-strip-group"
              key={n}
              aria-hidden={n === 1 ? true : undefined}
            >
              {logos.map(([name, file, website], i) => (
                <ClientLogo
                  key={i}
                  name={name}
                  file={file}
                  website={website ?? ""}
                  duplicate={n === 1}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
