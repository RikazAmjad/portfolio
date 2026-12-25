import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectStory } from "@/components/work/ProjectStory";
import { PROJECTS } from "@/lib/projects";

const find = (slug: string) => PROJECTS.find((p) => p.slug === slug && p.story);

/** Every project page is finished at build time; links load it whole before the click. */
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return PROJECTS.filter((p) => p.story).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = find((await params).slug);
  if (!project) return {};
  const title = `${project.name} by Rikaz Amjad`;
  const description = project.story!.line;
  return { title, description, openGraph: { title, description, type: "article" } };
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  if (!find(slug)) notFound();
  return <ProjectStory slug={slug} />;
}
