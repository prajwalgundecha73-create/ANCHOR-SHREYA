export interface ServiceItem {
  id: string;
  title: string;
  bookingValue: "Wedding" | "Corporate Function" | "Baby Shower" | "Birthday" | "Anniversary" | "Other";
  subtitle: string;
  description: string;
  highlights: string[];
  icon: "HeartHandshake" | "BriefcaseBusiness" | "Baby" | "Cake" | "Gem" | "Sparkles";
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  location: string;
  /*
   * HOW TO REPLACE IMAGES:
   * Drop Shreya's real high-resolution event photos into `/public/images/`
   * using these exact filenames (or update the `image` path below).
   */
  image: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square";
}

export interface TestimonialItem {
  id: string;
  // Placeholder testimonial — replace with verified client feedback when ready
  quote: string;
  author: string;
  eventTitle: string;
  location: string;
  rating: number;
}

export const SITE_CONFIG = {
  name: "Shreya Khabiya",
  brandHandle: "Anchor Shreyaa",
  wordmark: "SHREYA KHABIYA",
  role: "Certified Professional Anchor",
  location: "Pune (Pimpri-Chinchwad), Maharashtra",
  shortLocation: "Pune (Pimpri-Chinchwad)",
  academicCredential: "M.Com Background",
  taglinePrimary: "For engaging and memorable hosting...",
  taglineSecondary: "Let’s make it unforgettable!",
  hashtag: "#MemorableMagicalMomentswithAnchorshreyaa",
  phoneDisplay: "+91 9960437673",
  phoneRaw: "9960437673",
  phoneHref: "tel:+919960437673",
  whatsappNumber: "919960437673",
  whatsappHref: "https://wa.me/919960437673",
  email: "anchorshreyaa@gmail.com",
  emailHref: "mailto:anchorshreyaa@gmail.com",
  instagramHandle: "@anchorshreyaa",
  instagramFollowers: "5.5K+ Followers",
  instagramHref: "https://instagram.com/anchorshreyaa",
  facebookHandle: "AnchorShreyaa",
  facebookHref: "https://facebook.com/AnchorShreyaa",
  /*
   * HERO PORTRAIT IMAGE:
   * Replace `/public/images/hero-portrait.svg` with Shreya's real portrait photo
   * (e.g. `/public/images/shreya-portrait.jpg`) and update `heroPortrait` below.
   */
  heroPortrait: "/images/hero-portrait.svg",
  heroPortraitAlt:
    "Shreya Khabiya (Anchor Shreyaa) — Certified Professional Event Anchor in Pune",
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "weddings",
    title: "Weddings",
    bookingValue: "Wedding",
    subtitle: "Sangeet • Haldi • Mehendi • Receptions",
    description:
      "Graceful, high-energy wedding storytelling that unites both families, keeps every ceremony effortless, and turns Sangeet and Reception evenings into lifelong memories.",
    highlights: ["Bespoke Couple Scripting", "Family Games & Icebreakers", "Seamless Band & DJ Cues"],
    icon: "HeartHandshake",
  },
  {
    id: "corporate",
    title: "Corporate Functions",
    bookingValue: "Corporate Function",
    subtitle: "Conferences • Award Nights • Launches • Galas",
    description:
      "Commanding stage poise grounded in an M.Com executive background—delivering articulate moderation, crisp transitions, and refined brand representation.",
    highlights: ["Leadership Summits", "Annual Award Ceremonies", "Product Launches & Galas"],
    icon: "BriefcaseBusiness",
  },
  {
    id: "baby-showers",
    title: "Baby Showers",
    bookingValue: "Baby Shower",
    subtitle: "Warm, Interactive Family Hosting",
    description:
      "Affectionate, thoughtfully paced hosting that celebrates parents-to-be with tasteful interactive games, blessings, and joyful multi-generational participation.",
    highlights: ["Curated Family Activities", "Heartfelt Storytelling", "Graceful Pacing"],
    icon: "Baby",
  },
  {
    id: "birthdays",
    title: "Birthdays",
    bookingValue: "Birthday",
    subtitle: "Milestone Celebrations & Crowd Engagement",
    description:
      "From first birthdays to golden 50th and 60th soirées, every celebration is orchestrated with lively energy, personalized tributes, and effortless guest engagement.",
    highlights: ["Milestone Tributes", "Interactive Audience Fun", "All-Age Crowd Rapport"],
    icon: "Cake",
  },
  {
    id: "anniversaries",
    title: "Anniversaries",
    bookingValue: "Anniversary",
    subtitle: "Intimate & Grand Celebrations",
    description:
      "Sophisticated, nostalgic hosting that honours enduring love stories—blending warm family speeches, curated couple moments, and celebratory entertainment.",
    highlights: ["Couple Journey Narrative", "Silver & Golden Jubilees", "Toast & Cake Orchestration"],
    icon: "Gem",
  },
  {
    id: "custom-events",
    title: "Bespoke Celebrations & More",
    bookingValue: "Other",
    subtitle: "Tailored Hosting for Private & Special Events",
    description:
      "Whether it is an engagement, cultural festival, social club gala, or luxury private dinner, each run-of-show is custom-crafted to your occasion and audience.",
    highlights: ["Custom Run-of-Show", "Bilingual Elegance", "End-to-End Stage Flow"],
    icon: "Sparkles",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "moment-sangeet",
    title: "Royal Sangeet Soirée",
    category: "Wedding Celebration",
    location: "Pune",
    image: "/images/gallery-wedding.svg",
    alt: "Placeholder for Shreya Khabiya hosting a grand Sangeet celebration in Pune",
    aspect: "portrait",
  },
  {
    id: "moment-corporate",
    title: "Annual Excellence Awards",
    category: "Corporate Gala",
    location: "Pimpri-Chinchwad",
    image: "/images/gallery-corporate.svg",
    alt: "Placeholder for Anchor Shreyaa moderating a corporate awards night",
    aspect: "landscape",
  },
  {
    id: "moment-baby-shower",
    title: "A Warm Afternoon Blessing",
    category: "Baby Shower",
    location: "Baner, Pune",
    image: "/images/gallery-baby-shower.svg",
    alt: "Placeholder for Anchor Shreyaa hosting an intimate family baby shower",
    aspect: "square",
  },
  {
    id: "moment-birthday",
    title: "Golden 50th Milestone",
    category: "Birthday Soirée",
    location: "Koregaon Park, Pune",
    image: "/images/gallery-birthday.svg",
    alt: "Placeholder for Anchor Shreyaa leading milestone birthday entertainment",
    aspect: "portrait",
  },
  {
    id: "moment-anniversary",
    title: "25th Silver Jubilee Toast",
    category: "Anniversary Gala",
    location: "Wakad, Pune",
    image: "/images/gallery-anniversary.svg",
    alt: "Placeholder for Anchor Shreyaa hosting a silver jubilee anniversary celebration",
    aspect: "landscape",
  },
  {
    id: "moment-bespoke",
    title: "Curated Brand Showcase",
    category: "Bespoke Event",
    location: "Maharashtra",
    image: "/images/gallery-bespoke.svg",
    alt: "Placeholder for Anchor Shreyaa hosting a luxury private showcase",
    aspect: "square",
  },
];

