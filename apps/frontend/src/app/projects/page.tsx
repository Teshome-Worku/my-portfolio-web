import type { Metadata } from "next";
import Projects from "@/sections/Projects";

export const metadata: Metadata = {
  title: "Projects by Kenan Worku | Full-Stack Development Portfolio",
  description:
    "Explore projects built by Kenan Worku, including full-stack web applications, digital platforms, management systems, and custom software solutions.",
  alternates: {
    canonical: "https://www.kenandev.tech/projects",
  },
  openGraph: {
    title: "Projects by Kenan Worku | Full-Stack Development Portfolio",
    description:
      "Explore projects built by Kenan Worku, including full-stack web applications, digital platforms, management systems, and custom software solutions.",
    url: "https://www.kenandev.tech/projects",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects by Kenan Worku | Full-Stack Development Portfolio",
    description:
      "Explore projects built by Kenan Worku, including full-stack web applications, digital platforms, management systems, and custom software solutions.",
  },
};

export default function ProjectsPage() {
  return <Projects />;
}
