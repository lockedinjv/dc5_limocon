import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "broken") {
    throw new Error("The project could not be loaded.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  // Demo delay from class so the loading screen can be seen.
  await new Promise<void>((resolve) => setTimeout(resolve, 2000));

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <article className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {project.name}
        </h1>
        <p className="mt-4 leading-7 text-slate-600">{project.description}</p>
        <div className="mt-6">
          <FavoriteButton />
        </div>
      </article>
      <Link
        href="/projects"
        className="mt-6 inline-block font-medium text-blue-700 hover:text-blue-900"
      >
        Back to projects
      </Link>
    </main>
  );
}
