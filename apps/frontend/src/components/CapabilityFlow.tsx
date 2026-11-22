"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface CapabilityItem {
  id: string;
  step: string;
  domain: string;
  title: string;
  headline: string;
  detail: string;
  highlights: string[];
  schematicType: "viewport" | "fullstack" | "automation";
  projectFilter: string;
}

const capabilities: CapabilityItem[] = [
  {
    id: "websites",
    step: "01",
    domain: "Frontend Architecture",
    title: "Business websites",
    headline: "Digital experiences that turn visitors into customers.",
    detail: "Clear, responsive websites crafted with deliberate hierarchy, high-speed performance, and brand credibility.",
    highlights: ["Conversion-focused UI", "Fast & SEO-ready structure", "Fluid responsive motion"],
    schematicType: "viewport",
    projectFilter: "Web & Business",
  },
  {
    id: "applications",
    step: "02",
    domain: "Full-Stack Platforms",
    title: "Full-stack applications",
    headline: "Practical products built around real business workflows.",
    detail: "Scalable web applications with secure user authentication, intuitive workflows, and dependable database backends.",
    highlights: ["Next.js & React architectures", "Secure REST APIs & Auth", "Structured database schemas"],
    schematicType: "fullstack",
    projectFilter: "Full-Stack Products",
  },
  {
    id: "solutions",
    step: "03",
    domain: "Integrations & Automation",
    title: "Custom digital solutions",
    headline: "Connected systems, integrations, and useful automation.",
    detail: "Tailored digital tooling, automated notification bots, and reliable third-party integrations that save hours of manual effort.",
    highlights: ["Automated Telegram bots", "Third-party API pipelines", "Real-time webhook triggers"],
    schematicType: "automation",
    projectFilter: "Automated Systems",
  },
];

