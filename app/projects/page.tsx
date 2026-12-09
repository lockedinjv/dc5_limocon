import { projects } from "@/lib/projects";
import ProjectSearch from "./project-search";

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Projects
      </h1>
      <ProjectSearch projects={projects} />
    </main>
  );
}
