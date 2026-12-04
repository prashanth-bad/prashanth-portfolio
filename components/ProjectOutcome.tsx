"use client";

import { useState } from "react";

const tags = [
  "IoT Prototype",
  "Arduino UNO",
  "ESP8266 Gateway",
  "UART Serial",
  "Wi-Fi Communication",
  "BlinkIoT Platform",
  "Multi-Parameter Sensing",
];

const pipelineSteps = [
  "Sensors",
  "Arduino UNO",
  "UART",
  "ESP8266",
  "BlinkIoT",
];

export default function ProjectOutcome() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <section className="mt-24">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-white/[0.01] p-8 sm:p-12">
        {/* Background Subtle Accent Glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-cyan-500/5 blur-3xl" />

        {/* Section Label */}
        <div className="flex items-center justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400 font-medium">
            Project Outcome
          </p>
        </div>

        {/* Headline */}
        <h2 className="mt-4 text-center text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          A connected approach to neonatal monitoring.
        </h2>

        {/* Description */}
        <div className="mx-auto mt-6 max-w-3xl text-center">
          <p className="text-base leading-8 text-zinc-300 sm:text-lg">
            The Smart Infant Incubator Monitoring System demonstrates how IoT
            sensors, microcontrollers, wireless communication and remote
            monitoring can be combined to create a connected monitoring
            prototype for infant incubators.
          </p>
          <p className="mt-4 text-base leading-8 text-zinc-400 sm:text-lg">
            The system brings multiple monitoring parameters into a single IoT
            workflow, helping demonstrate the potential of real-time and remote
            observation.
          </p>
        </div>

        {/* Pipeline Display */}
        <div className="mt-10 border-t border-b border-white/10 py-8">
          <p className="text-center text-xs uppercase tracking-[0.25em] text-zinc-500">
            End-to-End IoT Pipeline
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {pipelineSteps.map((step, index) => {
              const isHovered = hoveredStep === index;

              return (
                <div key={step} className="flex items-center gap-2 sm:gap-3">
                  <button
                    onMouseEnter={() => setHoveredStep(index)}
                    onMouseLeave={() => setHoveredStep(null)}
                    className={`rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-300 ${
                      isHovered
                        ? "border-cyan-400/60 bg-cyan-400/[0.1] text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.15)] scale-105"
                        : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-cyan-400/30 hover:text-white"
                    }`}
                  >
                    {step}
                  </button>

                  {index < pipelineSteps.length - 1 && (
                    <span className="text-sm text-cyan-400/60">→</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Project Technology Tags */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-black/30 px-3.5 py-1.5 text-xs text-zinc-400 transition-colors hover:border-cyan-400/30 hover:text-zinc-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
