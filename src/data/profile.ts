// Identity, links and site-wide copy.
// Content rule: everything here comes from Tejashri's resume, plus the roles
// she has said she is interested in. Do not add projects, certifications,
// metrics or achievements that are not on it.

export const PROFILE = {
  name: "Tejashri Pawar",
  firstName: "Tejashri",
  lastName: "Pawar",
  initials: "TP",
  title: "Technical Support Associate",
  currentRole: "Technical Associate",
  currentCompany: "Deekshaa Infosystem Pvt. Ltd.",
  currentCompanyShort: "Deekshaa Infosystem",
  city: "Pune",
  location: "Pune, Maharashtra, India",
  locationShort: "Pune, Maharashtra",
  email: "tejashripawar397@gmail.com",
  phone: "+919921643508",
  phoneDisplay: "+91 99216 43508",
  resumeUrl: "/resume/Tejashri-Pawar-Resume.pdf",
  resumeFileName: "Tejashri-Pawar-Resume.pdf",
  resumePreview: "/resume/resume-preview.webp",
} as const;

// Search listing copy. Title under 60 characters and description under 160,
// so neither is cut off in results.
export const SITE = {
  title: "Tejashri Pawar | Technical Support Associate in Pune",
  description:
    "Tejashri Pawar is a Technical Support Associate in Pune with 2 years of experience in ticket management, incident monitoring and application troubleshooting.",
  keywords: [
    "Tejashri Pawar",
    "Technical Support Associate",
    "Technical Support Associate Pune",
    "Technical Associate",
    "IT support",
    "Application support",
    "Application troubleshooting",
    "Ticket management",
    "Incident monitoring",
    "Microsoft Excel",
    "Google Sheets",
    "Client handling",
    "Sales",
  ],
} as const;

export const HERO = {
  /** Small line above the name. */
  eyebrow: ["Technical Support Associate", "Pune"],
  /** The statement beside the portrait. Accented words take the brand gradient. */
  tagline: [
    { text: "I" },
    { text: "keep" },
    { text: "people", accent: true },
    { text: "and" },
    { text: "their" },
    { text: "systems", accent: true },
    { text: "working." },
  ],
  current: "Currently at Deekshaa Infosystem, Pune",
  intro:
    "From access and login issues to application troubleshooting, I resolve support tickets on time and watch over incidents every day.",
  primaryCta: { label: "Explore Portfolio", href: "#about" },
  secondaryCta: { label: "Download Resume" },
} as const;

export const ABOUT = {
  statement: "Computer science by training. Technical support by practice.",
  body: "I started in administration at Daulat Pride India, keeping large volumes of data accurate and turning it into reports for management. Today I am a Technical Associate at Deekshaa Infosystem in Pune, resolving support tickets and troubleshooting applications.",
  facts: [
    { value: "2024", label: "In professional roles since" },
    { value: "2", label: "Roles across administration and technical support" },
    { value: "M.Sc.", label: "Computer Science, Pune" },
    { value: "3", label: "Languages: English, Hindi and Marathi" },
  ],
  journey: [
    {
      id: "study",
      title: "Computer Science",
      detail: "B.Sc. in Sangamner, then M.Sc. in Pune",
      period: "2021 to 2026",
    },
    {
      id: "admin",
      title: "Administration",
      detail: "Admin Assistant, Daulat Pride India",
      period: "2024 to 2025",
    },
    {
      id: "support",
      title: "Technical Support",
      detail: "Technical Associate, Deekshaa Infosystem",
      period: "2025 to present",
    },
  ],
  beyondWork: ["Learning new technologies", "Listening to music", "Travelling"],
} as const;

// Roles she wants next. An interest, not experience: keep it worded that way.
export const INTERESTS = {
  label: "Interested in",
  roles: ["Client handling", "Sales"],
  contactLine:
    "Open to roles in technical support, client handling and sales. Email or call and I will get back to you.",
} as const;

export const LANGUAGES = [
  { name: "English", native: "English", lang: "en" },
  { name: "Hindi", native: "हिन्दी", lang: "hi" },
  { name: "Marathi", native: "मराठी", lang: "mr" },
] as const;
