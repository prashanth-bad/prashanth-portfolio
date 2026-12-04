"use client";

import { useState } from "react";

const implementationStages = [
  {
    number: "01",
    title: "Hardware Integration",
    short: "Sensors & Controllers",
    description:
      "Multiple sensors are integrated with the Arduino UNO to continuously collect environmental and physiological parameters from the infant incubator.",
    details: [
      "DHT11 measures temperature and humidity.",
      "DS18B20 measures body temperature.",
      "MAX30100 monitors heart rate and SpO₂.",
      "LM393 detects sound and crying.",
      "SW-420 detects abnormal vibrations.",
      "25V sensor monitors the power supply.",
    ],
  },
  {
    number: "02",
    title: "Data Collection",
    short: "Arduino UNO",
    description:
      "The Arduino UNO acts as the primary controller responsible for collecting sensor readings and preparing the data for transmission.",
    details: [
      "Collects readings from connected sensors.",
      "Processes the initial sensor values.",
      "Organizes readings for transmission.",
      "Communicates with the ESP8266 using UART.",
    ],
  },
  {
    number: "03",
    title: "IoT Communication",
    short: "ESP8266 + Wi-Fi",
    description:
      "The ESP8266 NodeMCU acts as the IoT gateway, receiving data from the Arduino UNO and providing wireless connectivity.",
    details: [
      "Receives sensor data through UART.",
      "Connects the system to Wi-Fi.",
      "Transfers monitoring data wirelessly.",
      "Enables remote access to the system.",
    ],
  },
  {
    number: "04",
    title: "Remote Monitoring",
    short: "BlinkIoT",
    description:
      "BlinkIoT provides the monitoring interface where the collected sensor information can be viewed remotely.",
    details: [
      "Displays sensor readings.",
      "Provides remote monitoring.",
      "Allows observation of system parameters.",
      "Helps identify abnormal conditions.",
    ],
  },
];

export default function Implementation() {
  const [activeStage, setActiveStage] = useState(0);

  const active = implementationStages[activeStage];

  return (
    <section className="mt-24">
      <div className="mb-10">
         <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Implementation
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
          How the system was built.
        </h2>

        <p className="mt-4 max-w-2xl text-zinc-400">
          From sensor integration to remote monitoring, each layer was
          designed to move real-time incubator data from the physical system
          to the monitoring interface.
        </p>
      </div>

      {/* Implementation Pipeline */}
      <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              System Pipeline
            </p>

            <p className="mt-2 text-sm text-zinc-400">
              From physical sensing to remote monitoring.
            </p>
          </div>

          <span className="hidden text-xs text-zinc-600 sm:block">
            01 → 02 → 03 → 04
          </span>
        </div>

        <div className="mt-7 flex flex-col gap-3 md:flex-row md:items-center md:gap-2">
          {implementationStages.map((stage, index) => (
            <div
              key={stage.number}
              className="flex flex-1 items-center md:min-w-0"
            >
              {/* Stage */}
              <button
                onMouseEnter={() => setActiveStage(index)}
                onClick={() => setActiveStage(index)}
                className={`group relative flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-500 ${
                  activeStage === index
                    ? "border-cyan-400/40 bg-cyan-400/[0.06] shadow-[0_0_25px_rgba(34,211,238,0.06)]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs transition-all duration-500 ${
                    activeStage === index
                      ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-300"
                      : "border-white/10 text-zinc-500"
                  }`}
                >
                  {stage.number}
                </span>

                <span className="min-w-0">
                  <span
                    className={`block truncate text-sm font-medium transition-colors ${
                      activeStage === index
                        ? "text-cyan-300"
                        : "text-zinc-300"
                    }`}
                  >
                    {stage.title}
                  </span>

                  <span className="mt-0.5 block truncate text-xs text-zinc-600">
                    {stage.short}
                  </span>
                </span>
              </button>

              {/* Connection */}
              {index < implementationStages.length - 1 && (
                <div className="flex h-5 w-8 shrink-0 items-center justify-center md:w-6">
                  <div
                    className={`h-px w-full transition-all duration-500 ${
                      activeStage === index || activeStage === index + 1
                        ? "bg-cyan-400/60 shadow-[0_0_8px_rgba(34,211,238,0.5)]"
                        : "bg-white/10"
                    }`}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-7">
        <div className="flex items-center gap-4">
          <span className="text-sm text-zinc-500">
            {active.number}
          </span>

          <div>
            <h3 className="text-xl font-semibold text-white">
              {active.title}
            </h3>

            <p className="mt-1 text-sm text-zinc-500">
              {active.short}
            </p>
          </div>
        </div>

        <p className="mt-6 max-w-3xl leading-7 text-zinc-300">
          {active.description}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {active.details.map((detail) => (
            <div
              key={detail}
              className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-400"
            >
              {detail}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}