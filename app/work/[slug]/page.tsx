import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import { projectWebsite } from "@/lib/project-websites";
import { projectGallery } from "@/lib/project-gallery";
import { ProjectMotion } from "@/components/project-motion";
import { ProjectArtworkShowcase } from "@/components/project-artwork-showcase";
import "./project-detail.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) return {};
  return { title: project.title + " | Our Work", description: `Explore selected ${project.title} portfolio artwork by Focus Web Media.` };
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex(p => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const website = projectWebsite(slug);
  const gallery = (projectGallery[slug] ?? []).slice(0, 9);
  const next = projects[(index + 1) % projects.length];
  const nextArtwork = next.slug === "vikaas" ? "/images/project-artwork/vikaas/01.webp" : projectGallery[next.slug]?.[0]?.src;
  const isGosalites = slug === "gosalites";

  return (
    <article className="fwm-work-v3">
      <ProjectMotion key={slug} />
      {/* The site's shared header/navbar remains in app/layout.tsx. No duplicate header. */}
      <div className="wv3-shell">
        <div className="wv3-breadcrumb" data-wv3-reveal="text">
          <Link href="/work">← All work</Link>
          <span>Portfolio / {String(index + 1).padStart(2, "0")}</span>
        </div>
        <section className="wv3-intro" aria-labelledby="wv3-title">
          <div data-wv3-reveal="text">
            <span className="wv3-label"><span className="wv3-dot" /> {project.category}</span>
            <h1 id="wv3-title">{isGosalites ? "Sri Gosalites" : project.title}<span>.</span></h1>
            {isGosalites && <p className="wv3-subtitle">Medical Academy</p>}
          </div>
          <div className="wv3-intro-aside" data-wv3-reveal="text" data-wv3-delay="1">
            {isGosalites && <img className="wv3-logo" src="/images/project-logos/gosalites.png" alt="Sri Gosalites Medical Academy logo" />}
            <p>{isGosalites ? "Website and app design, brochures, print advertisements and social media creatives for medical education." : `Selected creative work for ${project.title}.`}</p>
            {website && <a className="wv3-visit" href={website} target="_blank" rel="noopener noreferrer">Visit website <span aria-hidden="true">↗</span></a>}
          </div>
        </section>
        <ProjectArtworkShowcase key={slug} title={project.title} items={gallery} />
      </div>
      <section className="wv3-next" aria-label="Next project">
        <div className="wv3-shell">
          <div className="wv3-next-top" data-wv3-reveal="text"><span className="wv3-label">Up next</span><Link href="/work">All projects ↗</Link></div>
          <Link href={`/work/${next.slug}`} className="wv3-next-link" data-wv3-reveal="next">
            <div><span className="wv3-next-category">{next.category}</span><h2>{next.title}<span>.</span></h2><span className="wv3-next-caption">Explore project ↗</span></div>
            {nextArtwork ? <img src={nextArtwork} alt="" loading="lazy" /> : <span className="wv3-next-arrow" aria-hidden="true">↗</span>}
          </Link>
        </div>
      </section>
      {/* Leave the site's existing footer and shared layout unchanged. */}
    </article>
  );
}
