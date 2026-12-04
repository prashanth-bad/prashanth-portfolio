"use client";

import { useState } from "react";

type Technology = {
  name: string;
  role: string;
  description: string;
  whyUsed: string;
};

type TechnologyPanelProps = {
  technologies: Technology[];
};

export default function TechnologyPanel({
  technologies,
}: TechnologyPanelProps) {
  const [selectedTechnology, setSelectedTechnology] =
    useState<Technology | null>(null);

  return (
    <section className="mt-24">
      {/* Section Heading */}
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Technology Stack
        </p>

        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Tools behind the project.
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
          Click on a technology to understand how it was used in this project.
        </p>
      </div>

      {/* Technology Buttons */}
      <div className="mt-8 flex flex-wrap gap-3">
        {technologies.map((technology) => {
          const isSelected =
            selectedTechnology?.name === technology.name;

          return (
            <button
              key={technology.name}
              onClick={() => setSelectedTechnology(technology)}
              className={`rounded-full border px-5 py-2.5 text-sm transition-all duration-300 ${
                isSelected
                  ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
                  : "border-white/10 bg-white/[0.04] text-zinc-300 hover:border-cyan-400/40 hover:text-white"
              }`}
            >
              {technology.name}
            </button>
          );
        })}
      </div>

      {/* Technology Information */}
      {selectedTechnology && (
        <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-9">
          
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-400">
                Selected Technology
              </p>

              <h3 className="mt-3 text-3xl font-semibold text-white">
                {selectedTechnology.name}
              </h3>
            </div>

            <button
              onClick={() => setSelectedTechnology(null)}
              className="self-start rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-400 transition hover:border-white/20 hover:text-white"
            >
              Close
            </button>
          </div>

          {/* Role */}
          <div className="mt-8">
            <p className="text-sm font-medium text-zinc-500">
              ROLE IN PROJECT
            </p>

            <p className="mt-2 text-lg text-zinc-200">
              {selectedTechnology.role}
            </p>
          </div>

          {/* Description */}
          <div className="mt-7">
            <p className="text-sm font-medium text-zinc-500">
              WHAT IT DOES
            </p>

            <p className="mt-2 max-w-3xl leading-7 text-zinc-400">
              {selectedTechnology.description}
            </p>
          </div>

          {/* Why Used */}
          <div className="mt-7">
            <p className="text-sm font-medium text-zinc-500">
              WHY I USED IT
            </p>

            <p className="mt-2 max-w-3xl leading-7 text-zinc-400">
              {selectedTechnology.whyUsed}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}