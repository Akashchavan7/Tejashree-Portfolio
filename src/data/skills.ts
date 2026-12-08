// Skills from the resume. Descriptions restate what the resume says about
// each one. No proficiency scores: the resume gives none.

export const SKILL_GROUPS = [
  { id: "support", label: "Support" },
  { id: "tools", label: "Tools" },
  { id: "strengths", label: "Strengths" },
] as const;

export type SkillGroupId = (typeof SKILL_GROUPS)[number]["id"];

export type SkillIcon =
  | "headset"
  | "wrench"
  | "ticket"
  | "activity"
  | "sheet"
  | "table"
  | "puzzle"
  | "users"
  | "clock"
  | "shuffle";

export type Skill = {
  id: string;
  name: string;
  group: SkillGroupId;
  icon: SkillIcon;
  detail: string;
};

export const SKILLS: Skill[] = [
  {
    id: "technical-support",
    name: "Technical Support",
    group: "support",
    icon: "headset",
    detail: "Resolving support tickets within defined timelines.",
  },
  {
    id: "application-troubleshooting",
    name: "Application Troubleshooting",
    group: "support",
    icon: "wrench",
    detail: "System access, login issues and software installation.",
  },
  {
    id: "ticket-management",
    name: "Ticket Management",
    group: "support",
    icon: "ticket",
    detail: "Tracking tickets and service requests in ticketing tools.",
  },
  {
    id: "incident-monitoring",
    name: "Incident Monitoring",
    group: "support",
    icon: "activity",
    detail: "Daily monitoring of incident tickets and service requests.",
  },
  {
    id: "microsoft-office",
    name: "Microsoft Excel and Word",
    group: "tools",
    icon: "sheet",
    detail: "Spreadsheets, data entry and reports for management.",
  },
  {
    id: "google-sheets",
    name: "Google Sheets",
    group: "tools",
    icon: "table",
    detail: "Keeping large volumes of data accurate and current.",
  },
  {
    id: "problem-solving",
    name: "Problem Solving",
    group: "strengths",
    icon: "puzzle",
    detail: "Working an issue through to its resolution.",
  },
  {
    id: "team-collaboration",
    name: "Team Collaboration",
    group: "strengths",
    icon: "users",
    detail: "Working with cross-functional teams to resolve issues quickly.",
  },
  {
    id: "time-management",
    name: "Time Management",
    group: "strengths",
    icon: "clock",
    detail: "Delivering within defined timelines.",
  },
  {
    id: "adaptability",
    name: "Adaptability",
    group: "strengths",
    icon: "shuffle",
    detail: "From administration to technical support.",
  },
];
