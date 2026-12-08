import type { MetadataRoute } from "next";
import { getPortrait } from "@/lib/portrait";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const portrait = getPortrait();
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      ...(portrait ? { images: [new URL(portrait.src, siteUrl).href] } : {}),
    },
  ];
}
