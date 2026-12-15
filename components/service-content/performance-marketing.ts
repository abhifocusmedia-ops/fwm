import type { ServiceContent } from "./types";

// PERFORMANCE MARKETING — edit this file for service-specific content.
export const content: ServiceContent = {
  // Service title, listing description / first part of hero paragraph, and listing items
  title: "Performance Marketing",
  description: "Plan campaigns around measurable business objectives.",
  items: ["Paid search", "Paid social", "Campaign optimization"],

  // Main page content
  detail: {
    // Service group / related services
    group: "Digital Marketing",
    // Deliverables heading AND impact image caption
    headline: "Plan campaigns with measurable objectives.",
    // Legacy overview — not currently rendered
    overviewStatement:
      "Paid media works hardest when sharp targeting, persuasive creative, and clean landing experiences pull in the same direction.",
    // Hero paragraph continuation
    overviewBody:
      "We structure search and paid social campaigns around clear enquiry and conversion targets—testing creative, tightening audiences, and optimizing spend with discipline.",
    // Deliverable cards
    deliverables: [
      {
        title: "Paid search",
        description: "Structure search campaigns around relevant intent.",
      },
      {
        title: "Paid social",
        description: "Develop paid social campaigns for defined audiences.",
      },
      {
        title: "Campaign optimization",
        description: "Use campaign performance to guide adjustments.",
      },
      {
        title: "Ad creative testing",
        description:
          "Multiple headline and visual variations built to spot winning hooks.",
      },
      {
        title: "Conversion tracking",
        description:
          "Clean pixel, tag, and lead-attribution setup so every rupee is accountable.",
      },
      {
        title: "Lead quality review",
        description:
          "Ongoing bid, keyword, and audience tuning focused on real enquiries.",
      },
    ],
    // Legacy process — shared Our Approach is currently used
    processIntro:
      "We pair disciplined account structure with strong creative so paid spend translates into measurable pipeline.",
    processSteps: [
      {
        number: "01",
        title: "Goal & Setup",
        description:
          "Define target CPA/ROAS benchmarks and verify conversion tracking.",
        phase: "PHASE 01",
      },
      {
        number: "02",
        title: "Campaign Build",
        description:
          "Structure search intent groups, audience segments, and ad creatives.",
        phase: "PHASE 02",
      },
      {
        number: "03",
        title: "Test & Monitor",
        description:
          "Launch controlled tests across hooks, formats, and landing pages.",
        phase: "PHASE 03",
      },
      {
        number: "04",
        title: "Scale Winners",
        description:
          "Cut waste, reallocate budget to top performers, and report clearly.",
        phase: "PHASE 04",
      },
    ],
    // Legacy featured projects — not currently rendered
    featuredSlugs: ["sri-bhramara", "gosalites"],
    // Legacy summary — retained for compatibility
    details: [
      "Structure search campaigns around relevant intent.",
      "Develop paid social campaigns for defined audiences.",
      "Use campaign performance to guide adjustments.",
    ],
    category: "Digital",
    // Main hero image; impact image fallback
    image: "/images/works/antera/Antera Coming soon Flyers-07.jpg",
  },

  // Hero, service fit, technology, FAQs and secondary artwork
  extra: {
    // Hero headline
    hero: "Make every campaign accountable.",
    // Start here if…
    fit: [
      "Defined acquisition goals",
      "A need for paid campaigns",
      "Unclear campaign measurement",
    ],
    // Probably not yet if…
    alternatives: [
      "Your positioning is not clear",
      "You mainly need organic content",
    ],
    // Matching alternative links, in the same order
    links: ["strategy", "social-media"],
    // Impact tags (Strategy uses impactTags below)
    impact: [
      "Clearer campaign objectives",
      "Measurable actions",
      "Better-informed optimisation",
    ],
    // Frequently asked questions
    faq: [
      {
        question: "Do you guarantee leads?",
        answer:
          "No. Results depend on budget, offer, audience and campaign conditions.",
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
      "Google Ads",
      "Meta Ads",
      "LinkedIn Ads",
      "Google Analytics",
      "Google Tag Manager",
      "Looker Studio",
    ],
  },

  // Illustrative impact metrics — verify before claiming actual results
  metrics: [
    { value: "3.8x", label: "ROAS" },
    { value: "−32%", label: "Cost per lead" },
    { value: "+56%", label: "Conversions" },
  ],
};
