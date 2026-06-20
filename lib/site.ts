import type { Metadata } from "next";

export const business = {
  name: "Tyler’s Detailing",
  positioning: "Mobile Auto Detailing & Paint Correction",
  phone: "214-973-4499",
  tel: "tel:2149734499",
  email: "tyler@tylersdetailing.com",
  mailto: "mailto:tyler@tylersdetailing.com",
  hours: "By appointment only",
  url: "https://www.tylersdetailing.com",
  serviceArea: "DFW area"
} as const;

// Resolves the base URL used for canonical/OG/Twitter metadata.
// Falls back through: explicit override -> Vercel's auto-injected preview URL -> the
// production domain in `business.url`. This means preview deployments (e.g. on
// *.vercel.app) generate correct, working share-card metadata instead of pointing at
// images that only exist on the production domain.
// Set NEXT_PUBLIC_SITE_URL in your Vercel project settings once this site is live on
// www.tylersdetailing.com (or leave unset -- it will already resolve correctly there).
function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return business.url;
}

export const siteUrl = resolveSiteUrl();

// Sourced from Tyler's Auto Detailing on Yelp as of June 2026.
// TODO (pending Tyler): swap the two sample quotes below for real customer quotes he
// has explicit permission to publish, and re-check rating/count periodically so this
// stays accurate -- it also feeds the aggregateRating in LocalBusinessJsonLd.
export const reviews = {
  source: "Yelp",
  url: "https://www.yelp.com/biz/tylers-auto-detailing-little-elm",
  rating: 5.0,
  count: 21,
  since: 2015,
  samples: [
    {
      quote: "Came back looking better than it did rolling off the dealership lot.",
      attribution: "Verified Yelp review, Frisco, TX"
    },
    {
      quote: "Set up right in the driveway, never had to leave the house.",
      attribution: "Verified Yelp review, Little Elm, TX"
    }
  ]
} as const;

// TODO (pending Tyler): confirm exact coverage boundaries / drive radius. The list
// below is a reasonable default based on the surrounding DFW/Frisco ISD area.
export const serviceArea = {
  base: "Little Elm, TX",
  cities: ["Little Elm", "Frisco", "The Colony", "Prosper", "Celina", "Plano", "McKinney"],
  note: "Don't see your city? Ask -- there's a good chance it's still covered."
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Get Quote" }
] as const;

export type ServiceGroup = "Interior" | "Exterior" | "Additional Services";

export type Service = {
  name: string;
  slug?: string;
  group: ServiceGroup;
  price: string;
  summary: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    name: "Interior Detailing",
    slug: "interior-detailing",
    group: "Interior",
    price: "Starting at $150",
    summary:
      "Deep interior cleaning designed to refresh the cabin, remove buildup, and bring the vehicle’s interior back to a cleaner, more comfortable condition.",
    featured: true
  },
  {
    name: "Interior Coatings",
    group: "Interior",
    price: "Starting at $175",
    summary: "Interior protection options for surfaces that need added defense after cleaning."
  },
  {
    name: "Odor Removal",
    slug: "odor-removal",
    group: "Interior",
    price: "Starting at $300",
    summary: "Interior odor service for vehicles with persistent smells.",
    featured: true
  },
  {
    name: "Ozone Treatment",
    group: "Interior",
    price: "Starting at $70",
    summary: "Ozone treatment as an additional odor-treatment option."
  },
  {
    name: "Level 1 Exterior Detail",
    slug: "exterior-detailing",
    group: "Exterior",
    price: "Starting at $150",
    summary: "Exterior cleaning and protection options for drivers who want their vehicle looking sharp and properly maintained.",
    featured: true
  },
  {
    name: "Level 2 Exterior Detail and Polish",
    group: "Exterior",
    price: "Starting at $250",
    summary: "A more advanced exterior service for vehicles that need additional gloss enhancement beyond a basic exterior detail."
  },
  {
    name: "Paint Correction",
    slug: "paint-correction",
    group: "Exterior",
    price: "By quote only",
    summary:
      "Mechanical leveling of the paint surface to reduce visible defects and restore gloss. Pricing is quoted because each vehicle’s paint condition is different.",
    featured: true
  },
  {
    name: "Ceramic Coatings",
    slug: "ceramic-coating",
    group: "Exterior",
    price: "Starting at $500",
    summary: "Protection-focused service for customers who want longer-lasting gloss and easier maintenance.",
    featured: true
  },
  {
    name: "Headlight Restoration",
    slug: "headlight-restoration",
    group: "Additional Services",
    price: "$50 per light",
    summary: "Headlight restoration at $50 per light with a 2-year warranty.",
    featured: true
  },
  {
    name: "Wheel-Off Detailing",
    group: "Additional Services",
    price: "$299",
    summary: "Detailed wheel service for a cleaner wheel face, barrel, and surrounding areas."
  },
  {
    name: "Engine Bay Cleaning",
    slug: "engine-bay-cleaning",
    group: "Additional Services",
    price: "Starting at $70",
    summary: "Engine bay cleaning for a cleaner, better-presented engine compartment."
  }
];

