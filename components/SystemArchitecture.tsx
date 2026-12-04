"use client";

import { useState } from "react";

type ArchitectureNode = {
  title: string;
  subtitle: string;
  items: string[];
};

const architectureNodes: ArchitectureNode[] = [
  {
    title: "Sensor Layer",
    subtitle: "Environmental & Physiological Monitoring",
    items: [
      "DHT11 — Temperature & Humidity",
      "DS18B20 — Body Temperature",
      "MAX30100 — Heart Rate & SpO₂",
      "LM393 — Sound Detection",
      "SW-420 — Vibration Detection",
      "25V Sensor — Power Monitoring",
    ],
  },

  {
    title: "Arduino UNO",
    subtitle: "Data Collection & Initial Processing",
    items: [
      "Sensor Integration",
      "Real-Time Data Collection",
      "Initial Data Processing",
      "Serial Communication",
    ],
  },

  {
    title: "UART Communication",
    subtitle: "Arduino → ESP8266",
    items: [
      "Serial Data Transfer",
      "Sensor Data Transmission",
      "Microcontroller Communication",
    ],
  },

  {
    title: "ESP8266 NodeMCU",
    subtitle: "IoT Gateway & Wi-Fi Connectivity",
    items: [
      "Receives Arduino Data",
      "Wi-Fi Connectivity",
      "IoT Communication",
      "Remote Data Transmission",
    ],
  },

  {
    title: "BlinkIoT",
    subtitle: "Remote Monitoring Platform",
    items: [
      "Live Sensor Monitoring",
      "Remote Data Visualization",
      "Parameter Status",
      "IoT Dashboard",
    ],
  },
];

export default function SystemArchitecture() {
  const [activeNode, setActiveNode] = useState(0);

  return (
    <section className="mt-24">
      {/* Heading */}
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          System Architecture
        </p>

        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          How the system works.
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
          The system follows a layered IoT architecture where sensor
          data moves from the physical layer through the gateway,
          communication and processing layers to the monitoring interface.
        </p>
      </div>

      {/* Architecture */}
      <div className="mt-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          
          {architectureNodes.map((node, index) => {
            const isActive = activeNode === index;

            return (
              <div
                key={node.title}
                className="flex w-full flex-col items-center"
              >
                {/* Node */}
                <button
                onMouseEnter={() => setActiveNode(index)}
                onClick={() => setActiveNode(index)}
                  className={`w-full rounded-3xl border p-6 text-left transition-all duration-700 ${
                    isActive
                      ? "scale-[1.02] border-cyan-400/50 bg-cyan-400/[0.06] shadow-[0_0_40px_rgba(34,211,238,0.08)]"
                      : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                        Layer {String(index + 1).padStart(2, "0")}
                      </p>

                      <h3
                        className={`mt-2 text-xl font-semibold transition-colors ${
                          isActive
                            ? "text-cyan-300"
                            : "text-white"
                        }`}
                      >
                        {node.title}
                      </h3>

                      <p className="mt-1 text-sm text-zinc-500">
                        {node.subtitle}
                      </p>
                    </div>

                    <span
                      className={`text-2xl transition-transform duration-500 ${
                        isActive ? "rotate-90 text-cyan-300" : "text-zinc-600"
                      }`}
                    >
                      →
                    </span>
                  </div>

                  {/* Node Details */}
                  <div
                    className={`grid transition-all duration-700 ${
                      isActive
                        ? "mt-6 grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-wrap gap-2 border-t border-white/10 pt-5">
                        {node.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-zinc-400"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </button>

                {/* Animated Connection */}
                {/* Animated Connection */}
{index < architectureNodes.length - 1 && (
  <div className="relative flex h-16 w-px items-center justify-center">
    {/* Base connection */}
    <div className="absolute inset-0 bg-white/10" />

    {/* Active connection */}
    <div
      className={`absolute left-1/2 top-0 h-full w-px -translate-x-1/2 transition-all duration-500 ${
        activeNode === index || activeNode === index + 1
          ? "bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)]"
          : "bg-white/10"
      }`}
    />

    {/* Moving data pulse */}
    {(activeNode === index || activeNode === index + 1) && (
      <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.9)] animate-[flowDown_1.2s_linear_infinite]" />
    )}

    {/* Arrow */}
    <span
      className={`absolute -bottom-1 text-xs transition-all duration-500 ${
        activeNode === index || activeNode === index + 1
          ? "text-cyan-300"
          : "text-zinc-700"
      }`}
    >
      ↓
    </span>
  </div>
)}
              </div>
            );
          })}
        </div>
      </div>

      {/* Flow Summary */}
      <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.02] p-6 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
          Data Flow
        </p>

        <p className="mt-4 text-sm leading-7 text-zinc-400">
  Sensors → Arduino UNO → UART → ESP8266 NodeMCU → Wi-Fi → BlinkIoT
</p>
      </div>
    </section>
  );
}