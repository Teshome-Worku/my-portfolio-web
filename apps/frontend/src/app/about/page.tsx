import type { Metadata } from "next";
import About from "@/sections/About";

const portraitImageUrl = "https://www.kenandev.tech/images/kenan-worku.jpg";

export const metadata: Metadata = {
  title: "About Kenan Worku | Full-Stack Developer",
  description:
    "Learn more about Kenan Worku, a Full-Stack Developer focused on building modern websites, scalable web applications, and practical digital solutions.",
  alternates: {
    canonical: "https://www.kenandev.tech/about",
  },
  openGraph: {
    title: "About Kenan Worku | Full-Stack Developer",
    description:
      "Learn more about Kenan Worku, a Full-Stack Developer focused on building modern websites, scalable web applications, and practical digital solutions.",
    url: "https://www.kenandev.tech/about",
    type: "website",
    images: [
      {
        url: portraitImageUrl,
        alt: "Kenan Worku, Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Kenan Worku | Full-Stack Developer",
    description:
      "Learn more about Kenan Worku, a Full-Stack Developer focused on building modern websites, scalable web applications, and practical digital solutions.",
  },
};

const profilePageData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://www.kenandev.tech/about#profilepage",
  url: "https://www.kenandev.tech/about",
  name: "About Kenan Worku | Full-Stack Developer",
  primaryImageOfPage: {
    "@type": "ImageObject",
    "@id": "https://www.kenandev.tech/about#primaryimage",
    url: portraitImageUrl,
    contentUrl: portraitImageUrl,
    caption: "Kenan Worku, Full-Stack Developer",
  },
  mainEntity: {
    "@id": "https://www.kenandev.tech/#person",
  },
};

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/Teshome-Worku",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2.247a10 10 0 0 0-3.162 19.487c.5.088.687-.212.687-.475v-1.875c-2.775.6-3.362-1.225-3.362-1.225-.45-1.15-1.112-1.462-1.112-1.462-.912-.612.062-.6.062-.6 1.012.075 1.55 1.037 1.55 1.037.9 1.538 2.363 1.1 2.938.838.088-.65.35-1.1.65-1.35-2.225-.25-4.563-1.112-4.563-4.937 0-1.088.388-1.975 1.025-2.675-.1-.263-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.025a9.28 9.28 0 0 1 2.5-.337 9.3 9.3 0 0 1 2.5.337c1.9-1.288 2.75-1.025 2.75-1.025.55 1.375.2 2.387.1 2.65.65.7 1.025 1.587 1.025 2.675 0 3.837-2.35 4.675-4.575 4.925.362.312.675.912.675 1.85v2.75c0 .263.187.575.687.475A10.005 10.005 0 0 0 12 2.247z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/kenan-worku-017834392/",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profilePageData).replace(/</g, "\\u003c"),
        }}
      />
      <About />
      <section
        className="bg-[#0A0A0A] border-t border-[#262626] py-12 md:py-14"
        aria-labelledby="about-social-heading"
      >
        <div className="about-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D65A00] mb-2">
              Elsewhere
            </p>
            <h2
              id="about-social-heading"
              className="text-xl sm:text-2xl font-semibold tracking-tight text-[#FFFFFF]"
            >
              Connect on GitHub &amp; LinkedIn
            </h2>
            <p className="mt-1.5 text-sm text-[#A3A3A3] max-w-md leading-relaxed">
              Explore my open-source repositories, commits, and professional background.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:min-w-[26rem]">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl bg-[#171717] border border-[#262626] px-5 py-3.5 text-[#FFFFFF] transition-all duration-200 hover:bg-[#1F1F1F] hover:border-[#BB4D00] hover:-translate-y-0.5"
              >
                <span className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0A0A0A] border border-[#262626] text-[#D4D4D4] group-hover:text-[#FFFFFF] group-hover:border-[#BB4D00]/60 transition-colors duration-200">
                    {item.icon}
                  </span>
                  <span className="flex flex-col min-w-0">
                    <span className="text-sm font-semibold text-[#FFFFFF] leading-snug">
                      {item.name}
                    </span>

                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="text-sm text-[#A3A3A3] group-hover:text-[#FFFFFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                >
                  ↗
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
