import { services, projects } from "@/lib/data";
import { notFound } from "next/navigation";
import { HomeApproachSection } from "@/components/editorial-home";
import { ServiceDetail } from "@/components/service-detail";
import { serviceDetailContent } from "@/components/service-detail-content";
import "./service-detail.css";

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
  const related = services.filter(
    (s) =>
      s.slug !== slug && serviceDetailContent[s.slug]?.group === detail.group,
  );
  return (
    <>
      <ServiceDetail
        service={service}
        detail={detail}
        projects={projects
          .filter((p) => p.category === detail.category)
          .slice(0, 3)}
        related={(related.length
          ? related
          : services.filter((s) => s.slug !== slug)
        ).slice(0, 3)}
      >
        <div className="fwm-editorial-home">
  <HomeApproachSection />
</div>
      </ServiceDetail>
    </>
  );
}
