import type { Metadata } from "next";
import Skills from "@/sections/Skills";

export const metadata: Metadata = {
  title: "Technical Skills | Kenan Worku – Full-Stack Developer",
  description:
    "Explore Kenan Worku's technical skills in React, Next.js, TypeScript, Node.js, Express, FastAPI, PostgreSQL, Prisma, and Supabase.",
  alternates: {
    canonical: "https://www.kenandev.tech/skills",
  },
  openGraph: {
    title: "Technical Skills | Kenan Worku – Full-Stack Developer",
    description:
      "Explore Kenan Worku's technical skills in React, Next.js, TypeScript, Node.js, Express, FastAPI, PostgreSQL, Prisma, and Supabase.",
    url: "https://www.kenandev.tech/skills",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Technical Skills | Kenan Worku – Full-Stack Developer",
    description:
      "Explore Kenan Worku's technical skills in React, Next.js, TypeScript, Node.js, Express, FastAPI, PostgreSQL, Prisma, and Supabase.",
  },
};

export default function SkillsPage() {
  return <Skills />;
}
