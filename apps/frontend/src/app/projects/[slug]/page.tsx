import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import GadaaGlobalTechCaseStudy from "@/components/GadaaGlobalTechCaseStudy";
import SmartDigitalMenuCaseStudy from "@/components/SmartDigitalMenuCaseStudy";
import VotelyCaseStudy from "@/components/VotelyCaseStudy";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found | Kenan Worku" };

  if (slug === "gadaa-global-tech") {
    const title = "Gadaa Global Technologies | Electronics E-commerce Platform by Kenan Worku";
    const description =
      "Independent full-stack e-commerce platform by Kenan Worku: electronics discovery, stock-verified orders, pay-later checkout, and staff inventory operations.";

    return {
      title,
      description,
      alternates: {
        canonical: "https://www.kenandev.tech/projects/gadaa-global-tech",
      },
      openGraph: {
        siteName: "Kenan Worku",
        title,
        description,
        url: "https://www.kenandev.tech/projects/gadaa-global-tech",
        type: "article",
        images: [
          {
            url: "/projects/gadaa-global-tech/home_page.png",
            width: 1349,
            height: 768,
            alt: "Gadaa Global Technologies electronics storefront homepage",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["/projects/gadaa-global-tech/home_page.png"],
      },
    };
  }

  if (slug === "smart-digital-menu") {
    return {
      title: "Smart Digital Menu | Kenan Worku – Full-Stack Developer",
      description:
        "Explore Smart Digital Menu, a full-stack QR-based restaurant menu and ordering platform built by Kenan Worku using Next.js, PostgreSQL, Prisma, and Supabase.",
      alternates: {
        canonical: "https://www.kenandev.tech/projects/smart-digital-menu",
      },
      openGraph: {
        siteName: "Kenan Worku",
        title: "Smart Digital Menu | Kenan Worku – Full-Stack Developer",
        description:
          "Explore Smart Digital Menu, a full-stack QR-based restaurant menu and ordering platform built by Kenan Worku using Next.js, PostgreSQL, Prisma, and Supabase.",
        url: "https://www.kenandev.tech/projects/smart-digital-menu",
        type: "article",
        images: [
          {
            url: "/projects/smart-digital-menu/cover.jpg",
            width: 1200,
            height: 675,
            alt: "Smart Digital Menu QR ordering stand, mobile ordering interface, and restaurant management dashboard",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Smart Digital Menu | Kenan Worku – Full-Stack Developer",
        description:
          "Explore Smart Digital Menu, a full-stack QR-based restaurant menu and ordering platform built by Kenan Worku using Next.js, PostgreSQL, Prisma, and Supabase.",
        images: ["/projects/smart-digital-menu/cover.jpg"],
      },
    };
  }

  if (slug === "votely") {
    return {
      title: "Votely | Online Awards & Voting Platform by Kenan Worku",
      description:
        "Explore Votely, an online awards and voting platform built by Kenan Worku. Organizers can manage events, categories, and nominees, while voters verify their phone numbers through OTP, cast votes, and view published results.",
      alternates: {
        canonical: "https://www.kenandev.tech/projects/votely",
      },
      openGraph: {
        siteName: "Kenan Worku",
        title: "Votely | Online Awards & Voting Platform by Kenan Worku",
        description:
          "Explore Votely, an online awards and voting platform built by Kenan Worku. Organizers can manage events, categories, and nominees, while voters verify their phone numbers through OTP, cast votes, and view published results.",
        url: "https://www.kenandev.tech/projects/votely",
        type: "article",
        images: [
          {
            url: "/projects/votely/cover.jpg",
            width: 1200,
            height: 675,
            alt: "Votely Online Awards & Voting Platform organizer dashboard, public voting interface, and SMS OTP verification modal",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Votely | Online Awards & Voting Platform by Kenan Worku",
        description:
          "Explore Votely, an online awards and voting platform built by Kenan Worku. Organizers can manage events, categories, and nominees, while voters verify their phone numbers through OTP, cast votes, and view published results.",
        images: ["/projects/votely/cover.jpg"],
      },
    };
  }

  return {
    title: `${project.title} | Kenan Worku`,
    description: project.description,
  };
}

function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function createProjectBreadcrumb(name: string, projectUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${projectUrl}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.kenandev.tech/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: "https://www.kenandev.tech/projects",
      },
      {
        "@type": "ListItem",
        position: 3,
        name,
        item: projectUrl,
      },
    ],
  };
}

function ProjectJsonLd({
  softwareApplicationData,
  breadcrumbData,
}: {
  softwareApplicationData: Record<string, unknown>;
  breadcrumbData: Record<string, unknown>;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(softwareApplicationData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbData),
        }}
      />
    </>
  );
}

