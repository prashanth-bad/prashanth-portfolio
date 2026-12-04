"use client";

import { useState } from "react";

const flowNodes = [
  {
    id: "sensors",
    number: "01",
    title: "Sensors",
    subtitle: "Data Acquisition",
    description:
      "Multiple sensors continuously capture environmental, physiological and system parameters from the infant incubator.",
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
    id: "arduino",
    number: "02",
    title: "Arduino UNO",
    subtitle: "Data Collection",
    description:
      "The Arduino UNO collects readings from the connected sensors and prepares the data for communication.",
    items: [
      "Sensor integration",
      "Initial data processing",
      "Real-time data collection",
    ],
  },
  {
    id: "uart",
    number: "03",
    title: "UART",
    subtitle: "Serial Communication",
    description:
      "UART provides the serial communication channel between the Arduino UNO and ESP8266 NodeMCU.",
    items: [
      "Arduino → ESP8266",
      "Serial data transfer",
      "Structured sensor data",
    ],
  },
  {
    id: "esp8266",
    number: "04",
    title: "ESP8266 NodeMCU",
    subtitle: "IoT Gateway",
    description:
      "The ESP8266 receives the processed data and provides Wi-Fi connectivity for remote monitoring.",
    items: [
      "Receives Arduino data",
      "Wi-Fi connectivity",
      "Wireless data transmission",
    ],
  },
  {
    id: "blinkiot",
    number: "05",
    title: "BlinkIoT",
    subtitle: "Remote Monitoring",
    description:
      "BlinkIoT provides the monitoring interface where the collected sensor information can be viewed remotely.",
    items: [
      "Live monitoring",
      "Sensor visualization",
      "Remote system observation",
    ],
  },
];

export default function DataFlow() {
  const [activeNode, setActiveNode] = useState("sensors");

  const active = flowNodes.find((node) => node.id === activeNode)!;

  return (
    <section className="mt-24">
      {/* Heading */}
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Data flow
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
          From sensor to monitoring.
        </h2>

        <p className="mt-4 max-w-2xl text-zinc-400">
          Sensor readings move through the controller and IoT gateway before
          reaching the remote monitoring platform.
        </p>
      </div>

      {/* Flow Container */}
      <div className="w-full overflow-x-auto pb-4">
        <div className="flex min-w-[640px] md:min-w-0 w-full items-center justify-between gap-2">
          {flowNodes.map((node, index) => (
            <div
              key={node.id}
              className="flex min-w-0 flex-1 items-center"
            >
              {/* Flow Node */}
              <button
                onMouseEnter={() => setActiveNode(node.id)}
                onClick={() => setActiveNode(node.id)}
                className={`group relative w-full max-w-[170px] rounded-2xl border p-4 text-left transition-all duration-700 ${
                  activeNode === node.id
                    ? "scale-[1.02] border-cyan-400/60 bg-cyan-400/[0.06] shadow-[0_0_40px_rgba(34,211,238,0.08)]"
                    : "border-white/20 bg-white/[0.04] hover:border-cyan-400/30 hover:bg-white/[0.05]"
                }`}
              >
                {/* Node Header */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-zinc-500">
                    {node.number}
                  </span>

                  <span
                    className={`h-2 w-2 rounded-full transition-all ${
                      activeNode === node.id
                        ? "scale-125 bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                        : "bg-zinc-700 group-hover:bg-zinc-400"
                    }`}
                  />
                </div>

                {/* Node Title */}
                <h3
                  className={`mt-5 text-base font-medium transition-colors ${
                    activeNode === node.id
                      ? "text-cyan-300"
                      : "text-white"
                  }`}
                >
                  {node.title}
                </h3>

                {/* Node Subtitle */}
                <p className="mt-1 text-xs text-zinc-500">
                  {node.subtitle}
                </p>
              </button>

              {/* Animated Connection */}
              {index < flowNodes.length - 1 && (
                <div className="relative mx-1 h-px flex-1 overflow-hidden bg-white/10">
                  <div
                    className={`absolute inset-y-0 w-8 animate-[dataflow_1.8s_linear_infinite] transition-opacity ${
                      activeNode === node.id ||
                      activeNode === flowNodes[index + 1].id
                        ? "bg-cyan-400/80 opacity-100"
                        : "bg-cyan-400/40 opacity-60"
                    }`}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-7">
        <div className="flex items-start gap-4">
          <span className="text-sm text-cyan-400">
            {active.number}
          </span>

          <div>
            <h3 className="text-xl font-semibold text-white">
              {active.title}
            </h3>

            <p className="mt-1 text-sm text-zinc-500">
              {active.subtitle}
            </p>
          </div>
        </div>

        <p className="mt-6 max-w-3xl leading-7 text-zinc-300">
          {active.description}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {active.items.map((item) => (
            <div
              key={item}
              className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-400"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Keyframe Animation */}
      <style jsx>{`
        @keyframes dataflow {
          0% {
            transform: translateX(-100%);
          }

          100% {
            transform: translateX(350%);
          }
        }
      `}</style>
    </section>
  );
}