"use client";

import { useState } from "react";

type Challenge = {
  title: string;
  badge: string;
  description: string;
};

type FutureItem = {
  title: string;
  badge: string;
  description: string;
};

const challenges: Challenge[] = [
  {
    title: "Wi-Fi Dependency",
    badge: "Network Reliability",
    description:
      "The ESP8266 requires a stable Wi-Fi connection for reliable remote data transmission and monitoring.",
  },
  {
    title: "Sensor Calibration",
    badge: "Hardware Precision",
    description:
      "Sensor readings can vary depending on calibration, environmental conditions and hardware placement.",
  },
  {
    title: "High-Frequency Data",
    badge: "Data Management",
    description:
      "Continuous sensor logging can generate large volumes of data, requiring efficient storage and processing strategies.",
  },
  {
    title: "Prototype Limitations",
    badge: "Clinical Readiness",
    description:
      "The system was developed as an IoT monitoring prototype and requires further validation before any clinical deployment.",
  },
];

const futureScope: FutureItem[] = [
  {
    title: "AI-Based Risk Prediction",
    badge: "Predictive Analytics",
    description:
      "AI/ML could be added in the future to identify patterns in sensor data and provide early risk indications.",
  },
  {
    title: "Edge Intelligence",
    badge: "Local Processing",
    description:
      "Some monitoring and anomaly detection could be performed locally on the IoT gateway to reduce dependence on cloud connectivity.",
  },
  {
    title: "Advanced Analytics",
    badge: "Historical Insights",
    description:
      "Historical sensor data could be analyzed to identify trends and support better monitoring decisions.",
  },
  {
    title: "Scalable Deployment",
    badge: "Multi-Incubator",
    description:
      "The architecture could be extended to support multiple incubators and centralized monitoring.",
  },
];

export default function Challenges() {
  const [activeChallenge, setActiveChallenge] = useState(0);
  const [activeFuture, setActiveFuture] = useState(0);

  return (
    <section className="mt-24">
      {/* Heading */}
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Challenges & Future Scope
        </p>

        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          What comes next.
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
          The prototype demonstrates the core monitoring architecture while
          leaving several opportunities for improving reliability,
          intelligence and scalability.
        </p>
      </div>

      {/* Challenges Grid */}
      <div className="mt-12">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          <p className="text-xs uppercase tracking-[0.25em] text-zinc-400 font-medium">
            Current Challenges
          </p>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {challenges.map((challenge, index) => {
            const isActive = activeChallenge === index;

            return (
              <button
                key={challenge.title}
                onMouseEnter={() => setActiveChallenge(index)}
                onClick={() => setActiveChallenge(index)}
                className={`group relative rounded-2xl border p-6 text-left transition-all duration-500 ${
                  isActive
                    ? "scale-[1.01] border-cyan-400/50 bg-cyan-400/[0.06] shadow-[0_0_35px_rgba(34,211,238,0.07)]"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    0{index + 1} — Challenge
                  </p>

                  <span className="rounded-full border border-white/10 bg-black/20 px-2.5 py-0.5 text-[11px] text-zinc-400">
                    {challenge.badge}
                  </span>
                </div>

                <h3
                  className={`mt-4 text-lg font-semibold transition-colors duration-300 ${
                    isActive ? "text-cyan-300" : "text-white"
                  }`}
                >
                  {challenge.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {challenge.description}
                </p>

                <div
                  className={`mt-5 h-px w-full transition-all duration-500 ${
                    isActive ? "bg-cyan-400/40" : "bg-white/10 group-hover:bg-white/20"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Future Scope Section */}
      <div className="mt-16">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          <p className="text-xs uppercase tracking-[0.25em] text-zinc-400 font-medium">
            Future Scope
          </p>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {futureScope.map((item, index) => {
            const isActive = activeFuture === index;

            return (
              <button
                key={item.title}
                onMouseEnter={() => setActiveFuture(index)}
                onClick={() => setActiveFuture(index)}
                className={`group rounded-2xl border p-6 text-left transition-all duration-500 ${
                  isActive
                    ? "scale-[1.01] border-cyan-400/50 bg-cyan-400/[0.06] shadow-[0_0_35px_rgba(34,211,238,0.07)]"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    0{index + 1} — Future Scope
                  </span>

                  <span
                    className={`text-base transition-transform duration-300 ${
                      isActive ? "translate-x-1 text-cyan-300" : "text-zinc-600 group-hover:text-zinc-400"
                    }`}
                  >
                    →
                  </span>
                </div>

                <h3
                  className={`mt-4 text-lg font-semibold transition-colors duration-300 ${
                    isActive ? "text-cyan-300" : "text-white"
                  }`}
                >
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive ? "bg-cyan-400" : "bg-zinc-600"
                    }`}
                  />
                  <span className="text-xs text-zinc-500">{item.badge}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}