import { projects } from '@/lib/data';
import { notFound, redirect } from 'next/navigation';
import { projectWebsite } from '@/lib/project-websites';
export function generateStaticParams() { return projects.map(({slug}) => ({slug})); }
export default async function Project({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const website = projectWebsite(slug);
  if (!website) notFound();
  redirect(website);
}