export default async function ProjectCaseStudy({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    notFound();
  }

  const projectIndex = projects.findIndex((item) => item.slug === project.slug);
  const relatedProjects = projects.filter((item) => item.slug !== project.slug);
  const previous = projects[(projectIndex - 1 + projects.length) % projects.length];
  const next = projects[(projectIndex + 1) % projects.length];

  if (project.slug === "votely") {
    const projectUrl = "https://www.kenandev.tech/projects/votely";

    const softwareApplicationData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${projectUrl}#software`,
      name: "Votely",
      url: projectUrl,
      description:
        "An online awards and voting platform where organizers create and manage voting events, categories, and nominees while voters verify their phone numbers through OTP, cast votes, and view published results.",
      applicationCategory: "BusinessApplication",
      image: "https://www.kenandev.tech/projects/votely/cover.jpg",
      author: {
        "@id": "https://www.kenandev.tech/#person",
      },
    };

    const breadcrumbData = createProjectBreadcrumb("Votely", projectUrl);

    return (
      <>
        <ProjectJsonLd
          softwareApplicationData={softwareApplicationData}
          breadcrumbData={breadcrumbData}
        />
        <VotelyCaseStudy
          project={project}
          previous={previous}
          next={next}
          relatedProjects={relatedProjects}
        />
      </>
    );
  }

  if (project.slug === "gadaa-global-tech") {
    const projectUrl = "https://www.kenandev.tech/projects/gadaa-global-tech";

    const softwareApplicationData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${projectUrl}#software`,
      name: project.title,
      url: projectUrl,
      description:
        "An independently developed electronics e-commerce platform with searchable products, stock-verified pay-later orders, and staff inventory operations.",
      applicationCategory: "BusinessApplication",
      image: "https://www.kenandev.tech/projects/gadaa-global-tech/home_page.png",
      author: {
        "@id": "https://www.kenandev.tech/#person",
      },
    };

    const breadcrumbData = createProjectBreadcrumb(project.title, projectUrl);

    return (
      <>
        <ProjectJsonLd
          softwareApplicationData={softwareApplicationData}
          breadcrumbData={breadcrumbData}
        />
        <GadaaGlobalTechCaseStudy
          project={project}
          previous={previous}
          next={next}
        />
      </>
    );
  }

  if (project.slug === "smart-digital-menu") {
    const projectUrl = "https://www.kenandev.tech/projects/smart-digital-menu";

    const softwareApplicationData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${projectUrl}#software`,
      name: project.title,
      url: projectUrl,
      description:
        "A full-stack QR-based restaurant menu and ordering platform that lets customers scan table QR codes, browse menus, place orders, and track progress while restaurant staff manage orders and menu items from an operations dashboard.",
      applicationCategory: "BusinessApplication",
      image: "https://www.kenandev.tech/projects/smart-digital-menu/cover.jpg",
      author: {
        "@id": "https://www.kenandev.tech/#person",
      },
    };

    const breadcrumbData = createProjectBreadcrumb(project.title, projectUrl);

    return (
      <>
        <ProjectJsonLd
          softwareApplicationData={softwareApplicationData}
          breadcrumbData={breadcrumbData}
        />
        <SmartDigitalMenuCaseStudy
          project={project}
          previous={previous}
          next={next}
          relatedProjects={relatedProjects}
        />
      </>
    );
  }

  notFound();
}
