# Tejashri Pawar — Portfolio

Personal portfolio of Tejashri Pawar, Technical Support Associate, Pune.
One page: a full-screen hero built around her name and portrait, then About, Experience,
Skills, Education and Languages, Resume and Contact.

## Run it

```bash
npm install
npm run dev        # http://localhost:6800
```

| Command             | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Development server on port 6800                      |
| `npm run build`     | Production build                                     |
| `npm run start`     | Serve the production build on port 6800              |
| `npm run lint`      | ESLint                                               |
| `npm run typecheck` | TypeScript, no emit                                  |
| `npm run resume`    | Rebuild the resume PDF and its preview (see below)   |

Requires Node 20.9 or newer.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion,
GSAP with ScrollTrigger, Lenis, Lucide icons.

## Where things live

```
src/
  app/            layout, page, global styles, SEO files (icon, Open Graph and X
                  images, robots, sitemap, manifest, 404)
  data/           all site content: profile, experience, skills, education, navigation
  components/
    hero/         the hero and its scroll cue
    sections/     About, Experience, ScrollBand, Skills, Education, Resume, Contact
    layout/       header, footer, intro curtain
    ui/           SnapCarousel, Reveal, TiltCard, Magnetic, CountUp, CopyButton,
                  SectionHeading
    analytics/    opt-in Google Analytics / Ads tag and click events
    providers/    Framer Motion config, smooth scrolling
  hooks/          media query, pointer parallax, active section
  lib/            GSAP setup, portrait lookup, site URL, structured data
public/
  images/         the portrait goes here (see below)
  resume/         the downloadable PDF and its preview image
scripts/
  resume/         HTML source of the resume and its font
```

## Editing content

Every word on the site comes from the files in `src/data`. Change a role, a skill or
a percentage there and the page, the metadata and the structured data follow.

One rule: the site only states what is on Tejashri's resume, plus the roles she wants
next (client handling and sales, in `INTERESTS`), which are worded as interests, not
experience. No invented projects, certifications, testimonials, statistics or skill
percentages.

## The portrait

The hero is designed around a portrait standing in the centre, in front of her first
name. `public/images/tejashri-pawar-portrait-cutout.webp` is currently a stand-in cut
from a casual photo. Replace it with a professional portrait when there is one: keep the
same file name and the hero, the structured data and the sitemap pick it up on the next
build. With no file at all, her first and last name fill the stage instead.

| File name                                        | Result                                                          |
| ------------------------------------------------ | --------------------------------------------------------------- |
| `tejashri-pawar-portrait-cutout.webp` or `.png`  | Transparent cutout. She stands in front of her name. Best look. |
| `tejashri-pawar-portrait.webp`, `.jpg` or `.png` | Ordinary photo. It is shown in an arch in the centre.           |

What works best:

- Head to waist, facing the camera, formal or smart clothing.
- For the cutout: a transparent background with clean edges, cropped close above the
  hair so her head overlaps the name. The bottom edge fades out on its own.
- Between 3:4 and square, at least 1200 px tall.
- Soft, even light. Keep the file under about 400 KB (WebP at quality 80 to 85 is plenty).

## The resume

`public/resume/Tejashri-Pawar-Resume.pdf` is the file behind every download button.
`public/resume/resume-preview.webp` is the image shown in the Resume section.

Both are generated from `scripts/resume/resume.html`:

```bash
npm run resume
```

The script needs Google Chrome or Microsoft Edge installed. The font (Noto Serif) is in
`scripts/resume/fonts` and is embedded by the script, so the PDF looks the same on any
machine. To use a different PDF, replace the file in `public/resume` and keep the name,
then update the preview image to match.

## Deploying

Set `NEXT_PUBLIC_SITE_URL` to the public address (for example
`https://tejashripawar.com`) so canonical links, the sitemap and the share image point
at the right domain. On Vercel the production domain is detected automatically.
All settings are listed in `.env.example`.

## Search and ads

Already in place: a title and description written for search results, canonical URL,
Open Graph and X share cards, `robots.txt`, `sitemap.xml`, and JSON-LD structured
data (WebSite, ProfilePage and Person, built from `src/data`). The hero renders in plain
CSS, so the name and portrait paint without waiting for scripts.

After the site is live:

1. Add the domain to Google Search Console and Bing Webmaster Tools. Put their
   verification tokens in `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`,
   redeploy, verify, then submit `/sitemap.xml`.
2. Check the structured data with Google's Rich Results Test.
3. For measurement, set `NEXT_PUBLIC_GA_ID` (Google Analytics 4). For a Google Ads
   campaign, also set `NEXT_PUBLIC_GOOGLE_ADS_ID` and, to count leads,
   `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION`.

With none of the measurement IDs set, no third-party script loads. When they are set,
three events are reported: `contact_email`, `contact_call` and `resume_download`.
Only the event name is sent, never the address or number.

## Motion and accessibility

- With "reduce motion" turned on in the operating system, smooth scrolling, parallax,
  the skills auto-slide and scroll-driven animation are switched off.
- The Skills and Languages carousels use native scroll snapping: swipe, trackpad,
  keyboard and the arrow buttons all work, and the auto-slide pauses on hover, focus,
  touch or the pause button.
- The page has a skip link, visible focus states, labelled landmarks and working
  `mailto:` and `tel:` links.