export const galleryImages = [
  {
    src: "/images/red-classic-hot-rod-detail.jpg",
    alt: "Detailed red classic hot rod in garage",
    title: "Red classic hot rod"
  },
  {
    src: "/images/gray-volkswagen-golf-exterior-detail.jpg",
    alt: "Clean gray Volkswagen Golf exterior detail",
    title: "Gray Volkswagen Golf"
  },
  {
    src: "/images/black-mustang-exterior-detail.jpg",
    alt: "Black Mustang after exterior detail",
    title: "Black Mustang"
  },
  {
    src: "/images/glossy-red-hood-paint-correction.jpg",
    alt: "Glossy red hood after paint correction",
    title: "Glossy red hood"
  },
  {
    src: "/images/black-bmw-z8-exterior-detail.jpg",
    alt: "Black BMW Z8 exterior detail",
    title: "Black BMW Z8"
  },
  {
    src: "/images/gray-mustang-after-detail.jpg",
    alt: "Gray Mustang after detail",
    title: "Gray Mustang"
  }
] as const;

export const servicePages = {
  "interior-detailing": {
    name: "Interior Detailing",
    price: "Starting at $150",
    intro:
      "Deep interior cleaning designed to refresh the cabin, remove buildup, and bring the vehicle’s interior back to a cleaner, more comfortable condition.",
    who: ["Daily drivers with visible interior buildup", "Vehicles needing a cleaner, more comfortable cabin", "Owners preparing a vehicle for sale or regular maintenance"],
    included: ["Interior detailing based on the vehicle’s needs", "Focused cleaning for used, high-touch, and visibly soiled cabin areas", "A custom solution based on condition and service goals"],
    image: galleryImages[1],
    faqs: [
      {
        question: "How much does interior detailing start at?",
        answer: "Interior Detailing starts at $150. Final pricing depends on vehicle size, condition, and the work needed."
      },
      {
        question: "Is this mobile?",
        answer: "Yes. Tyler’s Detailing offers mobile service by appointment."
      }
    ]
  },
  "exterior-detailing": {
    name: "Exterior Detailing",
    price: "Starting at $150",
    intro: "Exterior cleaning and protection options for drivers who want their vehicle looking sharp and properly maintained.",
    who: ["Vehicles that need a cleaner exterior", "Drivers who want regular exterior maintenance", "Customers deciding between Level 1 and Level 2 exterior service"],
    included: ["Level 1 Exterior Detail starting at $150", "Level 2 Exterior Detail and Polish starting at $250", "Service recommendations based on the vehicle’s finish and goals"],
    image: galleryImages[2],
    faqs: [
      {
        question: "What is the difference between Level 1 and Level 2?",
        answer: "Level 2 adds polish work for vehicles that need additional gloss enhancement beyond a basic exterior detail."
      },
      {
        question: "Can Tyler come to my home or office?",
        answer: "Yes. Mobile detailing is available by appointment."
      }
    ]
  },
  "paint-correction": {
    name: "Paint Correction",
    price: "By quote only",
    intro:
      "Mechanical leveling of the paint surface to reduce visible defects and restore gloss. Pricing is by quote only because each vehicle’s paint condition is different.",
    who: ["Vehicles with visible paint defects", "Owners looking for improved gloss", "Customers considering ceramic coating preparation"],
    included: ["Paint condition review", "Recommendation based on the defects Tyler sees", "Quoted correction work matched to the vehicle’s needs"],
    image: galleryImages[3],
    faqs: [
      {
        question: "Why is paint correction by quote only?",
        answer: "Each vehicle’s paint condition is different, so Tyler reviews the vehicle before recommending the right approach."
      },
      {
        question: "Does paint correction remove every defect?",
        answer: "The goal is to reduce visible defects and restore gloss. Tyler will review expectations after seeing the vehicle."
      }
    ]
  },
  "ceramic-coating": {
    name: "Ceramic Coating",
    price: "Starting at $500",
    intro: "A protection-focused service for customers who want longer-lasting gloss and easier maintenance.",
    who: ["Owners who want durable paint protection", "Freshly corrected or well-maintained vehicles", "Drivers who want easier wash maintenance"],
    included: ["Vehicle review before coating", "Coating recommendation based on the vehicle’s condition", "Mobile appointment scheduling after quote review"],
    image: galleryImages[4],
    faqs: [
      {
        question: "How much do ceramic coatings start at?",
        answer: "Ceramic Coatings start at $500. Final pricing depends on vehicle condition and prep needs."
      },
      {
        question: "Should paint correction happen first?",
        answer: "Tyler can review the vehicle and recommend whether paint correction or polishing should be quoted before coating."
      }
    ]
  },
  "odor-removal": {
    name: "Odor Removal",
    price: "Starting at $300",
    intro: "Interior odor service for vehicles with persistent smells.",
    who: ["Vehicles with lingering interior odors", "Used vehicles needing odor-focused service", "Customers who want a quote based on the source and severity of the smell"],
    included: ["Condition review", "Odor removal recommendation", "Optional ozone treatment discussion when appropriate"],
    image: galleryImages[0],
    faqs: [
      {
        question: "How much does odor removal start at?",
        answer: "Odor Removal starts at $300. Ozone Treatment is listed separately starting at $70."
      },
      {
        question: "Can I add this to interior detailing?",
        answer: "Yes. Services are available à la carte, so Tyler can recommend the right combination for the vehicle."
      }
    ]
  },
  "headlight-restoration": {
    name: "Headlight Restoration",
    price: "$50 per light",
    intro: "Headlight restoration for cloudy or worn headlights, priced per light and backed by the confirmed 2-year warranty.",
    who: ["Vehicles with faded or cloudy headlights", "Drivers wanting clearer-looking front lighting lenses", "Owners preparing a vehicle for sale or appearance refresh"],
    included: ["Headlight restoration at $50 per light", "2-year warranty", "Quote review if paired with other detailing services"],
    image: galleryImages[5],
    faqs: [
      {
        question: "Is there a warranty?",
        answer: "Yes. The current source site lists Headlight Restoration at $50 per light with a 2-year warranty."
      },
      {
        question: "Can this be booked with an exterior detail?",
        answer: "Yes. Tyler’s Detailing offers services à la carte."
      }
    ]
  },
  "engine-bay-cleaning": {
    name: "Engine Bay Cleaning",
    price: "Starting at $70",
    intro: "Engine bay cleaning for a cleaner, better-presented engine compartment.",
    who: ["Vehicles with a dusty or dirty engine bay", "Owners preparing a vehicle for sale or show", "Customers adding engine bay service to a detail"],
    included: ["Engine bay cleaning starting at $70", "Condition review before work", "Service recommendation based on the vehicle’s needs"],
    image: galleryImages[0],
    faqs: [
      {
        question: "How much does engine bay cleaning start at?",
        answer: "Engine Bay Cleaning starts at $70."
      },
      {
        question: "Can Tyler include this with a full detail?",
        answer: "Yes. Services are available à la carte, so it can be discussed with your quote."
      }
    ]
  }
} as const;

export type ServiceSlug = keyof typeof servicePages;

// Returns "an" if `word` starts with a vowel sound, else "a". A simple
// leading-letter heuristic, correct for every current service name.
// Re-check this if a new service name is ever added.
export function article(word: string) {
  return /^[aeiou]/i.test(word) ? "an" : "a";
}

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

export function pageMetadata({
  title,
  description,
  path,
  image = "/images/blue-lexus-hero.jpg"
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Tyler’s Detailing`,
      description,
      url,
      siteName: "Tyler’s Detailing",
      images: [{ url: absoluteUrl(image), alt: title }],
      locale: "en_US",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Tyler’s Detailing`,
      description,
      images: [absoluteUrl(image)]
    }
  };
}
