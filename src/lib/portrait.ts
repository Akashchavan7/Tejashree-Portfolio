// Server-side only: reads the public folder at build time.
import { existsSync } from "node:fs";
import path from "node:path";

export type Portrait = {
  src: string;
  /**
   * "framed": an ordinary photograph, cropped inside the hero arch.
   * "cutout": a transparent-background image; the figure rises out of the arch.
   */
  mode: "framed" | "cutout";
};

// The hero looks for the professional portrait here. Add one of these files
// to public/images and rebuild; nothing else needs to change.
const CANDIDATES: Array<{ file: string; mode: Portrait["mode"] }> = [
  { file: "tejashri-pawar-portrait-cutout.webp", mode: "cutout" },
  { file: "tejashri-pawar-portrait-cutout.png", mode: "cutout" },
  { file: "tejashri-pawar-portrait.webp", mode: "framed" },
  { file: "tejashri-pawar-portrait.jpg", mode: "framed" },
  { file: "tejashri-pawar-portrait.jpeg", mode: "framed" },
  { file: "tejashri-pawar-portrait.png", mode: "framed" },
];

export function getPortrait(): Portrait | null {
  const dir = path.join(process.cwd(), "public", "images");
  const found = CANDIDATES.find(({ file }) => existsSync(path.join(dir, file)));
  return found ? { src: `/images/${found.file}`, mode: found.mode } : null;
}
