import type { ServiceContent } from "./types";

// WEB APPLICATIONS — edit this file for service-specific content.
export const content: ServiceContent = {
  // Service title, listing description / first part of hero paragraph, and listing items
  title: "Web Applications",
  description: "Build practical digital tools around business workflows.",
  items: ["Web platforms", "Integrations", "Application design"],

  // Main page content
  detail: {
    // Service group / related services
    group: "Web & Technology",
    // Deliverables heading AND impact image caption
    headline: "Practical tools for everyday workflows.",
    // Legacy overview — not currently rendered
    overviewStatement:
      "Off-the-shelf software rarely fits how a business actually operates. Custom web applications turn complex workflows into clear, dependable tools.",
    // Hero paragraph continuation
    overviewBody:
      "We plan, design, and build browser-based platforms, internal portals, and API integrations shaped around the exact tasks your team and customers perform every day.",
    // Deliverable cards
    deliverables: [
      {
        title: "Web platforms",
        description: "Plan web platforms around business requirements.",
      },
      {
        title: "Integrations",
        description: "Connect relevant systems and workflows.",
      },
      {
        title: "Application design",
        description: "Design clear interfaces for everyday tasks.",
      },
      {
        title: "Role-based portals",
        description:
          "Dedicated views and permissions for teams, partners, or students.",
      },
      {
        title: "Data & dashboards",
        description:
          "Structured tables, filters, and reporting that surface what matters.",
      },
      {
        title: "Scalable architecture",
        description:
          "Maintainable codebases engineered for reliability and future iterations.",
      },
    ],
    // Legacy process — shared Our Approach is currently used
    processIntro:
      "We map operational bottlenecks first, then build practical interfaces and integrations around real workflows.",
    processSteps: [
      {
        number: "01",
        title: "Workflow Mapping",
        description:
          "Document user roles, data flows, and system dependencies.",
        phase: "PHASE 01",
      },
      {
        number: "02",
        title: "Product Design",
        description:
          "Prototype clean dashboards, forms, and core user interactions.",
        phase: "PHASE 02",
      },
      {
        number: "03",
        title: "Development",
        description:
          "Build frontend interfaces, backend APIs, and third-party integrations.",
        phase: "PHASE 03",
      },
      {
        number: "04",
        title: "Rollout",
        description:
          "Test real scenarios, onboard users, and support iterative enhancements.",
        phase: "PHASE 04",
      },
    ],
    // Legacy featured projects — not currently rendered
    featuredSlugs: ["gosalites", "kits"],
    // Legacy summary — retained for compatibility
    details: [
      "Plan web platforms around business requirements.",
      "Connect relevant systems and workflows.",
      "Design clear interfaces for everyday tasks.",
    ],
    category: "Digital",
    // Main hero image; impact image fallback
    image: "/images/works/gosalites/App Design.jpg",
  },

  // Hero, service fit, technology, FAQs and secondary artwork
  extra: {
    // Hero headline
    hero: "Build tools around real workflows.",
    // Start here if…
    fit: [
      "Manual repetitive workflows",
      "Disconnected systems",
      "A need for custom interfaces",
    ],
    // Probably not yet if…
    alternatives: [
      "You only need a marketing website",
      "You need a storefront",
    ],
    // Matching alternative links, in the same order
    links: ["web-development", "ecommerce"],
    // Impact tags (Strategy uses impactTags below)
    impact: [
      "Streamlined workflows",
      "Connected information",
      "More usable interfaces",
    ],
    // Frequently asked questions
    faq: [
      {
        question: "Can you integrate existing systems?",
        answer:
          "We assess available APIs and integration requirements before defining scope.",
      },
      {
        question: "How do we get started?",
        answer:
          "Share your business goals, current requirements and relevant existing materials so we can define the scope.",
      },
      {
        question: "How long will the project take?",
        answer:
          "The timeline is agreed after reviewing the scope, dependencies and feedback requirements.",
      },
      {
        question: "How is pricing decided?",
        answer:
          "Pricing depends on the agreed deliverables and project requirements.",
      },
    ],
    // Technology we use
    tools: [
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "MySQL",
      "Docker",
      "GitHub",
      "Coolify",
      "Vercel",
    ],
  },

  // Illustrative impact metrics — verify before claiming actual results
  metrics: [
    { value: "+60%", label: "Efficiency" },
    { value: "−40%", label: "Manual effort" },
    { value: "+45%", label: "Productivity" },
  ],
};
