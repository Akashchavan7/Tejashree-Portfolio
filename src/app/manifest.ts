import type { MetadataRoute } from "next";
import { PROFILE, SITE } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.title,
    short_name: PROFILE.name,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#060818",
    theme_color: "#060818",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
