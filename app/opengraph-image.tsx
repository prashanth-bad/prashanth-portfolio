import { ImageResponse } from "next/og";

export const alt = "Prashanth | Computer Science & IoT Engineer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #050505 0%, #071923 55%, #050505 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "22px",
            letterSpacing: "0.22em",
            color: "#22d3ee",
            textTransform: "uppercase",
          }}
        >
          <span>PRASHANTH.</span>
          <span style={{ color: "#71717a" }}>•</span>
          <span style={{ color: "#a1a1aa", fontSize: "18px", letterSpacing: "0.14em" }}>
            COMPUTER SCIENCE &amp; IOT
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Engineering intelligent connected systems.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#a1a1aa",
              maxWidth: "920px",
              lineHeight: 1.4,
            }}
          >
            Embedded Hardware • Cloud Telemetry • Applied AI/ML • IoT Cybersecurity
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: "18px",
            color: "#67e8f9",
          }}
        >
          <span>IoT Systems</span>
          <span>•</span>
          <span>Research Publications</span>
          <span>•</span>
          <span>AI Lab &amp; RAG Assistant</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
