import type { Metadata } from "next";
import { projects } from "@/data/projects";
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

const collectionPageData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://www.kenandev.tech/projects#collection",
  url: "https://www.kenandev.tech/projects",
  name: "Projects | Kenan Worku – Full-Stack Developer",
  description:
    "Explore projects built by Kenan Worku, including full-stack web applications, digital platforms, management systems, and custom software solutions.",
  author: {
    "@id": "https://www.kenandev.tech/#person",
  },
  mainEntity: {
    "@type": "ItemList",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: `https://www.kenandev.tech/projects/${project.slug}`,
    })),
  },
};

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionPageData).replace(/</g, "\\u003c"),
        }}
      />
      <Projects />
    </>
  );
}
