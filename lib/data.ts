import { serviceContent } from "@/components/service-content";
export const origin = "https://focuswebmedia.in";
export const services = Object.entries(serviceContent).map(
  ([slug, item]) => ({
    slug,
    title: item.title,
    description: item.description,
    items: item.items,
  }),
);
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
