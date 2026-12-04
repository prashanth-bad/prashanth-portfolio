"use client";

import { useState } from "react";

const capabilities = [
  {
    number: "01",
    title: "Real-Time Monitoring",
    description:
      "Continuously monitors important environmental and physiological parameters from the infant incubator.",
    details: [
      "Temperature monitoring",
      "Humidity monitoring",
      "Heart rate monitoring",
      "SpO₂ monitoring",
    ],
  },
  {
    number: "02",
    title: "Remote Monitoring",
    description:
      "Sensor information is transmitted through the ESP8266 NodeMCU and made available through the BlinkIoT platform.",
    details: [
      "Wi-Fi connectivity",
      "Remote access",
      "Live sensor values",
      "IoT dashboard",
    ],
  },
  {
    number: "03",
    title: "Multi-Parameter Sensing",
    description:
      "Multiple sensors work together to monitor environmental, physiological and system conditions.",
    details: [
      "DHT11",
      "DS18B20",
      "MAX30100",
      "LM393 & SW-420",
    ],
  },
  {
    number: "04",
    title: "Abnormal Condition Detection",
    description:
      "The system can identify abnormal sensor conditions and provide an alert mechanism for faster observation.",
    details: [
      "Threshold-based monitoring",
      "Temperature conditions",
      "Sound detection",
      "Vibration detection",
    ],
  },
];

export default function KeyCapabilities() {
  const [active, setActive] = useState(0);

  return (
    <section className="mt-24">
      {/* Heading */}
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Key Capabilities
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          What the system provides.
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
          The project combines multiple sensing and IoT capabilities into a
          connected monitoring workflow.
        </p>
      </div>

      {/* Capability Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {capabilities.map((capability, index) => {
          const isActive = active === index;

          return (
            <button
              key={capability.number}
              onMouseEnter={() => setActive(index)}
              onClick={() => setActive(index)}
              className={`group relative rounded-2xl border p-6 text-left transition-all duration-500 ${
                isActive
                  ? "border-cyan-400/50 bg-cyan-400/[0.06] shadow-[0_0_35px_rgba(34,211,238,0.06)]"
                  : "border-white/15 bg-white/[0.03] hover:border-cyan-400/30 hover:bg-white/[0.05]"
              }`}
            >
              {/* Top */}
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs tracking-[0.2em] ${
                    isActive ? "text-cyan-400" : "text-zinc-500"
                  }`}
                >
                  {capability.number}
                </span>

                <span
                  className={`h-2 w-2 rounded-full transition-all ${
                    isActive
                      ? "scale-125 bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                      : "bg-zinc-700 group-hover:bg-zinc-400"
                  }`}
                />
              </div>

              {/* Title */}
              <h3
                className={`mt-6 text-xl font-semibold transition-colors ${
                  isActive ? "text-cyan-300" : "text-white"
                }`}
              >
                {capability.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                {capability.description}
              </p>

              {/* Details */}
              <div className="mt-5 flex flex-wrap gap-2">
                {capability.details.map((detail) => (
                  <span
                    key={detail}
                    className={`rounded-full border px-3 py-1.5 text-xs transition-all ${
                      isActive
                        ? "border-cyan-400/20 bg-cyan-400/[0.05] text-cyan-200"
                        : "border-white/10 bg-black/20 text-zinc-500"
                    }`}
                  >
                    {detail}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}