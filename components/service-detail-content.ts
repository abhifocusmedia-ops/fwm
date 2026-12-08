export type DeliverableItem = {
  title: string;
  description: string;
};

export type ProcessStepItem = {
  number: string;
  title: string;
  description: string;
  phase: string;
};

export type ServiceDetailData = {
  group: string;
  headline: string;
  overviewStatement: string;
  overviewBody: string;
  deliverables: DeliverableItem[];
  processIntro: string;
  processSteps: ProcessStepItem[];
  featuredSlugs: [string, string];
  details: string[];
  category: string;
  image: string;
};

export const serviceDetailContent: Record<string, ServiceDetailData> = {
  strategy: {
    group: "Strategy & Brand",
    headline: "A clear direction for every decision.",
    overviewStatement:
      "Great brands do not start with visuals. They start with a sharp understanding of who you serve, what sets you apart, and why it matters.",
    overviewBody:
      "Before a single layout or campaign is produced, we align leadership, audience insight, and market context into one practical roadmap your entire creative and marketing effort can follow.",
    deliverables: [
      {
        title: "Audience research",
        description:
          "Understand your audience and the context in which your brand operates.",
      },
      {
        title: "Positioning",
        description:
          "Define what makes your business distinct and relevant.",
      },
      {
        title: "Communication planning",
        description:
          "Set a consistent direction for messaging across channels.",
      },
      {
        title: "Competitive audit",
        description:
          "Map category conventions and spot clear opportunities to stand out.",
      },
      {
        title: "Brand architecture",
        description:
          "Structure products, sub-brands, and offerings so customers navigate easily.",
      },
      {
        title: "Launch roadmap",
        description:
          "Prioritize channels, milestones, and creative rollouts around business goals.",
      },
    ],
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
    featuredSlugs: ["antera", "vikaas"],
    details: [
      "Understand your audience and the context in which your brand operates.",
      "Define what makes your business distinct and relevant.",
      "Set a consistent direction for messaging across channels.",
    ],
    category: "Branding",
    image: "/images/works/vikaas/Vikaas Hospital_Sationery_02 Final-06.jpg",
  },
  branding: {
    group: "Strategy & Brand",
    headline: "Make your brand recognizable and consistent.",
    overviewStatement:
      "A brand is more than a logo. It is the visual language people recognize across every screen, space, and printed piece they touch.",
    overviewBody:
      "We build cohesive identity systems—marks, typography, color palettes, layouts, and practical guidelines—so your team can communicate with clarity and confidence from day one.",
    deliverables: [
      {
        title: "Visual identity",
        description:
          "Develop a visual identity aligned with your positioning.",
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
    featuredSlugs: ["gosalites", "vikaas"],
    details: [
      "Develop a visual identity aligned with your positioning.",
      "Document practical rules for consistent brand application.",
      "Create a cohesive system for everyday creative communication.",
    ],
    category: "Branding",
    image: "/images/works/antera/Visiting card 2.jpg",
  },
  "web-development": {
    group: "Web & Technology",
    headline: "A digital home built around your audience.",
    overviewStatement:
      "Your website is often the first real conversation a customer has with your brand. It needs to feel unmistakable, load fast, and guide action effortlessly.",
    overviewBody:
      "We pair user-centered UI/UX design with clean, responsive engineering so every page communicates clearly, builds trust, and turns attention into qualified enquiries.",
    deliverables: [
      {
        title: "UI/UX design",
        description:
          "Plan intuitive user journeys and interface designs.",
      },
      {
        title: "Responsive development",
        description:
          "Build layouts that adapt across screen sizes.",
      },
      {
        title: "Website maintenance",
        description:
          "Support ongoing updates and website upkeep.",
      },
      {
        title: "Information architecture",
        description:
          "Organize pages and navigation so visitors find answers without friction.",
      },
      {
        title: "Performance & SEO basics",
        description:
          "Semantic markup, fast asset loading, and clean metadata baked into the build.",
      },
      {
        title: "CMS & launch handoff",
        description:
          "Easy content workflows, QA across devices, and smooth deployment.",
      },
    ],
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
    featuredSlugs: ["gosalites", "luxurio"],
    details: [
      "Plan intuitive user journeys and interface designs.",
      "Build layouts that adapt across screen sizes.",
      "Support ongoing updates and website upkeep.",
    ],
    category: "Digital",
    image: "/images/works/gosalites/laptop.webp",
  },
  ecommerce: {
    group: "Web & Technology",
    headline: "Make discovery and checkout simpler.",
    overviewStatement:
      "Online shopping succeeds when browsing feels effortless and every step from product discovery to payment inspires confidence.",
    overviewBody:
      "We design and structure storefronts around real buyer behaviour—clear category navigation, persuasive product presentation, and streamlined checkout flows built to lift conversion.",
    deliverables: [
      {
        title: "Store design",
        description:
          "Design a storefront around the shopping journey.",
      },
      {
        title: "Product catalogues",
        description:
          "Organize product information for easy browsing.",
      },
      {
        title: "Conversion optimization",
        description:
          "Identify opportunities to reduce friction in conversion.",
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
    featuredSlugs: ["luxurio", "antera"],
    details: [
      "Design a storefront around the shopping journey.",
      "Organize product information for easy browsing.",
      "Identify opportunities to reduce friction in conversion.",
    ],
    category: "Digital",
    image: "/images/works/luxurio/laptop.jpg",
  },
  technology: {
    group: "Web & Technology",
    headline: "Practical tools for everyday workflows.",
    overviewStatement:
      "Off-the-shelf software rarely fits how a business actually operates. Custom web applications turn complex workflows into clear, dependable tools.",
    overviewBody:
      "We plan, design, and build browser-based platforms, internal portals, and API integrations shaped around the exact tasks your team and customers perform every day.",
    deliverables: [
      {
        title: "Web platforms",
        description:
          "Plan web platforms around business requirements.",
      },
      {
        title: "Integrations",
        description:
          "Connect relevant systems and workflows.",
      },
      {
        title: "Application design",
        description:
          "Design clear interfaces for everyday tasks.",
      },
      {
        title: "Role-based portals",
        description:
          "Dedicated views and permissions for teams, partners, or students.",
      },
      {
        title: "Data & dashboards",
        description:
          "Structured tables, filters, and reporting that surface what matters.",
      },
      {
        title: "Scalable architecture",
        description:
          "Maintainable codebases engineered for reliability and future iterations.",
      },
    ],
    processIntro:
      "We map operational bottlenecks first, then build practical interfaces and integrations around real workflows.",
    processSteps: [
      {
        number: "01",
        title: "Workflow Mapping",
        description:
          "Document user roles, data flows, and system dependencies.",
        phase: "PHASE 01",
      },
      {
        number: "02",
        title: "Product Design",
        description:
          "Prototype clean dashboards, forms, and core user interactions.",
        phase: "PHASE 02",
      },
      {
        number: "03",
        title: "Development",
        description:
          "Build frontend interfaces, backend APIs, and third-party integrations.",
        phase: "PHASE 03",
      },
      {
        number: "04",
        title: "Rollout",
        description:
          "Test real scenarios, onboard users, and support iterative enhancements.",
        phase: "PHASE 04",
      },
    ],
    featuredSlugs: ["gosalites", "kits"],
    details: [
      "Plan web platforms around business requirements.",
      "Connect relevant systems and workflows.",
      "Design clear interfaces for everyday tasks.",
    ],
    category: "Digital",
    image: "/images/works/gosalites/App Design.jpg",
  },
  "digital-marketing": {
    group: "Digital Marketing",
    headline: "Connect your message with the right people.",
    overviewStatement:
      "Attention alone does not grow a business. Effective digital marketing connects a clear brand story with the channels where your buyers already decide.",
    overviewBody:
      "We align search, social, content, and paid media under one connected plan—measuring outcomes that matter rather than chasing disconnected vanity metrics.",
    deliverables: [
      {
        title: "Campaign planning",
        description:
          "Plan campaigns around clear objectives.",
      },
      {
        title: "Channel strategy",
        description:
          "Choose channels suited to your audience.",
      },
      {
        title: "Reporting",
        description:
          "Review performance to inform the next steps.",
      },
      {
        title: "Funnel messaging",
        description:
          "Tailor creative and copy for awareness, consideration, and enquiry stages.",
      },
      {
        title: "Landing page alignment",
        description:
          "Ensure every ad or link lands on a clear, conversion-ready page.",
      },
      {
        title: "Monthly optimisation",
        description:
          "Regular reviews to shift budget and creative toward top-performing angles.",
      },
    ],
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
    featuredSlugs: ["sri-bhramara", "luxurio"],
    details: [
      "Plan campaigns around clear objectives.",
      "Choose channels suited to your audience.",
      "Review performance to inform the next steps.",
    ],
    category: "Digital",
    image: "/images/works/luxurio/Instagram Mockups 1 copy.jpg",
  },
  seo: {
    group: "Digital Marketing",
    headline: "Make your business easier to find.",
    overviewStatement:
      "Search visibility is earned through clarity—clean technical foundations paired with helpful content that answers what your audience is actually looking for.",
    overviewBody:
      "We combine technical site audits, search-intent content planning, and on-page refinements so search engines understand your expertise and qualified buyers find you organically.",
    deliverables: [
      {
        title: "Technical SEO",
        description:
          "Identify technical barriers to search visibility.",
      },
      {
        title: "Content planning",
        description:
          "Plan useful content around relevant audience needs.",
      },
      {
        title: "On-page optimization",
        description:
          "Refine page structure, metadata and on-page content.",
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
    featuredSlugs: ["gosalites", "luxurio"],
    details: [
      "Identify technical barriers to search visibility.",
      "Plan useful content around relevant audience needs.",
      "Refine page structure, metadata and on-page content.",
    ],
    category: "Digital",
    image: "/images/works/gosalites/laptop.webp",
  },
  "social-media": {
    group: "Digital Marketing",
    headline: "Build a consistent presence across social channels.",
    overviewStatement:
      "Consistent social presence is built through recognizable visual craft and steady storytelling—not last-minute posts chasing trends.",
    overviewBody:
      "We plan monthly content calendars, design platform-native creatives, and shape campaigns that keep your brand relevant, trustworthy, and top of mind.",
    deliverables: [
      {
        title: "Content calendars",
        description:
          "Organize themes and publishing schedules.",
      },
      {
        title: "Creative production",
        description:
          "Develop creative assets suited to each platform.",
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
    featuredSlugs: ["sri-bhramara", "sujana"],
    details: [
      "Organize themes and publishing schedules.",
      "Develop creative assets suited to each platform.",
      "Support relevant audience interactions and community activity.",
    ],
    category: "Digital",
    image: "/images/works/sribhramara/social media post.jpg",
  },
  "performance-marketing": {
    group: "Digital Marketing",
    headline: "Plan campaigns with measurable objectives.",
    overviewStatement:
      "Paid media works hardest when sharp targeting, persuasive creative, and clean landing experiences pull in the same direction.",
    overviewBody:
      "We structure search and paid social campaigns around clear enquiry and conversion targets—testing creative, tightening audiences, and optimizing spend with discipline.",
    deliverables: [
      {
        title: "Paid search",
        description:
          "Structure search campaigns around relevant intent.",
      },
      {
        title: "Paid social",
        description:
          "Develop paid social campaigns for defined audiences.",
      },
      {
        title: "Campaign optimization",
        description:
          "Use campaign performance to guide adjustments.",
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
    featuredSlugs: ["sri-bhramara", "gosalites"],
    details: [
      "Structure search campaigns around relevant intent.",
      "Develop paid social campaigns for defined audiences.",
      "Use campaign performance to guide adjustments.",
    ],
    category: "Digital",
    image: "/images/works/antera/Antera Coming soon Flyers-07.jpg",
  },
  "media-production": {
    group: "Media & Production",
    headline: "Bring your brand stories to life.",
    overviewStatement:
      "Moving images earn attention in seconds—when every frame is planned around the brand story and the exact screen where it will be seen.",
    overviewBody:
      "From brand films and commercial photography to agile reels and creator-led shoots, we handle concept, direction, production, and post-production as one connected team.",
    deliverables: [
      {
        title: "Film & video",
        description:
          "Develop and produce video stories around the brief.",
      },
      {
        title: "Reels",
        description:
          "Create short-form content suited to digital channels.",
      },
      {
        title: "Creator content",
        description:
          "Plan creator-led content aligned with the brand direction.",
      },
      {
        title: "Brand photography",
        description:
          "Location, product, and lifestyle shoots tailored to your visual identity.",
      },
      {
        title: "Scripting & storyboards",
        description:
          "Clear creative treatments and shot lists before cameras roll.",
      },
      {
        title: "Editing & motion",
        description:
          "Pacing, colour grading, sound, and multi-aspect exports for every platform.",
      },
    ],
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
    featuredSlugs: ["antera", "kits"],
    details: [
      "Develop and produce video stories around the brief.",
      "Create short-form content suited to digital channels.",
      "Plan creator-led content aligned with the brand direction.",
    ],
    category: "Branding",
    image: "/images/works/vikaas/Mockup-33x25-Cm-Ad-10.jpg",
  },
  "offline-media": {
    group: "Offline Media",
    headline: "Make your brand visible beyond the screen.",
    overviewStatement:
      "Some of the strongest brand impressions happen in the physical world—on busy streets, at exhibitions, and in the print pieces people hold in their hands.",
    overviewBody:
      "Backed by our heritage in advertising and print, we design hoardings, newspaper ads, brochures, packaging, and environmental branding with the exact same rigor as our digital work.",
    deliverables: [
      {
        title: "Outdoor advertising",
        description:
          "Design outdoor communication for real-world viewing.",
      },
      {
        title: "Brochures & flyers",
        description:
          "Create brochures and flyers with clear messaging.",
      },
      {
        title: "Print & packaging",
        description:
          "Develop print and packaging artwork aligned with the identity.",
      },
      {
        title: "Newspaper & magazine ads",
        description:
          "High-impact print layouts built for instant hierarchy and readability.",
      },
      {
        title: "Event & stall branding",
        description:
          "Exhibition booths, standees, signage, and on-ground promotional kits.",
      },
      {
        title: "Print-ready production",
        description:
          "Accurate colour profiles, bleeds, and vendor-ready artwork specifications.",
      },
    ],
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
    featuredSlugs: ["kits", "vikaas"],
    details: [
      "Design outdoor communication for real-world viewing.",
      "Create brochures and flyers with clear messaging.",
      "Develop print and packaging artwork aligned with the identity.",
    ],
    category: "Offline",
    image: "/images/works/kits/Hoarding-01.jpg",
  },
};