/*
 * PLACEHOLDER TESTIMONIALS:
 * Realistic sample testimonials labeled clearly for easy editing with verified client quotes.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "Shreya brought extraordinary warmth and composure to our daughter’s Sangeet. Every cousin, elder, and friend felt included—she held the entire evening together without a single dull pause.",
    author: "Meera & Rajesh Kulkarni",
    eventTitle: "Wedding Sangeet & Reception",
    location: "Pune",
    rating: 5,
  },
  {
    id: "t-2",
    quote:
      "For our annual leadership summit and awards night, we needed an anchor with executive polish and crisp stage timing. Anchor Shreyaa managed transitions, dignitaries, and audience engagement seamlessly.",
    author: "Anirudh Deshmukh",
    eventTitle: "Corporate Annual Gala (350+ Guests)",
    location: "Pimpri-Chinchwad",
    rating: 5,
  },
  {
    id: "t-3",
    quote:
      "Our baby shower felt both deeply personal and wonderfully lively. Shreya’s games were classy, thoughtful, and kept three generations laughing together from start to finish.",
    author: "Pooja & Siddharth Joshi",
    eventTitle: "Family Baby Shower",
    location: "Aundh, Pune",
    rating: 5,
  },
  {
    id: "t-4",
    quote:
      "From scripting surprise tributes for my parents’ 25th anniversary to coordinating the cake and music cues, Shreya made the entire celebration feel effortless and unforgettable.",
    author: "Neha Agarwal",
    eventTitle: "25th Anniversary Celebration",
    location: "Kalyani Nagar, Pune",
    rating: 5,
  },
];
