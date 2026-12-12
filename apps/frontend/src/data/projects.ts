import type { StaticImageData } from "next/image";
import smartMenuCover from "@/assets/smart-digital-menu-cover.jpg";
import votelyCover from "@/assets/votely-cover.jpg";

export type Project = {
  slug: string;
  number: string;
  featured?: boolean;
  title: string;
  category: string;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: { name: string; role: string }[];
  contribution: string;
  lessons: string;
  image: StaticImageData | string | null;
  imageAlt: string;
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "gadaa-global-tech",
    number: "01",
    featured: true,
    title: "Gadaa Global Technologies",
    category: "Electronics E-commerce Platform",
    description:
      "Independent electronics commerce with product discovery, stock-verified orders, pay-later checkout, and staff inventory tools.",
    overview:
      "An independent portfolio project inspired by electronics retail workflows, connecting product discovery, stock-aware ordering, and staff operations.",
    problem:
      "Electronics retailers need accessible product browsing, organized prices and stock, dependable order handling, and practical tools for store staff.",
    solution:
      "A database-backed storefront leads customers from catalog search to pay-later checkout, while protected staff tools manage orders, products, and inventory.",
    features: [
      "Product search, categories, filters, and sorting",
      "Dynamic product details with current prices and stock",
      "Guest cart and wishlist",
      "Server-side price, quantity, and stock verification",
      "Customer details with pickup or delivery selection",
      "Pay-later ordering without online payment processing",
      "Order status, inventory, staff invitations, and role-based access",
      "Telegram order notifications to a configured chat",
    ],
    technologies: [
      { name: "Next.js", role: "Storefront and server-side application" },
      { name: "React", role: "Interactive customer and staff interfaces" },
      { name: "TypeScript", role: "Typed application and data flows" },
      { name: "Tailwind CSS", role: "Responsive interface styling" },
      { name: "PostgreSQL", role: "Product, inventory, and order persistence" },
      { name: "Supabase", role: "Managed PostgreSQL and staff authentication" },
      { name: "Prisma ORM", role: "Database schema and queries" },
      { name: "Telegram Bot API", role: "Order notifications to a configured chat" },
      { name: "Vercel", role: "Application deployment" },
    ],
    contribution:
      "Independently designed and built the storefront, server-side order flow, database model, staff operations, and Telegram notifications.",
    lessons:
      "Reliable commerce depends on checking prices and stock at order time, then keeping the staff workflow connected to the same source of truth.",
    image: "/projects/gadaa-global-tech/home_page.png",
    imageAlt:
      "Gadaa Global Technologies electronics storefront homepage with product search, category navigation, and featured devices",
    github: "https://github.com/Teshome-Worku/gadaa-global-tech-e-commerce",
    live: "https://gadaa.kenandev.tech",
  },
  {
    slug: "smart-digital-menu",
    number: "02",
    title: "Smart Digital Menu",
    category: "Restaurant Management Platform",
    description: "A mobile-first restaurant ordering platform that lets customers scan a table QR code, browse the menu, place orders, and track progress while restaurant staff manage orders and menu items from a dashboard.",
    overview: "Smart Digital Menu bridges dine-in restaurant guests and kitchen operations. By replacing static physical menus with an instant QR-driven digital interface, customers can inspect dishes, customize selections, and review orders from their mobile phones, while staff manage incoming orders, menu items, and preparation status directly from a unified operations dashboard.",
    problem: "Traditional restaurant ordering frequently suffers from paper menu bottlenecks, delays during peak service hours, and order miscommunication between dining tables and the kitchen. Guests wait for physical menus and staff attention, while restaurant operators lack real-time visibility into table turnover, item availability, and active kitchen queues.",
    solution: "Smart Digital Menu provides an end-to-end QR ordering flow paired with a real-time kitchen operations dashboard. Diners scan a dedicated table QR code to browse dynamic categorized menus with clear imagery and pricing, customize items, and track order stages, while restaurant managers monitor active orders, update preparation states, and toggle menu availability in real time.",
    features: [
      "QR-based table session resolution",
      "Mobile-first menu browsing with dish detail modals",
      "Interactive cart, quantity adjustments, and order submission",
      "Chapa digital payment checkout integration (Test Mode verified)",
      "Real-time restaurant operations dashboard with live order queues",
      "Order status progression tracking (New → Preparing → Ready → Served)",
      "Menu catalog and category management for staff",
    ],
    technologies: [
      { name: "Next.js", role: "Customer frontend & server-rendered interface" },
      { name: "TypeScript", role: "Type safety across order flows and data contracts" },
      { name: "Tailwind CSS", role: "Responsive styling and mobile-optimized layouts" },
      { name: "Express.js", role: "Backend API routing and order state endpoints" },
      { name: "PostgreSQL", role: "Relational persistence for orders, tables, and menu items" },
      { name: "Prisma ORM", role: "Type-safe database modeling and query execution" },
    ],
    contribution: "I designed and implemented the full-stack architecture, including the customer-facing mobile ordering experience, the real-time restaurant operations dashboard, the Express API endpoints, and the Prisma schema connecting tables, categories, menu items, and order lifecycles.",
    lessons: "Designing a dual-sided application highlighted the importance of keeping customer-facing mobile interactions friction-free while providing dense, clear status indicators and controls on the restaurant operations dashboard.",
    image: smartMenuCover,
    imageAlt: "Smart Digital Menu QR ordering stand, mobile ordering interface, and restaurant management dashboard",
    github: "https://github.com/Teshome-Worku/smart_digital_menu",
    live: "https://smart-digital-menu.vercel.app/",
  },
  {
    slug: "votely",
    number: "03",
    title: "Votely — Online Awards & Voting Platform",
    category: "Online Awards & Voting Platform",
    description: "A secure, multi-organizer awards platform that enables event creation, phone-verified public voting, live competition management, and certified results.",
    overview: "Votely is a multi-tenant awards and voting platform engineered for transparent competitions. It enables organizers to create customized award events, define categories and nominees, and monitor real-time standings, while allowing the public to vote through tamper-resistant, phone-based OTP verification powered by AfroMessage SMS.",
    problem: "Award competitions and public talent votes frequently battle ballot stuffing, automated bot abuse, opaque spreadsheet tabulation, and disputed outcomes. Free online polls lack identity verification, while enterprise voting tools impose high per-seat software fees or excessive registration barriers on voters, depressing engagement.",
    solution: "Votely introduces an awards-first architecture that unifies public transparency with rigorous server-side voting verification. Organizers manage events with countdown schedules, categories, and contender rosters from an organizer console. Voters cast ballots via one-time SMS passwords with strict per-phone rate limits, and platform administrators retain system oversight with an immutable audit trail.",
    features: [
      "Organizer authentication and dedicated organizer event console",
      "Dynamic competition creation with categories, nominees, and countdown voting windows",
      "Phone-number-based OTP ballot verification via AfroMessage SMS integration",
      "Server-enforced vote deduplication (strictly 1 vote per verified phone per category)",
      "Public awards discovery, responsive contender cards, and live standings",
      "Platform administrator dashboard with system oversight and security audit trail",
      "Automated vote certification and winner finalization upon voting window closure",
    ],
    technologies: [
      { name: "Next.js", role: "Full-stack framework with React App Router & Server Actions" },
      { name: "TypeScript", role: "End-to-end type safety across ballots, events, and auth contracts" },
      { name: "Tailwind CSS", role: "Dark violet & navy design system with responsive layouts" },
      { name: "PostgreSQL & Supabase", role: "Relational persistence with row-level security and indexing" },
      { name: "Prisma ORM", role: "Schema modeling, relational migrations, and ACID transactions" },
      { name: "AfroMessage SMS", role: "Direct telecommunications gateway for 6-digit OTP dispatch" },
    ],
    contribution: "I architected and developed the full-stack system, including the organizer event management console, the platform administration oversight dashboard, the public voting interface with countdown timers, the AfroMessage SMS OTP verification pipeline, and the Prisma database schema enforcing multi-tenant isolation and duplicate-vote prevention.",
    lessons: "Engineering a public-facing voting mechanism demonstrated that preventing abuse requires defense in depth—combining cryptographic receipt generation, server-side phone number normalization, rate limiting, and database-level unique constraints to guarantee election integrity.",
    image: votelyCover,
    imageAlt: "Votely Online Awards & Voting Platform organizer dashboard, public voting interface, and SMS OTP verification modal",
    github: "https://github.com/Teshome-Worku/Votely-Online-Awards-Voting-Platform",
    live: "https://votely-online-awards-voting-platfor.vercel.app/",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
