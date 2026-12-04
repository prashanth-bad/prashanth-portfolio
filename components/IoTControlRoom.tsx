"use client";

import { useEffect, useState } from "react";

type Sensor = {
  id: string;
  name: string;
  value: number;
  unit: string;
  source: string;
  status: string;
  description: string;
  accent: string;
  dot: string;
};

const sensors: Sensor[] = [
  {
  id: "temperature",
  name: "Temperature",
  value: 36.8,
  unit: "°C",
  source: "DHT11",
  status: "Normal",
  description:
    "Monitors the ambient temperature inside the infant incubator.",
  accent: "border-cyan-400/40 bg-cyan-400/[0.03]",
  dot: "bg-cyan-400",
},
 {
  id: "humidity",
  name: "Humidity",
  value: 58,
  unit: "%",
  source: "DHT11",
  status: "Normal",
  description:
    "Monitors the relative humidity level inside the incubator.",
  accent: "border-blue-400/40 bg-blue-400/[0.03]",
  dot: "bg-blue-400",
},
 {
  id: "heart-rate",
  name: "Heart Rate",
  value: 142,
  unit: "BPM",
  source: "MAX30100",
  status: "Monitoring",
  description:
    "Provides heart-rate information from the MAX30100 sensor.",
  accent: "border-rose-400/40 bg-rose-400/[0.03]",
  dot: "bg-rose-400",
},
 {
  id: "spo2",
  name: "SpO₂",
  value: 97,
  unit: "%",
  source: "MAX30100",
  status: "Normal",
  description:
    "Monitors blood oxygen saturation using the MAX30100 sensor.",
  accent: "border-violet-400/40 bg-violet-400/[0.03]",
  dot: "bg-violet-400",
},
  {
  id: "sound",
  name: "Sound",
  value: 1,
  unit: "Level",
  source: "LM393",
  status: "Normal",
  description:
    "Detects sound activity that can indicate crying or unusual noise.",
  accent: "border-amber-400/40 bg-amber-400/[0.03]",
  dot: "bg-amber-400",
},
  {
  id: "vibration",
  name: "Vibration",
  value: 0,
  unit: "State",
  source: "SW-420",
  status: "Stable",
  description:
    "Detects abnormal vibration or movement inside the incubator.",
  accent: "border-orange-400/40 bg-orange-400/[0.03]",
  dot: "bg-orange-400",
},
 {
  id: "power",
  name: "Power",
  value: 12.1,
  unit: "V",
  source: "25V Sensor",
  status: "Normal",
  description:
    "Monitors the power supply level of the monitoring system.",
  accent: "border-emerald-400/40 bg-emerald-400/[0.03]",
  dot: "bg-emerald-400",
},
];

function generateValue(sensor: Sensor) {
  const variation = Math.random();

  if (sensor.id === "temperature") {
    return Number((36.5 + variation * 0.7).toFixed(1));
  }

  if (sensor.id === "humidity") {
    return Math.round(55 + variation * 8);
  }

  if (sensor.id === "heart-rate") {
    return Math.round(138 + variation * 10);
  }

  if (sensor.id === "spo2") {
    return Math.round(96 + variation * 2);
  }

  if (sensor.id === "sound") {
    return variation > 0.7 ? 2 : 1;
  }

  if (sensor.id === "vibration") {
    return variation > 0.9 ? 1 : 0;
  }

  if (sensor.id === "power") {
    return Number((11.9 + variation * 0.5).toFixed(1));
  }

  return sensor.value;
}

