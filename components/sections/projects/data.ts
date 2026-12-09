import { LayoutTemplate, Database, Smartphone } from "lucide-react";
import type { ProjectType } from "@/components/sections/_components/project-card";

export const PROJECTS: ProjectType[] = [
  {
    id: "proj-1",
    title: "DTR Generator for Maclang",
    description: "A modern, dynamic web application designed to encode Daily Time Records (DTR) and generate perfectly formatted Excel reports matching the Civil Service Form No. 48 standard. Built specifically for the needs of Maclang Hospital.",
    image: "/dtr-generator-for-maclang-preview.png",
    icon: LayoutTemplate,
    tags: [
      { label: "React.js", iconName: "react" },
      { label: "TypeScript", iconName: "typescript" },
      { label: "Vite", iconName: "vitejs" },
      { label: "Tailwind CSS", iconName: "tailwindcss" },
      { label: "ExcelJS" },
      { label: "Shadcn UI", iconName: "shadcnui" },
      { label: "React Hook Form" }
    ],
    liveUrl: "https://dtr-generator-for-maclang.vercel.app/",
    githubUrl: "https://github.com/kenfrianeza-dev/dtr-generator-for-maclang",
    status: "done",
    liveUrlDisabled: false
  },
  {
    id: "proj-2",
    title: "Next Prisma Postgres Template",
    description: "A modern, production-ready boilerplate for building full-stack web applications with Next.js, Prisma ORM, and PostgreSQL. Includes authentication, role-based access control, and a polished UI with shadcn/ui components.",
    image: "/nextjs-prisma-postgres-boilerplate-preview.png",
    icon: Database,
    tags: [
      { label: "Next.js", iconName: "nextjs2" },
      { label: "TypeScript", iconName: "typescript" },
      { label: "Prisma", iconName: "prisma" },
      { label: "PostgreSQL", iconName: "postgresql" },
      { label: "Docker", iconName: "docker" },
      { label: "Vite", iconName: "vitejs" },
      { label: "Tailwind CSS", iconName: "tailwindcss" },
      { label: "Shadcn UI", iconName: "shadcnui" }
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/kenfrianeza-dev/nextjs-prisma-postgres-boilerplate",
    status: "in progress",
    liveUrlDisabled: true
  },
  {
    id: "proj-3",
    title: "Android Settings UI",
    description: "A modern frontend showcase replicating the Android settings interface to demonstrate advanced UI development skills. Built entirely with React and Tailwind CSS, this project highlights pixel-perfect attention to native design patterns, responsive layouts, and modern aesthetics.",
    image: "/android-settings-ui-preview.png",
    icon: Smartphone,
    tags: [
      { label: "React.js", iconName: "react" },
      { label: "Vite", iconName: "vitejs" },
      { label: "Tailwind CSS", iconName: "tailwindcss" },
    ],
    liveUrl: "https://ken-frianeza-android-settings-ui.vercel.app/",
    githubUrl: "https://github.com/kenfrianeza-dev/android-settings-ui",
    status: "done",
    liveUrlDisabled: false
  }
];
