import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const baseUrl = "https://www.kenandev.tech";
const aboutImageUrl = `${baseUrl}/images/kenan-worku.jpg`;

const staticRoutes = [
  { path: "/", priority: 1.0 },
  { path: "/about", priority: 0.8 },
  { path: "/projects", priority: 0.8 },
  { path: "/skills", priority: 0.8 },
  { path: "/contact", priority: 0.8 },
] as const;

function toAbsoluteUrl(path: string): string | undefined {
  if (!path.startsWith("/") || path.startsWith("//")) return undefined;

  const url = new URL(path, baseUrl);
  if (url.origin !== baseUrl || url.pathname === "//") return undefined;

  return url.toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];
  const seenUrls = new Set<string>();

  const addEntry = (
    path: string,
    metadata: Pick<MetadataRoute.Sitemap[number], "changeFrequency" | "priority" | "images">,
  ) => {
    const url = toAbsoluteUrl(path);
    if (!url || seenUrls.has(url)) return;

    seenUrls.add(url);
    entries.push({ url, lastModified, ...metadata });
  };

  for (const route of staticRoutes) {
    addEntry(route.path, {
      changeFrequency: "weekly",
      priority: route.priority,
      ...(route.path === "/about" ? { images: [aboutImageUrl] } : {}),
    });
  }

  for (const project of projects) {
    // The project detail route renders each supported case study explicitly.
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)) continue;

    addEntry(`/projects/${project.slug}`, {
      changeFrequency: "monthly",
      priority:
        project.slug === "gadaa-global-tech"
          ? 0.98
          : project.slug === "smart-digital-menu"
            ? 0.95
            : 0.7,
    });
  }

  return entries;
}
