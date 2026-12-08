import { services, projects } from "@/lib/data";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/service-detail";
import { serviceDetailContent } from "@/components/service-detail-content";
import "../../editorial-home.css";
import "./service-detail.css";

const projectScopes: Record<string, { displayTitle: string; scope: string; image?: string }> = {
  gosalites: {
    displayTitle: "Sri Gosalites Medical Academy",
    scope: "Branding & identity · Website",
  },
  vikaas: {
    displayTitle: "Vikaas Hospitals",
    scope: "Branding & identity · Print collateral",
  },
  luxurio: {
    displayTitle: "Luxurio",
    scope: "Brand identity · Digital marketing",
    image: "/images/works/luxurio/luxurio.webp",
  },
  antera: {
    displayTitle: "AnTeRa Bar & Grill",
    scope: "Strategy · Brand system",
  },
  naredco: {
    displayTitle: "NAREDCO Property Show",
    scope: "Event branding · Calendar · Print",
  },
  "sri-bhramara": {
    displayTitle: "Sri Bhramara",
    scope: "Posters & danglers · Outdoor · Social",
  },
  khit: {
    displayTitle: "KHIT",
    scope: "Flyer & invitation card · Brochures",
  },
  kits: {
    displayTitle: "KITS",
    scope: "Exhibition stall · Branding",
  },
  sujana: {
    displayTitle: "Sujana Foundation",
    scope: "Campaign · Packaging",
  },
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return {
    title: service?.title ?? "Service",
    description: service?.description,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  const detail = serviceDetailContent[slug];
  if (!service || !detail) notFound();

  const featuredProjects = detail.featuredSlugs
    .map((projectSlug) => {
      const base = projects.find((p) => p.slug === projectSlug);
      if (!base) return null;
      const meta = projectScopes[projectSlug];
      return {
        ...base,
        title: meta?.displayTitle ?? base.title,
        scope: meta?.scope ?? base.category,
        image: meta?.image ?? base.image,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const related = services.filter(
    (s) =>
      s.slug !== slug && serviceDetailContent[s.slug]?.group === detail.group,
  );

  return (
    <ServiceDetail
      service={service}
      detail={detail}
      projects={featuredProjects}
      related={(related.length
        ? related
        : services.filter((s) => s.slug !== slug)
      ).slice(0, 3)}
    />
  );
}