export default function IoTControlRoom() {
  const [sensorValues, setSensorValues] = useState(sensors);
  const [activeSensor, setActiveSensor] = useState("temperature");
  const [alertActive, setAlertActive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSensorValues((currentSensors) =>
        currentSensors.map((sensor) => ({
          ...sensor,
          value: generateValue(sensor),
        }))
      );
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const selectedSensor =
    sensorValues.find((sensor) => sensor.id === activeSensor) ??
    sensorValues[0];

  return (
    <section className="mt-24">
      {/* Heading */}
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Interactive IoT System
        </p>

        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          System control room.
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
          Explore the monitored parameters through an interactive simulation
          based on the architecture of the Smart Infant Incubator system.
        </p>
      </div>

      {/* Control Room */}
      <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.02] p-5 sm:p-7">
        {/* Status */}
        <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              Monitoring System
            </p>

            <h3 className="mt-2 text-xl font-semibold text-white">
              Smart Infant Incubator
            </h3>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.05] px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />

            <span className="text-xs font-medium text-emerald-300">
              SYSTEM ONLINE
            </span>
          </div>
        </div>

        {/* Sensor Grid */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sensorValues.map((sensor) => {
            const isActive = activeSensor === sensor.id;

            return (
              <button
                key={sensor.id}
            
                
                /*onMouseEnter={() => setActiveSensor(sensor.id)}*/
                onClick={() => setActiveSensor(sensor.id)}
               className={`rounded-2xl border p-5 text-left transition-all duration-700 ${
  alertActive && sensor.id === "temperature"
    ? "scale-[1.02] border-red-400/50 bg-red-400/[0.05] shadow-[0_0_35px_rgba(248,113,113,0.10)]"
    : isActive
      ? `scale-[1.02] ${sensor.accent} shadow-[0_0_35px_rgba(34,211,238,0.06)]`
      : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
}`}
              >
                <div
  className={`mb-5 h-1 w-12 rounded-full ${sensor.dot} transition-all duration-500 ${
    isActive ? "w-20 opacity-100" : "opacity-60"
  }`}
/>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                      {sensor.source}
                    </p>

                    <h4
                      className={`mt-2 text-base font-semibold transition-colors ${
                        isActive ? "text-cyan-300" : "text-white"
                      }`}
                    >
                      {sensor.name}
                    </h4>
                  </div>

                  <span
  className={`text-xs ${
    alertActive && sensor.id === "temperature"
      ? "text-red-400"
      : "text-emerald-400"
  }`}
>
  ●{" "}
  {alertActive && sensor.id === "temperature"
    ? "CRITICAL"
    : sensor.status}
</span>
                </div>

                <div className="mt-6">
                  <span
  className={`text-3xl font-semibold tracking-tight transition-colors duration-500 ${
    alertActive && sensor.id === "temperature"
      ? "text-red-300"
      : "text-white"
  }`}
>
  {alertActive && sensor.id === "temperature"
    ? "39.2"
    : sensor.value}
</span>

                  <span className="ml-2 text-sm text-zinc-500">
                    {sensor.unit}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Sensor */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                Selected Parameter
              </p>

              <h3 className="mt-2 text-xl font-semibold text-cyan-300">
                {selectedSensor.name}
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400">
                {selectedSensor.description}
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-xs text-zinc-500">Current Reading</p>

              <p
  className={`mt-1 text-2xl font-semibold transition-colors duration-500 ${
    alertActive && selectedSensor.id === "temperature"
      ? "text-red-300"
      : "text-white"
  }`}
>
  {alertActive && selectedSensor.id === "temperature"
    ? "39.2"
    : selectedSensor.value}{" "}
  <span className="text-sm text-zinc-500">
    {selectedSensor.unit}
  </span>
</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-400">
              Source: {selectedSensor.source}
            </span>

            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.04] px-3 py-1.5 text-xs text-emerald-300">
              Status: {selectedSensor.status}
            </span>

            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-400">
              Simulated Reading
            </span>
          </div>
        </div>
                {/* Alert Simulation */}
        <div className="mt-7 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                System Testing
              </p>

              <h3 className="mt-2 text-lg font-semibold text-white">
                Alert Simulation
              </h3>

              <p className="mt-1 text-sm text-zinc-500">
                Simulate an abnormal sensor condition.
              </p>
            </div>

            <button
              onClick={() => setAlertActive(!alertActive)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                alertActive
                  ? "border-red-400/40 bg-red-400/[0.08] text-red-300 shadow-[0_0_25px_rgba(248,113,113,0.08)]"
                  : "border-cyan-400/30 bg-cyan-400/[0.05] text-cyan-300 hover:border-cyan-400/50 hover:bg-cyan-400/[0.08]"
              }`}
            >
              {alertActive ? "Clear Alert" : "Simulate Alert"}
            </button>
          </div>
        </div>
{/* Alert Flow */}
{alertActive && (
  <div className="mt-7 border-t border-white/10 pt-7">
    <div className="mb-6">
      <p className="text-xs uppercase tracking-[0.25em] text-red-400">
        Alert Pipeline
      </p>

      <h3 className="mt-2 text-lg font-semibold text-white">
        Abnormal condition detected.
      </h3>

      <p className="mt-1 text-sm text-zinc-500">
        Observe how the alert moves through the IoT architecture.
      </p>
    </div>

    <div className="flex w-full flex-col items-center gap-3 lg:flex-row lg:items-stretch lg:justify-center lg:gap-2">      {/* Temperature */}
      <div className="w-full max-w-md rounded-2xl border border-red-400/40 bg-red-400/[0.05] p-4 text-center lg:w-[135px] lg:max-w-none">
        <p className="text-xs uppercase tracking-[0.2em] text-red-400">
          Sensor
        </p>

        <h4 className="mt-2 font-semibold text-white">
          🌡 Temperature
        </h4>

        <p className="mt-1 text-lg font-semibold text-red-300">
          39.2 °C
        </p>
      </div>

      <span className="text-red-400"><div className="relative h-8 w-8 lg:h-1 lg:w-6">
  {/* Connection line */}
  <div className="absolute inset-0 rounded-full bg-red-400/20" />

  {/* Moving signal - vertical on mobile */}
  <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-red-300 shadow-[0_0_15px_rgba(248,113,113,0.9)] animate-[flowDown_1s_linear_infinite] lg:hidden" />

  {/* Moving signal - horizontal on desktop */}
  <div className="absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-red-300 shadow-[0_0_15px_rgba(248,113,113,0.9)] animate-[flowRight_1s_linear_infinite] hidden lg:block" />
</div></span>

      {/* Arduino */}
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center lg:w-[135px] lg:max-w-none">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
          Processing
        </p>

        <h4 className="mt-2 font-semibold text-white">
          Arduino UNO
        </h4>

        <p className="mt-1 text-sm text-zinc-500">
          Sensor data detected
        </p>
      </div>

      <span className="text-red-400"><div className="relative h-8 w-8 lg:h-1 lg:w-6">
  {/* Connection line */}
  <div className="absolute inset-0 rounded-full bg-red-400/20" />

  {/* Moving signal - vertical on mobile */}
  <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-red-300 shadow-[0_0_15px_rgba(248,113,113,0.9)] animate-[flowDown_1s_linear_infinite] lg:hidden" />

  {/* Moving signal - horizontal on desktop */}
  <div className="absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-red-300 shadow-[0_0_15px_rgba(248,113,113,0.9)] animate-[flowRight_1s_linear_infinite] hidden lg:block" />
</div></span>

      {/* UART */}
      <div className="flex h-[90px] w-full items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] px-3 text-center text-xs text-zinc-400 lg:h-[175px] lg:w-[120px]">
  <div>

     <p className="mt-2 text-sm font-medium text-zinc-300">
      UART
    </p>

     <p className="mt-2 text-sm font-medium text-zinc-300">
      Communication
    </p>

    <p className="mt-1 text-[11px] text-zinc-500">
      Arduino → ESP8266
    </p>
  </div>
</div>

      <span className="text-red-400"><div className="relative h-8 w-8 lg:h-1 lg:w-6">
  {/* Connection line */}
  <div className="absolute inset-0 rounded-full bg-red-400/20" />

  {/* Moving signal - vertical on mobile */}
  <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-red-300 shadow-[0_0_15px_rgba(248,113,113,0.9)] animate-[flowDown_1s_linear_infinite] lg:hidden" />

  {/* Moving signal - horizontal on desktop */}
  <div className="absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-red-300 shadow-[0_0_15px_rgba(248,113,113,0.9)] animate-[flowRight_1s_linear_infinite] hidden lg:block" />
</div></span>

      {/* ESP8266 */}
      <div className="w-full max-w-md rounded-2xl border border-cyan-400/30 bg-cyan-400/[0.04] p-4 text-center lg:w-[135px] lg:max-w-none">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-400">
          IoT Gateway
        </p>

        <h4 className="mt-2 font-semibold text-white">
          ESP8266 NodeMCU
        </h4>

        <p className="mt-1 text-sm text-zinc-500">
          Wi-Fi data transmission
        </p>
      </div>

      <span className="text-cyan-400"><div className="relative h-8 w-8 lg:h-1 lg:w-6">
  {/* Connection line */}
  <div className="absolute inset-0 rounded-full bg-red-400/20" />

  {/* Moving signal - vertical on mobile */}
  <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-red-300 shadow-[0_0_15px_rgba(248,113,113,0.9)] animate-[flowDown_1s_linear_infinite] lg:hidden" />

  {/* Moving signal - horizontal on desktop */}
  <div className="absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-red-300 shadow-[0_0_15px_rgba(248,113,113,0.9)] animate-[flowRight_1s_linear_infinite] hidden lg:block" />
</div></span>

      {/* BlinkIoT */}
      <div className="w-full max-w-md rounded-2xl border border-violet-400/30 bg-violet-400/[0.04] p-4 text-center lg:w-[135px] lg:max-w-none">
        <p className="text-xs uppercase tracking-[0.2em] text-violet-400">
          Monitoring Platform
        </p>

        <h4 className="mt-2 font-semibold text-white">
          BlinkIoT
        </h4>

        <p className="mt-1 text-sm text-zinc-500">
          Remote monitoring & alert
        </p>
      </div>

      <span className="text-red-400"><div className="relative h-8 w-8 lg:h-1 lg:w-6">
  {/* Connection line */}
  <div className="absolute inset-0 rounded-full bg-red-400/20" />

  {/* Moving signal - vertical on mobile */}
  <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-red-300 shadow-[0_0_15px_rgba(248,113,113,0.9)] animate-[flowDown_1s_linear_infinite] lg:hidden" />

  {/* Moving signal - horizontal on desktop */}
  <div className="absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-red-300 shadow-[0_0_15px_rgba(248,113,113,0.9)] animate-[flowRight_1s_linear_infinite] hidden lg:block" />
</div></span>

      {/* Final Alert */}
      <div className="w-full max-w-md rounded-2xl border border-red-400/50 bg-red-400/[0.07] p-5 text-center shadow-[0_0_35px_rgba(248,113,113,0.08)] lg:w-[135px] lg:max-w-none">
        <div className="text-2xl">⚠️</div>

        <h4 className="mt-2 font-semibold text-red-300">
          ALERT DETECTED
        </h4>

        <p className="mt-1 text-sm text-zinc-400">
          Temperature threshold exceeded
        </p>
      </div>
    </div>
  </div>
)}
        {/* Data Flow */}
        <div className="mt-7 border-t border-white/10 pt-6">
          <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
            Monitoring Pipeline
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            {[
              "Sensors",
              "Arduino UNO",
              "UART",
              "ESP8266",
              "BlinkIoT",
            ].map((item, index, array) => (
              <div key={item} className="flex items-center gap-2">
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-zinc-400">
                  {item}
                </span>

                {index < array.length - 1 && (
                  <span className="text-cyan-400">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}