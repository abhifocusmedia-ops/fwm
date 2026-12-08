export const origin = "https://focuswebmedia.in";
export const services = [
  [
    "strategy",
    "Brand Strategy",
    "Find the right direction before investing in execution.",
    "Audience research|Positioning|Communication planning",
  ],
  [
    "branding",
    "Branding & Identity",
    "Build a visual language that makes your business recognizable.",
    "Visual identity|Brand guidelines|Creative systems",
  ],
  [
    "web-development",
    "Website Development",
    "Create a digital home that is intuitive, distinctive and purposeful.",
    "UI/UX design|Responsive development|Website maintenance",
  ],
  [
    "ecommerce",
    "E-Commerce",
    "Make online shopping simpler from discovery to checkout.",
    "Store design|Product catalogues|Conversion optimization",
  ],
  [
    "technology",
    "Web Applications",
    "Build practical digital tools around business workflows.",
    "Web platforms|Integrations|Application design",
  ],
  [
    "digital-marketing",
    "Digital Marketing",
    "Connect the right message to the right audience.",
    "Campaign planning|Channel strategy|Reporting",
  ],
  [
    "seo",
    "SEO & Content",
    "Make your business easier to discover and understand.",
    "Technical SEO|Content planning|On-page optimization",
  ],
  [
    "social-media",
    "Social Media",
    "Create a consistent and relevant presence across social channels.",
    "Content calendars|Creative production|Community management",
  ],
  [
    "performance-marketing",
    "Performance Marketing",
    "Plan campaigns around measurable business objectives.",
    "Paid search|Paid social|Campaign optimization",
  ],
  [
    "media-production",
    "Media & Production",
    "Tell stories through compelling moving images.",
    "Film & video|Reels|Creator content",
  ],
  [
    "offline-media",
    "Offline Media",
    "Take your brand beyond the screen.",
    "Outdoor advertising|Brochures & flyers|Print & packaging",
  ],
].map(([slug, title, description, items]) => ({
  slug,
  title,
  description,
  items: items.split("|"),
}));
export const projects = [
  ["gosalites", "Gosalites", "Branding", "gosalites/laptop.webp"],
   ["kanaka", "Kanaka Mahalakshmi Silks", "Branding", "kanaka/cover.webp"],
  ["vikaas", "Vikaas", "Branding", "vikaas/CT & MRI Cover.jpg"],
  ["luxurio", "Luxurio", "Digital", "luxurio/LuxurioLogoGif-DOcPZ04w.gif"],
  ["antera", "AnTeRa", "Branding", "antera/Antera Coming soon Flyers-07.jpg"],
  ["naredco", "NAREDCO", "Offline", "naredco/naredco.jpeg"],
  [
    "sri-bhramara",
    "Sri Bhramara",
    "Offline",
    "sribhramara/social media post.jpg",
  ],
  ["khit", "KHIT", "Offline", "khit/KHIT.jpeg"],
  ["kits", "KITS", "Branding", "kits/Hoarding-01.jpg"],
  [
    "sujana",
    "Sujana Foundation",
    "Offline",
    "sujana/Sujana Foundation _Creatives (7).jpg",
  ],
  [
  "kanaka",
  "Kanaka Mahalakshmi Silks",
  "Branding",
  "kanaka/cover.webp",
],
].map(([slug, title, category, image]) => ({
  slug,
  title,
  category,
  image: "/images/works/" + image.split("/").map(encodeURIComponent).join("/"),
}));
export const clients = [
  ...projects.map((p) => p.title),
  "Akshara Vidyalayam",
  "Sai Tirumula",
  "Yaganti",
  "Mourya",
  "Kanakam",
  "Bankers",
];
