import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: "linear-gradient(135deg, #3f6dff, #8a5cff 55%, #ff4fa3)",
          color: "#fff",
          fontSize: 84,
          fontWeight: 800,
          letterSpacing: -3,
        }}
      >
        {PROFILE.initials}
      </div>
    ),
    size,
  );
}