// Interactive Architectural Schematics for each capability
const SchematicViewport = ({ isHovered }: { isHovered: boolean }) => (
  <div className="cap-schematic cap-schematic--viewport" aria-hidden="true">
    <svg viewBox="0 0 280 130" fill="none" className="cap-schematic__svg">
      <defs>
        <linearGradient id="viewportGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#BB4D00" stopOpacity={isHovered ? "0.4" : "0.15"} />
          <stop offset="100%" stopColor="#FF7A00" stopOpacity={isHovered ? "0.1" : "0.02"} />
        </linearGradient>
        <linearGradient id="scanBeam" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF7A00" stopOpacity="0" />
          <stop offset="50%" stopColor="#FF7A00" stopOpacity={isHovered ? "0.8" : "0.3"} />
          <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Browser Viewport Window Frame */}
      <rect x="12" y="10" width="256" height="110" rx="8" fill="url(#viewportGrad)" stroke={isHovered ? "rgba(255, 122, 0, 0.45)" : "rgba(255, 255, 255, 0.08)"} strokeWidth="1.2" />
      
      {/* Top Window Bar */}
      <line x1="12" y1="28" x2="268" y2="28" stroke={isHovered ? "rgba(255, 122, 0, 0.25)" : "rgba(255, 255, 255, 0.06)"} strokeWidth="1" />
      <circle cx="24" cy="19" r="3" fill={isHovered ? "#FF7A00" : "rgba(255, 255, 255, 0.2)"} />
      <circle cx="34" cy="19" r="3" fill="rgba(255, 255, 255, 0.15)" />
      <circle cx="44" cy="19" r="3" fill="rgba(255, 255, 255, 0.15)" />
      <rect x="62" y="15" width="130" height="8" rx="4" fill="rgba(255, 255, 255, 0.05)" />

      {/* Wireframe Hero Grid */}
      <rect x="24" y="38" width="140" height="26" rx="4" fill={isHovered ? "rgba(255, 122, 0, 0.2)" : "rgba(255, 255, 255, 0.06)"} stroke={isHovered ? "rgba(255, 122, 0, 0.4)" : "none"} />
      <rect x="174" y="38" width="82" height="68" rx="6" fill={isHovered ? "rgba(187, 77, 0, 0.22)" : "rgba(255, 255, 255, 0.04)"} stroke={isHovered ? "rgba(255, 122, 0, 0.5)" : "rgba(255, 255, 255, 0.06)"} />
      
      {/* Grid columns */}
      <rect x="24" y="72" width="66" height="34" rx="4" fill="rgba(255, 255, 255, 0.04)" />
      <rect x="98" y="72" width="66" height="34" rx="4" fill="rgba(255, 255, 255, 0.04)" />

      {/* Animated Scan Beam */}
      <motion.line
        x1="14"
        y1="55"
        x2="266"
        y2="55"
        stroke="url(#scanBeam)"
        strokeWidth="2"
        animate={{ y: [0, 48, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  </div>
);

const SchematicFullstack = ({ isHovered }: { isHovered: boolean }) => (
  <div className="cap-schematic cap-schematic--fullstack" aria-hidden="true">
    <svg viewBox="0 0 280 130" fill="none" className="cap-schematic__svg">
      <defs>
        <linearGradient id="tierGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#BB4D00" stopOpacity={isHovered ? "0.35" : "0.12"} />
          <stop offset="100%" stopColor="#FF7A00" stopOpacity={isHovered ? "0.08" : "0.02"} />
        </linearGradient>
      </defs>

      {/* Layer 1: Client UI */}
      <rect x="20" y="12" width="240" height="26" rx="6" fill="url(#tierGrad)" stroke={isHovered ? "rgba(255, 122, 0, 0.45)" : "rgba(255, 255, 255, 0.08)"} strokeWidth="1.2" />
      <text x="32" y="29" fill={isHovered ? "#FF9A3D" : "rgba(255, 255, 255, 0.6)"} fontSize="9" fontFamily="monospace" fontWeight="600">CLIENT // Next.js & React 19</text>
      <circle cx="244" cy="25" r="4" fill={isHovered ? "#FF7A00" : "rgba(255, 255, 255, 0.2)"} />

      {/* Vertical Bus Connectors */}
      <line x1="80" y1="38" x2="80" y2="52" stroke={isHovered ? "rgba(255, 122, 0, 0.6)" : "rgba(255, 255, 255, 0.15)"} strokeDasharray="3 3" />
      <line x1="200" y1="38" x2="200" y2="52" stroke={isHovered ? "rgba(255, 122, 0, 0.6)" : "rgba(255, 255, 255, 0.15)"} strokeDasharray="3 3" />

      {/* Layer 2: API & Logic Middleware */}
      <rect x="20" y="52" width="240" height="26" rx="6" fill="url(#tierGrad)" stroke={isHovered ? "rgba(255, 122, 0, 0.45)" : "rgba(255, 255, 255, 0.08)"} strokeWidth="1.2" />
      <text x="32" y="69" fill={isHovered ? "#FF9A3D" : "rgba(255, 255, 255, 0.6)"} fontSize="9" fontFamily="monospace" fontWeight="600">API // REST · Auth · State Engine</text>
      <circle cx="244" cy="65" r="4" fill={isHovered ? "#FF7A00" : "rgba(255, 255, 255, 0.2)"} />

      {/* Vertical Bus Connectors */}
      <line x1="140" y1="78" x2="140" y2="92" stroke={isHovered ? "rgba(255, 122, 0, 0.6)" : "rgba(255, 255, 255, 0.15)"} strokeDasharray="3 3" />

      {/* Layer 3: Database & Storage */}
      <rect x="20" y="92" width="240" height="26" rx="6" fill="url(#tierGrad)" stroke={isHovered ? "rgba(255, 122, 0, 0.45)" : "rgba(255, 255, 255, 0.08)"} strokeWidth="1.2" />
      <text x="32" y="109" fill={isHovered ? "#FF9A3D" : "rgba(255, 255, 255, 0.6)"} fontSize="9" fontFamily="monospace" fontWeight="600">DATA // MongoDB · Schemas · Cache</text>
      <circle cx="244" cy="105" r="4" fill={isHovered ? "#FF7A00" : "rgba(255, 255, 255, 0.2)"} />

      {/* Pulse Packet */}
      <motion.circle
        cx="140"
        r="3.5"
        fill="#FF7A00"
        animate={{ cy: [38, 92, 38] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  </div>
);

const SchematicAutomation = ({ isHovered }: { isHovered: boolean }) => (
  <div className="cap-schematic cap-schematic--automation" aria-hidden="true">
    <svg viewBox="0 0 280 130" fill="none" className="cap-schematic__svg">
      <defs>
        <linearGradient id="nodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#BB4D00" stopOpacity={isHovered ? "0.4" : "0.15"} />
          <stop offset="100%" stopColor="#FF7A00" stopOpacity={isHovered ? "0.1" : "0.02"} />
        </linearGradient>
      </defs>

      {/* Node 1: Event Trigger */}
      <rect x="16" y="42" width="68" height="46" rx="8" fill="url(#nodeGrad)" stroke={isHovered ? "rgba(255, 122, 0, 0.5)" : "rgba(255, 255, 255, 0.08)"} strokeWidth="1.2" />
      <text x="24" y="62" fill="rgba(255, 255, 255, 0.85)" fontSize="8.5" fontFamily="monospace" fontWeight="700">EVENT</text>
      <text x="24" y="76" fill={isHovered ? "#FF9A3D" : "rgba(255, 255, 255, 0.4)"} fontSize="7.5" fontFamily="monospace">Trigger</text>

      {/* Connector Line 1 */}
      <path d="M84 65 L106 65" stroke={isHovered ? "#FF7A00" : "rgba(255, 255, 255, 0.15)"} strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Node 2: Pipeline Engine */}
      <rect x="106" y="32" width="76" height="66" rx="8" fill="url(#nodeGrad)" stroke={isHovered ? "rgba(255, 122, 0, 0.6)" : "rgba(255, 255, 255, 0.1)"} strokeWidth="1.4" />
      <text x="116" y="56" fill="rgba(255, 255, 255, 0.9)" fontSize="9" fontFamily="monospace" fontWeight="700">PIPELINE</text>
      <text x="116" y="70" fill={isHovered ? "#FF7A00" : "rgba(255, 255, 255, 0.4)"} fontSize="8" fontFamily="monospace">Rule Match</text>
      <text x="116" y="84" fill={isHovered ? "#FF9A3D" : "rgba(255, 255, 255, 0.4)"} fontSize="8" fontFamily="monospace">Transform</text>

      {/* Connector Line 2 */}
      <path d="M182 65 L204 65" stroke={isHovered ? "#FF7A00" : "rgba(255, 255, 255, 0.15)"} strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Node 3: Dispatch & Alert */}
      <rect x="204" y="42" width="64" height="46" rx="8" fill="url(#nodeGrad)" stroke={isHovered ? "rgba(255, 122, 0, 0.5)" : "rgba(255, 255, 255, 0.08)"} strokeWidth="1.2" />
      <text x="212" y="62" fill="rgba(255, 255, 255, 0.85)" fontSize="8.5" fontFamily="monospace" fontWeight="700">ALERT</text>
      <text x="212" y="76" fill={isHovered ? "#FF9A3D" : "rgba(255, 255, 255, 0.4)"} fontSize="7.5" fontFamily="monospace">Telegram</text>

      {/* Flow Indicator Dot */}
      <motion.circle
        cy="65"
        r="3"
        fill="#FF7A00"
        animate={{ cx: [84, 204] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  </div>
);

export default function CapabilityFlow() {
  const [activeId, setActiveId] = useState<string>("websites");

  return (
    <div className="cap-flow-container">
      {/* Editorial Sub-bar & Metadata */}
      <div className="cap-flow__meta">
        <div className="cap-flow__status">
          <span className="cap-flow__dot" aria-hidden="true" />
          <span className="cap-flow__status-label">PRACTICE DOMAINS</span>
        </div>
        <div className="cap-flow__index-tag" aria-hidden="true">
          <span>03 SPECIALIZED TRACKS</span>
        </div>
      </div>

      {/* Continuous Architectural Spine Rail (Desktop) */}
      <div className="cap-rail-track" aria-hidden="true">
        <div className="cap-rail-line" />
        <div className="cap-rail-milestones">
          {capabilities.map((item) => {
            const isActive = activeId === item.id;
            return (
              <div
                key={item.id}
                className={`cap-rail-node ${isActive ? "cap-rail-node--active" : ""}`}
                onClick={() => setActiveId(item.id)}
              >
                <div className="cap-rail-node__halo" />
                <div className="cap-rail-node__circle">
                  <span>{item.step}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* The 3 Core Capability Columns */}
      <div className="cap-columns-grid">
        {capabilities.map((item) => {
          const isActive = activeId === item.id;

          return (
            <article
              key={item.id}
              className={`cap-column ${isActive ? "cap-column--active" : ""}`}
              onMouseEnter={() => setActiveId(item.id)}
              onClick={() => setActiveId(item.id)}
            >
              {/* Subtle Ambient Radial Glow */}
              <div className="cap-column__glow" aria-hidden="true" />

              {/* Mobile Stepper Header with Vertical Spine Connection */}
              <div className="cap-column__mobile-spine" aria-hidden="true">
                <span className="cap-column__mobile-dot">{item.step}</span>
                <span className="cap-column__mobile-line" />
              </div>

              {/* Column Content Structure */}
              <div className="cap-column__inner">
                {/* Visual Architectural Schematic */}
                {item.schematicType === "viewport" && <SchematicViewport isHovered={isActive} />}
                {item.schematicType === "fullstack" && <SchematicFullstack isHovered={isActive} />}
                {item.schematicType === "automation" && <SchematicAutomation isHovered={isActive} />}

                {/* Domain Category Pill */}
                <div className="cap-column__domain-row">
                  <span className="cap-column__code-badge">{item.step}</span>
                  <span className="cap-column__domain">{item.domain}</span>
                </div>

                {/* Title */}
                <h3 className="cap-column__title">{item.title}</h3>

                {/* Punchy 1-2 Line Copy */}
                <p className="cap-column__headline">{item.headline}</p>
                <p className="cap-column__detail">{item.detail}</p>

                {/* High-Impact Deliverables */}
                <ul className="cap-column__deliverables" aria-label={`${item.title} key highlights`}>
                  {item.highlights.map((feat) => (
                    <li key={feat} className="cap-column__deliverable-item">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Subtle Interactive Link to Explore Work */}
                <div className="cap-column__footer">
                  <Link href="/projects" className="cap-column__link">
                    <span>Explore projects</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
