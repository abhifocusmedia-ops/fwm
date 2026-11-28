import { PageIntro, Process, Banner } from "@/components/sections";
import { Photo, Reveal } from "@/components/ui";
export const metadata = { title: "About" };
export default function About() {
  return (
    <>
      <PageIntro
        label="ABOUT FOCUS"
        title="One team. Many perspectives."
        description="A creative and digital partner built around the way modern brands work."
      />
      <section className="section wrap split">
        <Photo
          src={"/images/about-page.png"}
          alt="Focus Web Media office visual"
        />
        <Reveal>
          <h2>
            Connected by <em>purpose.</em>
          </h2>
          <p>
            Focus Web Media is a unit of Green FMC Advertising Firm. Our
            approach brings brand development, web technology, marketing and
            production into one coordinated team.
          </p>
          <p>
            We believe the strongest creative work starts with understanding the
            business and connecting every decision to a clear objective.
          </p>
        </Reveal>
      </section>
      <Process />
      <Banner />
    </>
  );
}
