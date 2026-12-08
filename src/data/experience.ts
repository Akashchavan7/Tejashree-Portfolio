// Roles, newest first. Wording follows the resume.

export type Role = {
  id: string;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current: boolean;
  summary: string;
  points: string[];
  tags: string[];
};

export const EXPERIENCE: Role[] = [
  {
    id: "deekshaa",
    role: "Technical Associate",
    company: "Deekshaa Infosystem Pvt. Ltd.",
    location: "Pune",
    start: "November 2025",
    end: "Present",
    current: true,
    summary: "Front-line technical support for users and their applications.",
    points: [
      "Handling and resolving technical support tickets within defined timelines.",
      "Monitoring daily incident tickets and service requests in ticketing tools.",
      "Assisting users with system access and login issues.",
      "Software installation and application troubleshooting.",
      "Collaborating with cross-functional teams for quick issue resolution.",
    ],
    tags: ["Ticketing tools", "Incident monitoring", "User support", "Troubleshooting"],
  },
  {
    id: "daulat-pride",
    role: "Admin Assistant",
    company: "Daulat Pride India Pvt. Ltd.",
    location: "Pune",
    start: "July 2024",
    end: "October 2025",
    current: false,
    summary: "Data, reporting and day-to-day administrative support.",
    points: [
      "Entering and updating large volumes of data in company software and spreadsheets.",
      "Managing data with Microsoft Excel and Google Sheets.",
      "Generating and distributing reports to management for analysis and decisions.",
      "Administrative support for senior management and the departmental team.",
    ],
    tags: ["Microsoft Excel", "Google Sheets", "Data management", "Reporting"],
  },
];
