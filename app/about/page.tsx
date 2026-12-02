import type { Metadata } from "next";
// import { HomeApproach } from "@/components/home-refined";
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
        {/* <HomeApproach /> */}
      </div>
      {/* <AboutClosing /> */}
    </>
  );
}
// function AboutClosing() {
//   return (
//     <section className="fwm-about-closing">
//       <div className="wrap">
//         <div className="fwm-about-closing-copy">
//           <span className="fwm-about-kicker">
//             LET’S WORK TOGETHER
//           </span>
//           <h2>
//             Different perspectives.
//             <br />
//             One focused partner.
//           </h2>
//         </div>

//         <a className="button" href="/contact">
//           Start a conversation
//           <span aria-hidden="true">↗</span>
//         </a>
//       </div>
//     </section>
//   );
// }
