// Builds the downloadable resume and its on-page preview from
// scripts/resume/resume.html, using a locally installed Chrome or Edge.
//
//   npm run resume
//
// Outputs public/resume/Tejashri-Pawar-Resume.pdf and resume-preview.webp.
// Set CHROME_PATH if the browser is not in a standard location.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "scripts", "resume", "resume.html");
const outDir = path.join(root, "public", "resume");
const pdf = path.join(outDir, "Tejashri-Pawar-Resume.pdf");
const preview = path.join(outDir, "resume-preview.webp");

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const browser = candidates.find((candidate) => existsSync(candidate));
if (!browser) {
  console.error("No Chrome or Edge found. Set CHROME_PATH to the browser executable.");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const profile = mkdtempSync(path.join(tmpdir(), "resume-build-"));

// Inline the fonts, so the page prints the same on any machine and the
// browser never has to fetch a second local file.
const html = readFileSync(source, "utf8").replace(/url\("(fonts\/[^"]+\.woff2)"\)/g, (_, file) => {
  const data = readFileSync(path.join(path.dirname(source), file)).toString("base64");
  return `url("data:font/woff2;base64,${data}")`;
});
const page = path.join(profile, "resume.html");
writeFileSync(page, html);
const url = pathToFileURL(page).href;
const common = ["--headless", "--disable-gpu", "--hide-scrollbars", `--user-data-dir=${profile}`];

try {
  execFileSync(browser, [...common, "--no-pdf-header-footer", `--print-to-pdf=${pdf}`, url], {
    stdio: "ignore",
  });

  // A4 at 96dpi is 794 x 1123; capture at 2x for a crisp preview.
  const shot = path.join(profile, "preview.png");
  execFileSync(
    browser,
    [...common, "--window-size=794,1123", "--force-device-scale-factor=2", `--screenshot=${shot}`, url],
    { stdio: "ignore" },
  );
  await sharp(shot).resize({ width: 1400 }).webp({ quality: 88 }).toFile(preview);
} finally {
  rmSync(profile, { recursive: true, force: true });
}

console.log("Wrote", path.relative(root, pdf), "and", path.relative(root, preview));
