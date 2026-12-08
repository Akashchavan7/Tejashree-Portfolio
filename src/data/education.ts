// Education, newest first, exactly as listed on the resume.

export type Qualification = {
  id: string;
  degree: string;
  field: string;
  place: string;
  period: string;
  percentage: number;
};

export const EDUCATION: Qualification[] = [
  {
    id: "msc",
    degree: "M.Sc.",
    field: "Computer Science",
    place: "Pune",
    period: "2024 to 2026",
    percentage: 75.0,
  },
  {
    id: "bsc",
    degree: "B.Sc.",
    field: "Computer Science",
    place: "Sangamner",
    period: "2021 to 2024",
    percentage: 78.0,
  },
  {
    id: "hsc",
    degree: "HSC",
    field: "Maharashtra State Board",
    place: "Vadgaonpan",
    period: "2020 to 2021",
    percentage: 68.4,
  },
  {
    id: "ssc",
    degree: "SSC",
    field: "Maharashtra State Board",
    place: "B.S.T. Vidyalaya",
    period: "2018 to 2019",
    percentage: 65.4,
  },
];
