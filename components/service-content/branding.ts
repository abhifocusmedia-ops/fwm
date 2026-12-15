import type { ServiceContent } from "./types";

// BRANDING & IDENTITY — edit this file for service-specific content.
export const content: ServiceContent = {
  // Service title, listing description / first part of hero paragraph, and listing items
  title: "Branding & Identity",
  description: "Build a visual language that makes your business recognizable.",
  items: ["Visual identity", "Brand guidelines", "Creative systems"],

  // Main page content
  detail: {
    // Service group / related services
    group: "Strategy & Brand",
    // Deliverables heading AND impact image caption
    headline: "Make your brand recognizable and consistent.",
    // Legacy overview — not currently rendered
    overviewStatement:
      "A brand is more than a logo. It is the visual language people recognize across every screen, space, and printed piece they touch.",
    // Hero paragraph continuation
    overviewBody:
      "We build cohesive identity systems—marks, typography, color palettes, layouts, and practical guidelines—so your team can communicate with clarity and confidence from day one.",
    // Deliverable cards
    deliverables: [
      {
        title: "Visual identity",
        description: "Develop a visual identity aligned with your positioning.",
      },
      {
        title: "Brand guidelines",
        description:
          "Document practical rules for consistent brand application.",
      },
      {
        title: "Creative systems",
        description:
          "Create a cohesive system for everyday creative communication.",
      },
      {
        title: "Logo & mark suite",
        description:
          "Primary, horizontal, and compact icon marks built for digital and print.",
      },
      {
        title: "Colour & typography",
        description:
          "Deliberate palettes and typographic hierarchy tuned for legibility and recall.",
      },
      {
        title: "Collateral templates",
        description:
          "Stationery, social frames, presentations, and print-ready brand assets.",
      },
    ],
    // Legacy process — shared Our Approach is currently used
    processIntro:
      "Every identity system is rooted in positioning first, then crafted to hold together across digital and physical touchpoints.",
    processSteps: [
      {
        number: "01",
        title: "Discover",
        description:
          "Audit existing brand assets, audience expectations, and visual territory.",
        phase: "PHASE 01",
      },
      {
        number: "02",
        title: "Direction",
        description:
          "Explore visual territories, moodboards, and conceptual routes tied to your brief.",
        phase: "PHASE 02",
      },
      {
        number: "03",
        title: "Craft",
        description:
          "Refine the logo system, colour, typography, and real-world brand applications.",
        phase: "PHASE 03",
      },
      {
        number: "04",
        title: "Systemize",
        description:
          "Deliver production-ready artwork files and practical brand guidelines.",
        phase: "PHASE 04",
      },
    ],
    // Legacy featured projects — not currently rendered
    featuredSlugs: ["gosalites", "vikaas"],
    // Legacy summary — retained for compatibility
    details: [
      "Develop a visual identity aligned with your positioning.",
      "Document practical rules for consistent brand application.",
      "Create a cohesive system for everyday creative communication.",
    ],
    category: "Branding",
    // Main hero image; impact image fallback
    image: "/images/works/antera/Visiting card 2.jpg",
  },

  // Hero, service fit, technology, FAQs and secondary artwork
  extra: {
    // Hero headline
    hero: "Build a brand people recognise.",
    // Start here if…
    fit: [
      "Launching a new identity",
      "Refreshing an outdated look",
      "Inconsistent visual assets",
    ],
    // Probably not yet if…
    alternatives: [
      "Your positioning is not yet defined",
      "You only need campaign distribution",
    ],
    // Matching alternative links, in the same order
    links: ["strategy", "digital-marketing"],
    // Impact tags (Strategy uses impactTags below)
    impact: [
      "Recognisable identity",
      "Consistent assets",
      "Practical brand guidelines",
    ],
    // Frequently asked questions
    faq: [
      {
        question: "Will we receive brand guidelines?",
        answer:
          "Guidelines and production-ready assets are part of the agreed identity scope.",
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
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe InDesign",
      "Adobe After Effects",
      "Figma",
      "CorelDRAW",
    ],
    // Second hero image and impact image
    secondaryImage:
      "/images/works/vikaas/Vikaas Hospital_Sationery_02 Final-06.jpg",
  },

  // Illustrative impact metrics — verify before claiming actual results
  metrics: [
    { value: "+65%", label: "Recognition" },
    { value: "+48%", label: "Brand consistency" },
    { value: "+42%", label: "Audience trust" },
  ],
};
