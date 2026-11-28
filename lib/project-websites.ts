const websites: Record<string, string> = {
  "gosalites": "https://gosalites.com/",
  "vikaas": "https://vikaashospitals.com/",
  "luxurio": "https://lotusinfradevelopers.com/project",
  "antera": "https://anterabng.com/",
  "naredco": "https://apnaredco.com/",
  "sri-bhramara": "https://sribhramara.com/",
  "khit": "https://khitguntur.ac.in/",
  "kits": "https://kitsguntur.ac.in/",
  "sujana": "https://sujanafoundation.org/"
};
export function projectWebsite(slug: string) { return Object.prototype.hasOwnProperty.call(websites, slug) ? websites[slug] : undefined; }
