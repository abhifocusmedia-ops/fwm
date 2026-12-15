import type { ServiceContent } from "./types";

// WEBSITE DEVELOPMENT — edit this file for service-specific content.
export const content: ServiceContent = {
  // Service title, listing description / first part of hero paragraph, and listing items
  title: "Website Development",
  description: "Create a digital presence that is intuitive, engaging and built around your business goals. We combine user-focused UI/UX design with responsive development to create websites that communicate your value, build trust and turn visitors into meaningful enquiries.",
  items: ["UI/UX design", "Responsive development", "Website maintenance"],

  // Main page content
  detail: {
    // Service group / related services
    group: "Web & Technology",
    // Deliverables heading AND impact image caption
    headline: "A Digital Home Built Around Your Audience.",
    // Legacy overview — not currently rendered
    overviewStatement:
      "Your website is often the first real conversation a customer has with your brand. It needs to feel unmistakable, load fast, and guide action effortlessly.",
    // Hero paragraph continuation
    overviewBody:
      "",
    // Deliverable cards
    deliverables: [
      {
        title: "UI/UX Design",
        description: "Design intuitive interfaces and seamless user journeys that make every interaction clear and effortless.",
      },
      {
        title: "Responsive Development",
        description: "Build flexible, responsive websites that deliver a consistent experience across desktops, tablets and mobile devices.",
      },
      {
        title: "Website Maintenance",
        description: "Keep your website secure, updated and performing reliably through ongoing support and maintenance.",
      },
      {
        title: "Information Architecture",
        description:
          "Organise pages, content and navigation so visitors can find the right information without confusion.",
      },
      {
        title: "Performance & SEO Basics",
        description:
          "Build with clean code, optimised assets and essential SEO foundations for faster loading and better search visibility.",
      },
      {
        title: "CMS & Launch Handoff",
        description:
          "Simplify content management, complete cross-device testing and ensure a smooth, reliable website launch.",
      },
    ],
    // Legacy process — shared Our Approach is currently used
    processIntro:
      "From wireframes to production launch, design and development work side by side under one roof.",
    processSteps: [
      {
        number: "01",
        title: "Architecture",
        description:
          "Define sitemap, user journeys, and conversion goals around your audience.",
        phase: "PHASE 01",
      },
      {
        number: "02",
        title: "Interface Design",
        description:
          "Craft responsive page layouts, typography, and interactive states.",
        phase: "PHASE 02",
      },
      {
        number: "03",
        title: "Engineering",
        description:
          "Build fast, accessible frontend and backend components with clean code.",
        phase: "PHASE 03",
      },
      {
        number: "04",
        title: "Launch & Care",
        description:
          "Cross-device testing, deployment, and ongoing updates as your brand grows.",
        phase: "PHASE 04",
      },
    ],
    // Legacy featured projects — not currently rendered
    featuredSlugs: ["gosalites", "luxurio"],
    // Legacy summary — retained for compatibility
    details: [
      "Plan intuitive user journeys and interface designs.",
      "Build layouts that adapt across screen sizes.",
      "Support ongoing updates and website upkeep.",
    ],
    category: "Digital",
    // Main hero image; impact image fallback
    image: "/images/works/gosalites/laptop.webp",
  },

  // Hero, service fit, technology, FAQs and secondary artwork
  extra: {
    // Hero headline
    hero: "Designed for People. Built for Performance.",
    // Start here if…
    fit: [
      "Your existing website feels outdated or no longer reflects your business.",
      "Your website delivers a poor or inconsistent mobile experience.",
      "Visitors struggle to navigate your website or find key information.",
      "You need a website that generates more enquiries and conversions.",
    ],
    // Probably not yet if…
    alternatives: [
      "You need a complete online store with product and payment functionality.",
      "You need a custom application or a business-specific digital platform.",
    ],
    // Matching alternative links, in the same order
    links: ["ecommerce", "technology"],
    // Impact tags (Strategy uses impactTags below)
    impact: [
      "Clearer navigation",
      "Responsive experience",
      "Simpler enquiry journeys",
    ],
    // Frequently asked questions
    faq: [
      {
        question: "Can you redesign an existing website?",
        answer:
          "Yes, we can review the current site and agree a redesign scope.",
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
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "WordPress",
      "Node.js",
      "Figma",
      "Wix Studio",
      "GitHub",
    ],
    // Second hero image and impact image
    secondaryImage: "/images/works/luxurio/laptop.jpg",
  },

  // Illustrative impact metrics — verify before claiming actual results
  metrics: [
    { value: "+45%", label: "Engagement" },
    { value: "2.5x", label: "Enquiries" },
    { value: "−35%", label: "Bounce rate" },
  ],
};
