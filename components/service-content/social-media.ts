import type { ServiceContent } from "./types";

// SOCIAL MEDIA — edit this file for service-specific content.
export const content: ServiceContent = {
  // Service title, listing description / first part of hero paragraph, and listing items
  title: "Social Media",
  description: "Create a consistent and relevant presence across social channels.",
  items: ["Content calendars", "Creative production", "Community management"],

  // Main page content
  detail: {
    // Service group / related services
    group: "Digital Marketing",
    // Deliverables heading AND impact image caption
    headline: "Build a consistent presence across social channels.",
    // Legacy overview — not currently rendered
    overviewStatement:
      "Consistent social presence is built through recognizable visual craft and steady storytelling—not last-minute posts chasing trends.",
    // Hero paragraph continuation
    overviewBody:
      "We plan monthly content calendars, design platform-native creatives, and shape campaigns that keep your brand relevant, trustworthy, and top of mind.",
    // Deliverable cards
    deliverables: [
      {
        title: "Content calendars",
        description: "Organize themes and publishing schedules.",
      },
      {
        title: "Creative production",
        description: "Develop creative assets suited to each platform.",
      },
      {
        title: "Community management",
        description:
          "Support relevant audience interactions and community activity.",
      },
      {
        title: "Platform-specific formats",
        description:
          "Carousels, reels, stories, and visual posts tailored to how feeds are read.",
      },
      {
        title: "Campaign series",
        description:
          "Thematic launches, festive creatives, and brand announcements in one voice.",
      },
      {
        title: "Engagement insights",
        description:
          "Track reach, saves, and audience response to sharpen future content.",
      },
    ],
    // Legacy process — shared Our Approach is currently used
    processIntro:
      "Structured monthly planning meets disciplined visual design so your social channels never feel improvised.",
    processSteps: [
      {
        number: "01",
        title: "Channel Audit",
        description:
          "Assess current feed presence, audience tone, and content gaps.",
        phase: "PHASE 01",
      },
      {
        number: "02",
        title: "Content Pillars",
        description:
          "Establish recurring themes and a monthly editorial calendar.",
        phase: "PHASE 02",
      },
      {
        number: "03",
        title: "Design & Produce",
        description:
          "Create cohesive static, motion, and short-form social assets.",
        phase: "PHASE 03",
      },
      {
        number: "04",
        title: "Publish & Review",
        description:
          "Schedule consistently, engage your community, and refine monthly.",
        phase: "PHASE 04",
      },
    ],
    // Legacy featured projects — not currently rendered
    featuredSlugs: ["sri-bhramara", "sujana"],
    // Legacy summary — retained for compatibility
    details: [
      "Organize themes and publishing schedules.",
      "Develop creative assets suited to each platform.",
      "Support relevant audience interactions and community activity.",
    ],
    category: "Digital",
    // Main hero image; impact image fallback
    image: "/images/works/sribhramara/social media post.jpg",
  },

  // Hero, service fit, technology, FAQs and secondary artwork
  extra: {
    // Hero headline
    hero: "Create a presence worth following.",
    // Start here if…
    fit: [
      "Inconsistent posting",
      "A need for branded content",
      "Unclear social direction",
    ],
    // Probably not yet if…
    alternatives: [
      "You primarily need paid acquisition",
      "You need a new identity first",
    ],
    // Matching alternative links, in the same order
    links: ["performance-marketing", "branding"],
    // Impact tags (Strategy uses impactTags below)
    impact: [
      "Consistent publishing",
      "Recognisable creative",
      "Clearer content direction",
    ],
    // Frequently asked questions
    faq: [
      {
        question: "Can you plan content calendars?",
        answer:
          "Yes, calendars and creative production can be included in the agreed scope.",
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
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe Premiere Pro",
      "Adobe After Effects",
      "Canva",
      "Meta Business Suite",
      "Adobe Express",
    ],
    // Second hero image and impact image
    secondaryImage: "/images/works/gosalites/Social media post.jpg",
  },

  // Illustrative impact metrics — verify before claiming actual results
  metrics: [
    { value: "3.5x", label: "Reach" },
    { value: "+65%", label: "Engagement" },
    { value: "+48%", label: "Audience growth" },
  ],
};
