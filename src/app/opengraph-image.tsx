import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Yabs Mullo Ouma — Systems Administrator & Full-Stack Software Engineer";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          background: "#0b0f14",
          color: "#e8eef4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ color: "#f2760a", fontSize: 26, fontWeight: 700, letterSpacing: 4, marginBottom: 24 }}>
          PORTFOLIO · DOHA, QATAR
        </div>
        <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, marginBottom: 20 }}>Yabs Mullo Ouma</div>
        <div style={{ fontSize: 30, lineHeight: 1.35, color: "#c8d4df", maxWidth: 950 }}>
          Systems Administrator &amp; Full-Stack Software Engineer — Java/Spring Boot · React/TypeScript · Azure ·
          Document Control
        </div>
        <div style={{ fontSize: 24, color: "#9db0c0", marginTop: 36 }}>
          Builder of the Job Card Register — 22,144 job cards · ~21 hrs/week saved
        </div>
      </div>
    ),
    { ...size },
  );
}
