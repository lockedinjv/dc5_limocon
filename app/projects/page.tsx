import Link from "next/link";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Projects
      </h1>
      <ul className="mt-6 grid gap-4">
        {projects.map((project) => (
          <li
            key={project.slug}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
          >
            <Link
              href={`/projects/${project.slug}`}
              className="font-semibold text-blue-700 hover:text-blue-900"
            >
              {project.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
