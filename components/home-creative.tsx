"use client";
import { useState } from "react";




const logos = [
  ["Akshara Vidyalayam", "Akshara Vidyalayam.webp"],
  ["Sai Tirumula", "tirumula.webp"],
  ["Yaganti", "yaganti.webp"],
  ["Mourya", "mourya.webp"],
  ["Kanaka Mahalakshmi Silks", "kanaka.webp"],
  ["Bankers’ Colony", "bankers.webp"],
];
function ClientLogo({ name, file }: { name: string; file: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="home-logo">
      {failed ? (
        <span>{name}</span>
      ) : (
        <img
          src={"/images/clients/" + encodeURIComponent(file)}
          alt={name}
          onError={() => setFailed(true)}
        />
      )}
    </div>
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
              {[...logos, ...logos].map(([name, file], i) => (
                <ClientLogo key={i} name={name} file={file} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
