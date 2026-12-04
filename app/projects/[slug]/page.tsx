import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TechnologyPanel from "@/components/TechnologyPanel";
import SystemArchitecture from "@/components/SystemArchitecture";
import Implementation from "@/components/Implementation";
import DataFlow from "@/components/DataFlow";
import Results from "@/components/Results";
import Challenges from "@/components/Challenges";
import IoTControlRoom from "@/components/IoTControlRoom";
import KeyCapabilities from "@/components/KeyCapabilities";
import ProjectOutcome from "@/components/ProjectOutcome";
import ProjectDetailsSections from "@/components/ProjectDetailsSections";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} (${project.category})`,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Prashanth`,
      description: project.description,
      url: `/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const isSmartIncubator = project.slug === "smart-infant-incubator";

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 pb-28 pt-36 lg:px-10">
        {/* Header */}
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
            {project.number} / {project.category}
          </p>

          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            {project.title}
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-400 sm:text-xl">
            {project.description}
          </p>
        </div>

        {/* Overview */}
        <section className="mt-20">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
            Overview
          </p>

          <p className="mt-5 max-w-4xl text-lg leading-8 text-zinc-300">
            {project.overview}
          </p>
        </section>

        {/* Problem */}
        <section className="mt-16">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
            Problem
          </p>

          <p className="mt-5 max-w-4xl text-lg leading-8 text-zinc-400">
            {project.problem}
          </p>
        </section>

        {/* Solution */}
        <section className="mt-16">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
            Solution
          </p>

          <p className="mt-5 max-w-4xl text-lg leading-8 text-zinc-400">
            {project.solution}
          </p>
        </section>

        {/* Technology Stack */}
        <TechnologyPanel technologies={project.technologies} />

        {/* Project-Specific Architecture, Simulation & Outcome */}
        {isSmartIncubator ? (
          <>
            <SystemArchitecture />
            <DataFlow />
            <Implementation />
            <KeyCapabilities />
            <IoTControlRoom />
            <Results />
            <Challenges />
            <ProjectOutcome />
          </>
        ) : (
          <ProjectDetailsSections project={project} />
        )}

        {/* Back to Projects */}
        <div className="mt-24 flex items-center justify-start">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-medium text-zinc-300 transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-400/[0.08] hover:text-white hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]"
          >
            <span className="text-cyan-400 transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            <span>Back to Projects</span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
