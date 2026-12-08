import type { Metadata } from "next";
import { AboutCreative } from "@/components/about-creative";
import "./about.css";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Focus Web Media, an integrated creative and digital partner and a unit of Green FMC Advertising Firm.",
};
export default function About() {
  return (
    <>
      <AboutCreative />
      <div className="fwm-about-approach">
        
      </div>
      
    </>
  );
}

