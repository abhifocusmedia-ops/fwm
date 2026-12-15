import type { ServiceContent } from "./types";

// OFFLINE MEDIA — edit this file for service-specific content.
export const content: ServiceContent = {
  // Service title, listing description / first part of hero paragraph, and listing items
  title: "Offline Media",
  description:
    "Extend your brand's presence into the physical world. Drawing on our experience in advertising and print, we create hoardings, newspaper advertisements, brochures, packaging and environmental branding with the same strategic thinking and creative precision as our digital work.",
  items: ["Outdoor advertising", "Brochures & flyers", "Print & packaging"],

  // Main page content
  detail: {
    // Service group / related services
    group: "Offline Media",
    // Deliverables heading AND impact image caption
    headline: "Make your brand visible beyond the screen.",
    // Legacy overview — not currently rendered
    overviewStatement:
      "Some of the strongest brand impressions happen in the physical world—on busy streets, at exhibitions, and in the print pieces people hold in their hands.",
    // Hero paragraph continuation
    overviewBody:
      "",
    // Deliverable cards
    deliverables: [
      {
        title: "Outdoor Advertising",
        description: "Create impactful outdoor communication designed to capture attention and make your message stand out in real-world spaces.",
      },
      {
        title: "Brochures & Flyers",
        description: "Design informative, engaging print materials that communicate your message with clarity and purpose.",
      },
      {
        title: "Print & Packaging",
        description:
          "Develop distinctive print and packaging designs that bring your brand identity consistently into the physical world.",
      },
      {
        title: "Newspaper & Magazine Ads",
        description:
          "Create compelling print advertisements with strong visual hierarchy, clear messaging and effective layouts.",
      },
      {
        title: "Event & Stall Branding",
        description:
          "Bring events and exhibitions to life through branded stalls, standees, signage and coordinated promotional materials.",
      },
      {
        title: "Print-ready Production",
        description:
          "Prepare accurate, production-ready artwork with the right colour profiles, bleed settings and specifications for seamless printing.",
      },
    ],
    // Legacy process — shared Our Approach is currently used
    processIntro:
      "We bridge creative direction with real-world print specs so physical media looks sharp at any scale.",
    processSteps: [
      {
        number: "01",
        title: "Brief & Specs",
        description:
          "Confirm viewing distance, print dimensions, formats, and placement context.",
        phase: "PHASE 01",
      },
      {
        number: "02",
        title: "Creative Layout",
        description:
          "Craft bold visual hierarchy and concise copy tailored to physical spaces.",
        phase: "PHASE 02",
      },
      {
        number: "03",
        title: "Artwork & Proofing",
        description:
          "Prepare high-resolution print files with proper margins, bleeds, and colours.",
        phase: "PHASE 03",
      },
      {
        number: "04",
        title: "Production Support",
        description:
          "Coordinate final press checks and rollout consistency across locations.",
        phase: "PHASE 04",
      },
    ],
    // Legacy featured projects — not currently rendered
    featuredSlugs: ["kits", "vikaas"],
    // Legacy summary — retained for compatibility
    details: [
      "Design outdoor communication for real-world viewing.",
      "Create brochures and flyers with clear messaging.",
      "Develop print and packaging artwork aligned with the identity.",
    ],
    category: "Offline",
    // Main hero image; impact image fallback
    image: "/images/works/kits/Hoarding-01.jpg",
  },

  // Hero, service fit, technology, FAQs and secondary artwork
  extra: {
    // Hero headline
    hero: "Take your brand beyond the screen.",
    // Start here if…
    fit: [
      "You’re planning an outdoor advertising campaign.",
      "You need brochures, flyers or other print collateral.",
      "You're promoting an event, exhibition or physical space.",
      "You want a consistent brand presence across physical touchpoints.",
    ],
    // Probably not yet if…
    alternatives: [
      "You need a campaign focused entirely on digital channels.",
      "You need to establish your brand's visual identity first.",
    ],
    // Matching alternative links, in the same order
    links: ["digital-marketing", "branding"],
    // Impact tags (Strategy uses impactTags below)
    impact: [
      "Consistent physical branding",
      "Clearer printed communication",
      "Production-ready artwork",
    ],
    // Frequently asked questions
    faq: [
      {
        question: "Can you prepare print-ready files?",
        answer:
          "Yes, artwork can be prepared to agreed production specifications.",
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
      "CorelDRAW",
      "Adobe Acrobat",
    ],
    // Second hero image and impact image
    secondaryImage: "/images/works/kits/KITS 2019_Campaign_Hoarding_01.jpg",
  },

  // Illustrative impact metrics — verify before claiming actual results
  metrics: [
    { value: "+52%", label: "Brand visibility" },
    { value: "+45%", label: "Brand recall" },
    { value: "+38%", label: "Audience response" },
  ],
};
