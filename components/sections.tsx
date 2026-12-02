import { HomeApproach, HomeArtSection } from "./home-refined";
import { CTA, Reveal } from "./ui";
import { clients } from "@/lib/data";
export function PageIntro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">
            <i /> {label}
          </span>
          <h1>{title}</h1>
          <p>{description}</p>
        </Reveal>
      </div>
    </section>
  );
}
export function Process() {
  return (
    <HomeArtSection variant="approach">
      <HomeApproach />
    </HomeArtSection>
  );
}
export function ClientWall({ limit }: { limit?: number }) {
  return (
    <div className="client-grid">
      {clients.slice(0, limit ?? clients.length).map((c) => (
        <div key={c}>{c}</div>
      ))}
    </div>
  );
}
// export function Banner() {
//   return (
//     <section className="banner">
//       <div className="wrap">
//         <h2>
//           Big ideas.
//           <br />
//           One focused team.
//         </h2>
//         <CTA>Tell us your idea</CTA>
//       </div>
//     </section>
//   );
// }
