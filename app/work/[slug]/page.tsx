import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { projectWebsite } from "@/lib/project-websites";
import { projectGallery } from "@/lib/project-gallery";
import { ProjectArtworkShowcase } from "@/components/project-artwork-showcase";
import GosalitesDetail from "@/components/work/GosalitesDetail";
import KanakaDetail from "@/components/work/KanakaDetail";
import "./project-detail.css";

const projectLogos: Record<string, string> = {
  gosalites: "/images/project-logos/gosalites.png",
  antera: "/images/project-logos/antera.png",
  naredco: "/images/project-logos/naredco.png",
  khit: "/images/project-logos/khit.png",
  kits: "/images/project-logos/kits.png",
  sujana: "/images/project-logos/sujana.png",
  luxurio: "/images/project-logos/luxurio.png",
  kanaka: "/images/project-logos/kanaka.png",
};

const projectDescriptions: Record<string, string> = {
  gosalites:
    "Website and app design, brochures, print advertisements and social media creatives for medical education.",
  vikaas:
    "Healthcare communication across ambulance branding, patient stationery, hospital signage, outdoor and print advertising.",
  luxurio:
    "Digital presentation and property marketing through website mockups, stationery, flyers and social media creatives.",
  antera:
    "Restaurant promotional artwork, visiting cards, launch flyers and social media creatives.",
  naredco: "A selected visual from our offline media portfolio.",
  "sri-bhramara":
    "A selection of real estate social media creatives designed to communicate property features and promotions.",
  khit: "A selected visual from our institutional communication portfolio.",
  kits: "Institutional marketing artwork across outdoor advertising, brochures, calendars, newspaper advertisements and flyers.",
  sujana:
    "Awareness and outreach creatives for the foundation’s community initiatives.",
  kanaka:
    "A distinctive brand identity for Kanaka Mahalakshmi Silks, encompassing logo design, visiting cards, packaging and branded collateral.",
};

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) return {};

  return {
    title: project.title + " | Our Work",
    description:
      projectDescriptions[slug] ??
      `Explore selected ${project.title} portfolio artwork by Focus Web Media.`,
  };
}

export default async function Project({ params }: Props) {
  const { slug } = await params;

  // Custom animated Gosalites work-details page
  if (slug === "gosalites") {
    return <GosalitesDetail />;
  }

  // Custom animated Kanaka work-details page
  if (slug === "kanaka") {
    return <KanakaDetail />;
  }

  // Existing layout for remaining projects
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  if (!project) notFound();

  const website = projectWebsite(slug);
  const gallery = projectGallery[slug] ?? [];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="fwm-project-detail fwm-editorial">
      <section className="fwm-project-hero" aria-labelledby="project-title">
        <div className="wrap">
          <Link href="/work" className="fwm-project-back">
            <ArrowLeft size={17} /> All work
          </Link>

          <div className="fwm-project-intro">
            <span className="editorial-kicker">
              OUR WORK / {project.category}
            </span>

            {projectLogos[slug] && (
              <div className="fwm-project-logo">
                <Image
                  src={projectLogos[slug]}
                  alt={`${project.title} logo`}
                  fill
                  unoptimized
                  sizes="(max-width: 700px) 220px, 300px"
                  style={{ objectFit: "contain" }}
                />
              </div>
            )}

            <h1 id="project-title" className="editorial-display">
              {project.title}
            </h1>

            {website && (
              <a
                className="fwm-project-visit"
                href={website}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit website <ArrowUpRight size={18} />
              </a>
            )}
          </div>
        </div>
      </section>

      <ProjectArtworkShowcase
        title={project.title}
        items={gallery}
        description={projectDescriptions[slug] ?? "Selected portfolio artwork."}
      />

      <section className="fwm-project-next">
        <div className="wrap">
          <span className="editorial-kicker">NEXT PROJECT</span>

          <Link href={`/work/${next.slug}`}>
            <span>{next.title}</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>

          <Link className="fwm-project-back" href="/work">
            <ArrowLeft size={17} /> All work
          </Link>
        </div>
      </section>
    </article>
  );
}
