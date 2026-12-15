import type { ServiceContent } from "./types";

// DIGITAL MARKETING — edit this file for service-specific content.
export const content: ServiceContent = {
  // Service title, listing description / first part of hero paragraph, and listing items
  title: "Digital Marketing",
  description: "Reach the right audience with the right message across the right channels. We bring search, social media, content and paid advertising together under one integrated strategy—turning audience engagement into meaningful business outcomes.",
  items: ["Campaign planning", "Channel strategy", "Reporting"],

  // Main page content
  detail: {
    // Service group / related services
    group: "Digital Marketing",
    // Deliverables heading AND impact image caption
    headline: "Every Channel. One Connected Strategy.",
    // Legacy overview — not currently rendered
    overviewStatement:
      "Attention alone does not grow a business. Effective digital marketing connects a clear brand story with the channels where your buyers already decide.",
    // Hero paragraph continuation
    overviewBody:
      "",
    // Deliverable cards
    deliverables: [
      {
        title: "Campaign Planning",
        description: "Develop focused campaigns with clear objectives, defined audiences and a strategic direction.",
      },
      {
        title: "Channel Strategy",
        description: "Identify the right marketing channels based on your audience, business goals and campaign priorities.",
      },
      {
        title: "Reporting",
        description: "Track campaign performance, evaluate key metrics and turn insights into informed marketing decisions.",
      },
      {
        title: "Funnel Messaging",
        description:
          "Shape messaging and creative for every stage of the customer journey, from awareness to consideration and enquiry.",
      },
      {
        title: "Landing Page Alignment",
        description:
          "Connect campaigns to relevant, conversion-focused landing pages that deliver a consistent user experience.",
      },
      {
        title: "Monthly Optimisation",
        description:
          "Review results regularly and refine campaign budgets, targeting and creative to improve performance over time.",
      },
    ],
    // Legacy process — shared Our Approach is currently used
    processIntro:
      "Every campaign connects creative messaging, channel selection, and transparent reporting in one loop.",
    processSteps: [
      {
        number: "01",
        title: "Discover",
        description:
          "Review audience intent, historical channels, and conversion benchmarks.",
        phase: "PHASE 01",
      },
      {
        number: "02",
        title: "Plan",
        description:
          "Define campaign goals, channel mix, messaging angles, and targets.",
        phase: "PHASE 02",
      },
      {
        number: "03",
        title: "Launch",
        description:
          "Produce campaign assets, configure tracking, and roll out across channels.",
        phase: "PHASE 03",
      },
      {
        number: "04",
        title: "Refine",
        description:
          "Track real enquiries and iterate on creative and targeting every cycle.",
        phase: "PHASE 04",
      },
    ],
    // Legacy featured projects — not currently rendered
    featuredSlugs: ["sri-bhramara", "luxurio"],
    // Legacy summary — retained for compatibility
    details: [
      "Plan campaigns around clear objectives.",
      "Choose channels suited to your audience.",
      "Review performance to inform the next steps.",
    ],
    category: "Digital",
    // Main hero image; impact image fallback
    image: "/images/works/luxurio/Instagram Mockups 1 copy.jpg",
  },

  // Hero, service fit, technology, FAQs and secondary artwork
  extra: {
    // Hero headline
    hero: "Strategy That Connects. Marketing That Performs.",
    // Start here if…
    fit: [
      "You're unsure which marketing channels deserve your attention.",
      "Your campaigns lack consistency and a clear direction.",
      "Your marketing efforts operate independently without a unified strategy.",
      "You want to improve campaign performance and generate better results.",
    ],
    // Probably not yet if…
    alternatives: [
      "You need to establish your brand's visual identity first.",
      "Your primary requirement is improving organic search visibility.",
    ],
    // Matching alternative links, in the same order
    links: ["branding", "seo"],
    // Impact tags (Strategy uses impactTags below)
    impact: [
      "Focused campaigns",
      "Consistent communication",
      "Clearer reporting",
    ],
    // Frequently asked questions
    faq: [
      {
        question: "Which channels should we use?",
        answer:
          "Channel selection depends on your audience, objectives and budget.",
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
      "Google Analytics",
      "Google Tag Manager",
      "Google Search Console",
      "Google Trends",
    ],
    // Second hero image and impact image
    secondaryImage: "/images/works/sribhramara/social media post2.jpg",
  },

  // Illustrative impact metrics — verify before claiming actual results
  metrics: [
    { value: "3.2x", label: "Reach" },
    { value: "+55%", label: "Engagement" },
    { value: "+42%", label: "Lead generation" },
  ],
};
