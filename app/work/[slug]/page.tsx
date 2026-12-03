import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { projectWebsite } from "@/lib/project-websites";
import { projectGallery } from "@/lib/project-gallery";
import "./project-detail.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) return {};
  return { title: project.title + " | Our Work", description: `Explore selected ${project.title} portfolio artwork by Focus Web Media.` };
}
export default async function Project({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex(p => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const website = projectWebsite(slug);
  const gallery = (projectGallery[slug] ?? []).filter(src => src !== project.image);
  const next = projects[(index + 1) % projects.length];
  return (
    <article className="fwm-project-detail fwm-editorial">
      <header className="fwm-project-hero">
        <div className="wrap">
          <Link href="/work#work-gallery" className="fwm-project-back"><ArrowLeft size={17} /> All work</Link>
          <div className="fwm-project-intro">
            <span className="editorial-kicker">OUR WORK / {project.category}</span>
            <h1 className="editorial-display">{project.title}</h1>
            {website && <a className="fwm-project-visit" href={website} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight size={18} /></a>}
          </div>
        </div>
      </header>
      <section className="fwm-project-art" aria-label={`${project.title} portfolio`}>
        <div className="wrap">
          <div className="fwm-project-cover"><img src={project.image} alt={`${project.title} featured portfolio artwork`} fetchPriority="high" /></div>
          {gallery.length > 0 && <>
            <div className="fwm-project-gallery-head"><span className="editorial-kicker">SELECTED ARTWORK</span><h2 className="editorial-title">The work.</h2></div>
            <div className="fwm-project-gallery">{gallery.map((src, i) => <figure key={src}><img src={src} alt={`${project.title} portfolio artwork ${i + 1}`} loading="lazy" decoding="async" /></figure>)}</div>
          </>}
        </div>
      </section>
      <section className="fwm-project-next"><div className="wrap"><span className="editorial-kicker">NEXT PROJECT</span><Link href={`/work/${next.slug}`}><span>{next.title}</span><ArrowUpRight aria-hidden="true" /></Link><Link className="fwm-project-back" href="/work#work-gallery"><ArrowLeft size={17} /> All work</Link></div></section>
    </article>
  );
}
