import { EDUCATION } from "@/data/education";
import { EXPERIENCE } from "@/data/experience";
import { LANGUAGES, PROFILE, SITE } from "@/data/profile";
import { SKILLS } from "@/data/skills";
import { siteUrl } from "@/lib/site";

const PERSON_ID = `${siteUrl}/#person`;
const WEBSITE_ID = `${siteUrl}/#website`;
const PAGE_ID = `${siteUrl}/#profile`;

/**
 * Structured data for search engines: the site, this page as a profile page,
 * and the person it is about. Every value is read from the same data files
 * the page renders, so the two can never disagree.
 */
export function structuredData(portraitSrc?: string) {
  const current = EXPERIENCE.find((role) => role.current);
  const degrees = EDUCATION.filter((item) => item.id === "msc" || item.id === "bsc");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: siteUrl,
        name: PROFILE.name,
        description: SITE.description,
        inLanguage: "en-IN",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": PAGE_ID,
        url: siteUrl,
        name: SITE.title,
        description: SITE.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        mainEntity: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: PROFILE.name,
        givenName: PROFILE.firstName,
        familyName: PROFILE.lastName,
        jobTitle: PROFILE.title,
        description: SITE.description,
        url: siteUrl,
        ...(portraitSrc ? { image: new URL(portraitSrc, siteUrl).href } : {}),
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        knowsLanguage: LANGUAGES.map((language) => language.name),
        knowsAbout: SKILLS.map((skill) => skill.name),
        ...(current
          ? {
              worksFor: {
                "@type": "Organization",
                name: current.company,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: current.location,
                  addressCountry: "IN",
                },
              },
            }
          : {}),
        hasOccupation: {
          "@type": "Occupation",
          name: PROFILE.title,
          occupationLocation: { "@type": "City", name: PROFILE.city },
          skills: SKILLS.filter((skill) => skill.group !== "strengths")
            .map((skill) => skill.name)
            .join(", "),
        },
        hasCredential: degrees.map((degree) => ({
          "@type": "EducationalOccupationalCredential",
          name: `${degree.degree} ${degree.field}`,
          credentialCategory: "degree",
        })),
      },
    ],
  };
}

/** Serialised for a script tag, with "<" escaped so no value can close it. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
