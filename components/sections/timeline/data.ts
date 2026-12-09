import type { TechTag } from "@/components/ui/card";

export interface TimelineEntry {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: TechTag[];
  type: "work" | "education";
}

export const TIMELINE_DATA: TimelineEntry[] = [
  {
    year: "2026",
    title: "Software Developer",
    subtitle: "Med Projects \nJune 2026 – Present",
    description:
      "Developed and maintained metadata-driven clinical forms (ITR, SOAP notes, and data sheets) as JSON templates. Designed clinical PDF reports in Jaspersoft with shared subreports and JSON field bindings, and wired them into the Laravel document-finalize print pipeline. Integrated forms across Laravel microservices — forms, MPI, OPD, doctor, billing, orders, auth, and reports — using MySQL and Git-based feature delivery.",
    technologies: [
      { label: "Next.js", iconName: "nextjs2" },
      { label: "Laravel", iconName: "laravel" },
      { label: "PostgreSQL", iconName: "postgresql" },
      { label: "Docker", iconName: "docker" },
      { label: "Linux", iconName: "linux" },
    ],
    type: "work",
  },
  {
    year: "2024",
    title: "Software Developer",
    subtitle: "Ascendens Asia \nJuly 2024 – June 2026",
    description:
      "Reduced System Logs module load time from 10 minutes to 3 seconds for over 30 million log entries by optimizing SQL queries, applying indexing, and implementing efficient pagination. Optimized student search across a 30,000–40,000 population by improving conditions, indexing key fields, and restructuring query logic. Deployed feature branches to UAT and Production. Configured AWS EC2, S3, CloudFront with CSP, and Route 53, and maintained Docker-based local environments. Built SQL queries for automated CSV reports that raised operations and management workload efficiency by 40%.",
    technologies: [
      { label: "Angular", iconName: "angular17" },
      { label: "GraphQL", iconName: "graphql" },
      { label: "MySQL", iconName: "mysql" },
      { label: "Laravel", iconName: "laravel" },
      { label: "Terraform", iconName: "terraform" },
      { label: "Docker", iconName: "docker" },
      { label: "Linux", iconName: "linux" },
    ],
    type: "work",
  },
  {
    year: "2024",
    title: "BS Computer Engineering",
    subtitle: "Bestlink College of the Philippines \n2019 – 2024",
    description:
      "Completed a comprehensive engineering program covering software development, digital systems, and computer architecture. Focused on full-stack web development and database systems as core specializations.",
    technologies: [],
    type: "education",
  },
  {
    year: "2019",
    title: "Information Communication Technology (ICT)",
    subtitle: "New Era University (Senior High School) \n2017 – 2019",
    description:
      "Built foundational knowledge in programming, networking, and information systems. Developed early proficiency in web technologies and database fundamentals.",
    technologies: [],
    type: "education",
  },
];
