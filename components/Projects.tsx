import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-6 py-32 lg:px-10"
    >
      {/* Section heading */}
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          02 / Projects
        </p>

        <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          Things I&apos;ve built.
        </h2>

        <p className="mt-6 text-lg leading-8 text-zinc-400">
          A selection of projects across IoT, artificial intelligence,
          machine learning, cybersecurity and software engineering.
        </p>
      </div>

      {/* Project grid */}
      <div className="mt-16 grid gap-6 lg:grid-cols-2">
      {projects.map((project) => (
  <ProjectCard
    key={project.slug}
    number={project.number}
    category={project.category}
    title={project.title}
    description={project.description}
    technologies={project.technologies}
    slug={project.slug}
  />
))}
      </div>
    </section>
  );
}