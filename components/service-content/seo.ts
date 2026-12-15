import type { ServiceContent } from "./types";

// SEO & CONTENT — edit this file for service-specific content.
export const content: ServiceContent = {
  // Service title, listing description / first part of hero paragraph, and listing items
  title: "SEO & Content",
  description: "Make your business easier to discover and understand.",
  items: ["Technical SEO", "Content planning", "On-page optimization"],

  // Main page content
  detail: {
    // Service group / related services
    group: "Digital Marketing",
    // Deliverables heading AND impact image caption
    headline: "Make your business easier to find.",
    // Legacy overview — not currently rendered
    overviewStatement:
      "Search visibility is earned through clarity—clean technical foundations paired with helpful content that answers what your audience is actually looking for.",
    // Hero paragraph continuation
    overviewBody:
      "We combine technical site audits, search-intent content planning, and on-page refinements so search engines understand your expertise and qualified buyers find you organically.",
    // Deliverable cards
    deliverables: [
      {
        title: "Technical SEO",
        description: "Identify technical barriers to search visibility.",
      },
      {
        title: "Content planning",
        description: "Plan useful content around relevant audience needs.",
      },
      {
        title: "On-page optimization",
        description: "Refine page structure, metadata and on-page content.",
      },
      {
        title: "Keyword & intent mapping",
        description:
          "Align service pages and articles with high-intent search queries.",
      },
      {
        title: "Internal linking & schema",
        description:
          "Strengthen crawlability and structured data across key pages.",
      },
      {
        title: "Search performance tracking",
        description:
          "Monitor impressions, rankings, and organic landing page conversions.",
      },
    ],
    // Legacy process — shared Our Approach is currently used
    processIntro:
      "We fix technical friction first, then build steady organic authority around real customer search intent.",
    processSteps: [
      {
        number: "01",
        title: "Technical Audit",
        description:
          "Inspect crawl health, speed, indexing, and site structure.",
        phase: "PHASE 01",
      },
      {
        number: "02",
        title: "Search Strategy",
        description:
          "Map target topics and commercial keywords to clear landing pages.",
        phase: "PHASE 02",
      },
      {
        number: "03",
        title: "Optimise & Publish",
        description:
          "Refine metadata, headings, internal links, and search-focused content.",
        phase: "PHASE 03",
      },
      {
        number: "04",
        title: "Measure & Grow",
        description:
          "Track organic traffic quality and expand high-performing content clusters.",
        phase: "PHASE 04",
      },
    ],
    // Legacy featured projects — not currently rendered
    featuredSlugs: ["gosalites", "luxurio"],
    // Legacy summary — retained for compatibility
    details: [
      "Identify technical barriers to search visibility.",
      "Plan useful content around relevant audience needs.",
      "Refine page structure, metadata and on-page content.",
    ],
    category: "Digital",
    // Main hero image; impact image fallback
    image: "/images/works/gosalites/laptop.webp",
  },

  // Hero, service fit, technology, FAQs and secondary artwork
  extra: {
    // Hero headline
    hero: "Make your business easier to find.",
    // Start here if…
    fit: [
      "Low organic visibility",
      "Unclear content structure",
      "Technical search issues",
    ],
    // Probably not yet if…
    alternatives: [
      "You need immediate paid traffic",
      "Your website needs a full rebuild",
    ],
    // Matching alternative links, in the same order
    links: ["performance-marketing", "web-development"],
    // Impact tags (Strategy uses impactTags below)
    impact: [
      "Improved search foundations",
      "Clearer content",
      "Better measurement of organic visibility",
    ],
    // Frequently asked questions
    faq: [
      {
        question: "Can you guarantee rankings?",
        answer:
          "No. Rankings depend on competition, search systems and ongoing improvements.",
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
      "Google Search Console",
      "Google Analytics",
      "Semrush",
      "Ahrefs",
      "Screaming Frog",
      "Google Trends",
      "PageSpeed Insights",
    ],
  },

  // Illustrative impact metrics — verify before claiming actual results
  metrics: [
    { value: "+75%", label: "Organic traffic" },
    { value: "+48%", label: "Visibility" },
    { value: "2.4x", label: "Organic leads" },
  ],
};
