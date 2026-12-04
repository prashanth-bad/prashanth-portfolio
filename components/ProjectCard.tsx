import Link from "next/link";

type Technology = {
  name: string;
  role: string;
  description: string;
  whyUsed: string;
};

type ProjectCardProps = {
  number: string;
  category: string;
  title: string;
  description: string;
  technologies: Technology[];
  slug: string;
};

export default function ProjectCard({
  number,
  category,
  title,
  description,
  technologies,
  slug,
}: ProjectCardProps) {
  return (
    <article className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-500 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.05]">
      
      {/* Number + Category */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-cyan-400">
          {number}
        </span>

        <span className="text-sm text-zinc-500">
          {category}
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-8 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-5 leading-7 text-zinc-400">
        {description}
      </p>

      {/* Technologies */}
      <div className="mt-7 flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <span
            key={technology.name}
            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-300"
          >
            {technology.name}
          </span>
        ))}
      </div>

      {/* Explore Project */}
      <Link
        href={`/projects/${slug}`}
        className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-white"
      >
        <span>Explore project</span>

        <span className="transition-transform duration-300 group-hover:translate-x-2">
          →
        </span>
      </Link>
    </article>
  );
}