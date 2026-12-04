"use client";

import { useEffect, useState } from "react";

type ResultMetric = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  badge: string;
  description: string;
  status: string;
};

const metrics: ResultMetric[] = [
  {
    value: 1,
    prefix: "< ",
    suffix: " sec",
    label: "Data Transmission",
    badge: "Gateway Latency",
    description:
      "Measured delay for transmitting sensor data through the ESP8266 IoT gateway during controlled testing.",
    status: "Rapid Transmission",
  },
  {
    value: 3,
    prefix: "",
    suffix: "–5 sec",
    label: "Alert Response",
    badge: "Alert Pipeline",
    description:
      "Observed response time for triggering alerts after abnormal sensor conditions were detected.",
    status: "Responsive Alerting",
  },
  {
    value: 7,
    prefix: "",
    suffix: "+",
    label: "Parameters Monitored",
    badge: "Full System Scope",
    description:
      "Environmental, physiological and system parameters monitored by the complete solution.",
    status: "Multi-Parameter Sensing",
  },
];

function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const duration = 900;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const currentValue = Math.floor(progress * value);

      setDisplayValue(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  return (
    <span>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

export default function Results() {
  const [activeMetric, setActiveMetric] = useState(0);

  return (
    <section className="mt-24">
      {/* Heading */}
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Results
        </p>

        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Measured system performance.
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
          The system was evaluated in a controlled testing environment to
          measure data transmission, alert response and monitoring capability.
        </p>
      </div>

      {/* Metric Cards Grid */}
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {metrics.map((metric, index) => {
          const isActive = activeMetric === index;

          return (
            <button
              key={metric.label}
              onMouseEnter={() => setActiveMetric(index)}
              onClick={() => setActiveMetric(index)}
              className={`group relative rounded-3xl border p-7 text-left transition-all duration-500 ${
                isActive
                  ? "scale-[1.02] border-cyan-400/50 bg-cyan-400/[0.06] shadow-[0_0_35px_rgba(34,211,238,0.07)]"
                  : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
              }`}
            >
              {/* Header Badge */}
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                  {metric.label}
                </span>

                <span
                  className={`h-2 w-2 rounded-full transition-all duration-500 ${
                    isActive
                      ? "scale-125 bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                      : "bg-zinc-700 group-hover:bg-zinc-500"
                  }`}
                />
              </div>

              {/* Number Value */}
              <div
                className={`mt-6 text-4xl font-semibold tracking-tight transition-colors duration-500 sm:text-5xl ${
                  isActive ? "text-cyan-300" : "text-white"
                }`}
              >
                <AnimatedNumber
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </div>

              {/* Status Pill */}
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-zinc-400">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive ? "bg-cyan-400" : "bg-zinc-500"
                  }`}
                />
                {metric.badge}
              </div>

              {/* Description */}
              <p className="mt-5 text-sm leading-6 text-zinc-400">
                {metric.description}
              </p>

              {/* Accent Line */}
              <div
                className={`mt-6 h-px w-full transition-all duration-500 ${
                  isActive ? "bg-cyan-400/40" : "bg-white/10 group-hover:bg-white/20"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Performance Summary Container */}
      <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-400 font-medium">
            Performance Summary
          </p>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-300">
          The prototype demonstrated reliable real-time sensor monitoring,
          rapid data transmission through the ESP8266 gateway and responsive
          alert handling during controlled testing.
        </p>
      </div>
    </section>
  );
}