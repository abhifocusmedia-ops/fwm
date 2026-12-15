import type { ServiceContent } from "./types";

// MEDIA & PRODUCTION — edit this file for service-specific content.
export const content: ServiceContent = {
  // Service title, listing description / first part of hero paragraph, and listing items
  title: "Media & Production",
  description: "Bring your brand story to life through compelling visual content. From brand films and commercial photography to engaging reels and creator-led productions, we bring concept, direction, production and post-production together under one creative team.",
  items: ["Film & video", "Reels", "Creator content"],

  // Main page content
  detail: {
    // Service group / related services
    group: "Media & Production",
    // Deliverables heading AND impact image caption
    headline: "Bring your brand stories to life.",
    // Legacy overview — not currently rendered
    overviewStatement:
      "Moving images earn attention in seconds—when every frame is planned around the brand story and the exact screen where it will be seen.",
    // Hero paragraph continuation
    overviewBody:
      "",
    // Deliverable cards
    deliverables: [
      {
        title: "Film & Video",
        description: "Conceptualise and produce engaging films and videos shaped around your brand and campaign objectives.",
      },
      {
        title: "Reels",
        description: "Create engaging short-form videos designed for social platforms and digital audiences.",
      },
      {
        title: "Creator Content",
        description:
          "Develop creator-led content that brings your brand closer to its audience through authentic storytelling.",
      },
      {
        title: "Brand Photography",
        description:
          "Capture your brand through considered product, lifestyle and location photography that reflects its visual identity.",
      },
      {
        title: "Scripting & Storyboards",
        description:
          "Translate ideas into structured scripts, creative treatments and detailed shot plans before production begins.",
      },
      {
        title: "Editing & Motion",
        description:
          "Bring every frame together through precise editing, colour grading, sound design and motion graphics, with formats tailored to each platform.",
      },
    ],
    // Legacy process — shared Our Approach is currently used
    processIntro:
      "Production starts with strategy so every shoot yields versatile assets built for web, social, and campaigns.",
    processSteps: [
      {
        number: "01",
        title: "Concept",
        description:
          "Develop the narrative angle, script, and visual treatment from the brief.",
        phase: "PHASE 01",
      },
      {
        number: "02",
        title: "Pre-Production",
        description:
          "Plan shot lists, locations, talent, and production schedules.",
        phase: "PHASE 02",
      },
      {
        number: "03",
        title: "Shoot",
        description:
          "Direct photography and film on set with tight brand consistency.",
        phase: "PHASE 03",
      },
      {
        number: "04",
        title: "Post & Deliver",
        description:
          "Edit, grade, and deliver master cuts plus platform-ready formats.",
        phase: "PHASE 04",
      },
    ],
    // Legacy featured projects — not currently rendered
    featuredSlugs: ["antera", "kits"],
    // Legacy summary — retained for compatibility
    details: [
      "Develop and produce video stories around the brief.",
      "Create short-form content suited to digital channels.",
      "Plan creator-led content aligned with the brand direction.",
    ],
    category: "Branding",
    // Main hero image; impact image fallback
    image: "/images/works/vikaas/Mockup-33x25-Cm-Ad-10.jpg",
  },

  // Hero, service fit, technology, FAQs and secondary artwork
  extra: {
    // Hero headline
    hero: "Tell stories people stop for.",
    // Start here if…
    fit: [
      "You want to tell your brand story through films and videos.",
      "You need reels and video content for digital campaigns.",
      "Your brand needs a stronger and more consistent visual presence.",
      "You have a campaign idea that needs creative direction and production.",
    ],
    // Probably not yet if…
    alternatives: [
      "You need static print materials or physical brand communication.",
      "You need to establish your brand's positioning and direction first.",
    ],
    // Matching alternative links, in the same order
    links: ["offline-media", "strategy"],
    // Impact tags (Strategy uses impactTags below)
    impact: [
      "Purposeful storytelling",
      "Consistent visual quality",
      "Channel-ready content",
    ],
    // Frequently asked questions
    faq: [
      {
        question: "Can you produce short-form videos?",
        answer:
          "Yes, formats and production requirements are agreed during planning.",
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
      "Adobe Premiere Pro",
      "Adobe After Effects",
      "Adobe Audition",
      "Adobe Photoshop",
      "Adobe Lightroom",
      "DaVinci Resolve",
      "Blender",
    ],
  },

  // Illustrative impact metrics — verify before claiming actual results
  metrics: [
    { value: "2.8x", label: "Video views" },
    { value: "+58%", label: "Engagement" },
    { value: "+42%", label: "Content retention" },
  ],
};
