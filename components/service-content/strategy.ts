import type { ServiceContent } from "./types";

// BRAND STRATEGY — edit this file for service-specific content.
export const content: ServiceContent = {
  // Service title, listing description / first part of hero paragraph, and listing items
  title: "Brand Strategy",
  description:
    "Define the direction before committing to execution. We bring business objectives, audience insights and market understanding together to build a strategic roadmap—giving every brand, creative and marketing decision a clear purpose.",
  items: ["Audience research", "Positioning", "Communication planning"],

  // Main page content
  detail: {
    // Service group / related services
    group: "Strategy & Brand",
    // Deliverables heading AND impact image caption
    headline: "A clear direction for every decision.",
    // Legacy overview — not currently rendered
    overviewStatement:
      "Great brands do not start with visuals. They start with a sharp understanding of who you serve, what sets you apart, and why it matters.",
    // Hero paragraph continuation
    overviewBody: "",
    // Deliverable cards
    deliverables: [
      {
        title: "Audience Research",
        description:
          "Understand your audience, their expectations and the factors that shape their decisions.",
      },
      {
        title: "Positioning",
        description:
          "Define your brand's distinctive value and establish where it belongs in the market.",
      },
      {
        title: "Communication Planning",
        description:
          "Establish a unified messaging direction across platforms, channels and customer touchpoints.",
      },
      {
        title: "Competitive Audit",
        description:
          "Assess your competitive landscape, identify market gaps and uncover opportunities to stand apart.",
      },
      {
        title: "Brand Architecture",
        description:
          "Create a clear structure for your products, services and sub-brands, making your offering easier to understand.",
      },
      {
        title: "Launch Roadmap",
        description:
          "Set clear priorities, channels and milestones to guide your brand's launch and future growth.",
      },
    ],
    // Legacy process — shared Our Approach is currently used
    processIntro:
      "We turn business goals and audience insight into a focused strategic direction before execution begins.",
    processSteps: [
      {
        number: "01",
        title: "Discover",
        description:
          "Stakeholder workshops, category review, and audience analysis to uncover real positioning opportunities.",
        phase: "PHASE 01",
      },
      {
        number: "02",
        title: "Define",
        description:
          "Articulate brand positioning, key value propositions, and the core narrative.",
        phase: "PHASE 02",
      },
      {
        number: "03",
        title: "Structure",
        description:
          "Align messaging pillars, tone of voice, and channel priorities into one unified brief.",
        phase: "PHASE 03",
      },
      {
        number: "04",
        title: "Activate",
        description:
          "Hand off a clear strategy playbook that guides design, web, media, and campaigns.",
        phase: "PHASE 04",
      },
    ],
    // Legacy featured projects — not currently rendered
    featuredSlugs: ["antera", "vikaas"],
    // Legacy summary — retained for compatibility
    details: [
      "Understand your audience and the context in which your brand operates.",
      "Define what makes your business distinct and relevant.",
      "Set a consistent direction for messaging across channels.",
    ],
    category: "Branding",
    // Main hero image; impact image fallback
    image: "/images/works/vikaas/Vikaas Hospital_Sationery_02 Final-06.jpg",
  },

  // Hero, service fit, technology, FAQs and secondary artwork
  extra: {
    // Hero headline
    hero: "Clarity before creativity.",
    // Start here if…
    fit: [
      "You're launching a new business or repositioning an existing brand.",
      "Your brand lacks a consistent message across channels.",
      "Your business blends into a crowded competitive landscape.",
      "You need clarity on where to focus your next stage of growth.",
    ],

    // Probably not yet if…
    alternatives: [
      "You need a logo or a visual identity refresh.",
      "Your brand strategy is established and you need campaign execution.",
      "You need a website designed and developed.",
    ],

    // Matching alternative links, in the same order
    links: ["branding", "digital-marketing", "web-development"],
    // Impact tags (Strategy uses impactTags below)
    impact: ["Clear positioning", "Consistent messaging", "Focused priorities"],
    // Frequently asked questions
    faq: [
      {
        question: "What is brand strategy?",
        answer:
          "It defines your audience, positioning and communication direction before execution.",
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
    tools: ["Figma", "Miro", "Google Trends", "Google Analytics"],
    // Second hero image and impact image
    secondaryImage: "/images/works/antera/Visiting card 2.jpg",
  },

  // Illustrative impact metrics — verify before claiming actual results
  metrics: [
    { value: "+62%", label: "Brand recall" },
    { value: "3.4x", label: "Qualified leads" },
    { value: "+41%", label: "Positive sentiment" },
  ],
  // Actual impact tags displayed on Strategy
  impactTags: [
    "Awareness",
    "Message recall",
    "Sentiment",
    "Lead quality",
    "Consistency",
  ],
};
