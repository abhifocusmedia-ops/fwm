import type { ServiceContent } from "./types";

// E-COMMERCE — edit this file for service-specific content.
export const content: ServiceContent = {
  // Service title, listing description / first part of hero paragraph, and listing items
  title: "E-Commerce",
  description: "Make online shopping simpler from discovery to checkout.",
  items: ["Store design", "Product catalogues", "Conversion optimization"],

  // Main page content
  detail: {
    // Service group / related services
    group: "Web & Technology",
    // Deliverables heading AND impact image caption
    headline: "Make discovery and checkout simpler.",
    // Legacy overview — not currently rendered
    overviewStatement:
      "Online shopping succeeds when browsing feels effortless and every step from product discovery to payment inspires confidence.",
    // Hero paragraph continuation
    overviewBody:
      "We design and structure storefronts around real buyer behaviour—clear category navigation, persuasive product presentation, and streamlined checkout flows built to lift conversion.",
    // Deliverable cards
    deliverables: [
      {
        title: "Store design",
        description: "Design a storefront around the shopping journey.",
      },
      {
        title: "Product catalogues",
        description: "Organize product information for easy browsing.",
      },
      {
        title: "Conversion optimization",
        description: "Identify opportunities to reduce friction in conversion.",
      },
      {
        title: "Mobile-first shopping UX",
        description:
          "Thumb-friendly filtering, quick previews, and smooth cart drawers on small screens.",
      },
      {
        title: "Payment & shipping setup",
        description:
          "Reliable checkout integrations, tax rules, and order confirmation flows.",
      },
      {
        title: "Analytics & tracking",
        description:
          "Event tracking across product views, add-to-cart, and completed orders.",
      },
    ],
    // Legacy process — shared Our Approach is currently used
    processIntro:
      "Every storefront decision focuses on product clarity, speed, and removing hesitation at checkout.",
    processSteps: [
      {
        number: "01",
        title: "Audit & Flow",
        description:
          "Map product hierarchy, buyer questions, and key drop-off points.",
        phase: "PHASE 01",
      },
      {
        number: "02",
        title: "Storefront UX",
        description:
          "Design high-clarity collection grids, product pages, and cart experiences.",
        phase: "PHASE 02",
      },
      {
        number: "03",
        title: "Build & Integrate",
        description:
          "Configure catalogues, payments, shipping, and mobile responsiveness.",
        phase: "PHASE 03",
      },
      {
        number: "04",
        title: "Optimise",
        description:
          "Launch with funnel tracking and refine based on real shopper behaviour.",
        phase: "PHASE 04",
      },
    ],
    // Legacy featured projects — not currently rendered
    featuredSlugs: ["luxurio", "antera"],
    // Legacy summary — retained for compatibility
    details: [
      "Design a storefront around the shopping journey.",
      "Organize product information for easy browsing.",
      "Identify opportunities to reduce friction in conversion.",
    ],
    category: "Digital",
    // Main hero image; impact image fallback
    image: "/images/works/luxurio/laptop.jpg",
  },

  // Hero, service fit, technology, FAQs and secondary artwork
  extra: {
    // Hero headline
    hero: "Make shopping feel effortless.",
    // Start here if…
    fit: [
      "Launching an online store",
      "Complex product navigation",
      "Checkout friction",
    ],
    // Probably not yet if…
    alternatives: [
      "You need an informational website",
      "You need a custom internal application",
    ],
    // Matching alternative links, in the same order
    links: ["web-development", "technology"],
    // Impact tags (Strategy uses impactTags below)
    impact: [
      "Clearer product discovery",
      "Simpler checkout",
      "Better visibility into shopping behaviour",
    ],
    // Frequently asked questions
    faq: [
      {
        question: "Can you integrate payments?",
        answer:
          "Payment and shipping integrations are planned around the chosen platform and scope.",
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
      "Shopify",
      "WooCommerce",
      "WordPress",
      "React",
      "Next.js",
      "Razorpay",
      "Stripe",
    ],
  },

  // Illustrative impact metrics — verify before claiming actual results
  metrics: [
    { value: "+38%", label: "Conversions" },
    { value: "−28%", label: "Cart abandonment" },
    { value: "2.2x", label: "Product engagement" },
  ],
};
