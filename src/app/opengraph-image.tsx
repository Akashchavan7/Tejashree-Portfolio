import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const alt = `${PROFILE.name}, ${PROFILE.title} in ${PROFILE.city}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GRADIENT = "linear-gradient(105deg, #3f6dff, #8a5cff 50%, #ff4fa3)";

// Typographic share card. No photograph, so it never goes out of date.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#eef0ff",
          backgroundColor: "#060818",
          backgroundImage:
            "radial-gradient(circle at 82% 38%, rgba(138,92,255,0.6), rgba(63,109,255,0.22) 34%, rgba(6,8,24,0) 60%), radial-gradient(circle at 96% 96%, rgba(255,79,163,0.42), rgba(6,8,24,0) 42%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundImage: GRADIENT,
              color: "#fff",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            {PROFILE.initials}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#b1b7d8" }}>
            {PROFILE.currentRole} at {PROFILE.currentCompanyShort}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 148,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: -4,
              color: "#fff",
            }}
          >
            {PROFILE.firstName}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 148,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: -4,
              backgroundImage: GRADIENT,
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {PROFILE.lastName}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 30,
          }}
        >
          <div style={{ display: "flex", fontWeight: 600 }}>{PROFILE.title}</div>
          <div style={{ display: "flex", color: "#b1b7d8" }}>{PROFILE.location}</div>
        </div>
      </div>
    ),
    size,
  );
}
