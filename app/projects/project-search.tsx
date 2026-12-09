"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({
  projects,
}: {
  projects: Project[];
}) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.description}`
      .toLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <>
      <label htmlFor="project-search" className="sr-only">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search projects..."
        className="mt-6 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      />
      {filteredProjects.length > 0 ? (
        <ul className="mt-6 grid gap-4">
          {filteredProjects.map((project) => (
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
      ) : (
        <p className="mt-6 text-slate-600">No projects found.</p>
      )}
    </>
  );
}
