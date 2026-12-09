import {
  Globe,
  Server,
  Database,
  Cloud,
  Wrench,
  Code2,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Skill {
  label: string;
  iconName?: string;
}

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: Skill[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    icon: Globe,
    skills: [
      { label: "React.js", iconName: "react" },
      { label: "Next.js", iconName: "nextjs2" },
      { label: "Angular", iconName: "angular17" },
      { label: "TailwindCSS", iconName: "tailwindcss" },
      { label: "ShadcnUI", iconName: "shadcnui" },
      { label: "JavaScript", iconName: "js" },
      { label: "TypeScript", iconName: "typescript" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { label: "Laravel", iconName: "laravel" },
      { label: "PHP", iconName: "php" },
      { label: "Node.js", iconName: "nodejs" },
    ],
  },
  {
    title: "APIs & Communication",
    icon: Code2,
    skills: [
      { label: "RESTful APIs" },
      { label: "GraphQL", iconName: "graphql" },
      { label: "Prisma", iconName: "prisma" },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: [
      { label: "MySQL", iconName: "mysql" },
      { label: "PostgreSQL", iconName: "postgresql" },
      { label: "MongoDB", iconName: "mongodb" },
      { label: "Redis", iconName: "redis" },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: [
      { label: "AWS EC2", iconName: "aws" },
      { label: "S3 Bucket", iconName: "aws" },
      { label: "CloudFront", iconName: "aws" },
      { label: "Route 53", iconName: "aws" },
      { label: "Terraform", iconName: "terraform" },
      { label: "Deployment & Server Management" },
    ],
  },
  {
    title: "Tools & Version Control",
    icon: Wrench,
    skills: [
      { label: "Docker", iconName: "docker" },
      { label: "Linux", iconName: "linux" },
      { label: "Bash", iconName: "bash" },
      { label: "GitHub", iconName: "github" },
      { label: "Jira", iconName: "jira" },
      { label: "Bitbucket", iconName: "bitbucket" },
      { label: "CI/CD Concepts" },
      { label: "Cursor", iconName: "cursor" },
      { label: "Claude Code", iconName: "claude" },
      { label: "VSCode", iconName: "vscode" },
      { label: "Gemini", iconName: "gemini" },
      { label: "Agentic & Prompt Engineering" },
    ],
  },
  {
    title: "Core Competencies",
    icon: Users,
    skills: [
      { label: "Problem Solving" },
      { label: "Collaboration" },
    ],
  },
];
