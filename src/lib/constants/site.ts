/**
 * Single source of truth for site-wide metadata, contact info and social links.
 * Imported by the layout, SEO helpers, JSON-LD builders, navbar and footer.
 */

export const SITE = {
  name: "Dhaka Car Fix",
  shortName: "Dhaka Car Fix",
  legalName: "Dhaka Car Fix",
  tagline: "Drive Better • Ride Safer",
  description:
    "24/7 car battery replacement and car repair in Dhaka, done at your home, office or roadside. Plus AC, engine, brake and emergency roadside repairs. Honest pricing.",
  // Default <meta name="keywords"> for static pages (dynamic pages set their own).
  keywords: [
    "car battery replacement Dhaka",
    "car battery service Dhaka",
    "mobile car battery replacement",
    "car battery delivery Dhaka",
    "24/7 battery replacement Dhaka",
    "emergency roadside assistance Dhaka",
    "car jump start Dhaka",
    "car mechanic Dhaka",
    "car repair Tejgaon",
    "car workshop Tejgaon Industrial Area",
    "auto workshop Dhaka",
    "buy car battery Dhaka",
    "car battery shop near me",
  ],
  // Used for canonical URLs, sitemap and OpenGraph. Override via NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  locale: "en-US",
  // Static 1200x630 OG image shared by the landing page and static pages; fallback for dynamic ones.
  ogImage: "/images/og/og-default.jpg",

  contact: {
    phone: "+880 1676-446077",
    phoneHref: "tel:+8801676446077",
    whatsapp: "+880 1676-446077",
    // Internal redirect to wa.me (see src/app/whatsapp/route.ts).
    whatsappHref: "/whatsapp",
    email: "shahin.hossain.dev@gmail.com",
    emailHref: "mailto:shahin.hossain.dev@gmail.com",
  },

  address: {
    street: "Tejgaon Industrial Area",
    district: "Tejgaon",
    city: "Dhaka",
    country: "Bangladesh",
    postalCode: "1208",
    full: "Tejgaon Industrial Area, Tejgaon, Dhaka 1208, Bangladesh",
    geo: { latitude: 23.7639, longitude: 90.3984 },
    // Coordinate-based embed (no API key needed).
    mapEmbed: "https://www.google.com/maps?q=23.7639,90.3984&z=15&output=embed",
    googleBusinessUrl: "https://www.google.com/maps?q=23.7639,90.3984",
    // Share link to the Google Business Profile reviews, used by the
    // testimonials rating badge.
    googleReviewsUrl: "https://share.google/7HI9Mjl6xi7aCDgEX",
  },

  hours: {
    standard: "Daily · 24 Hours",
    emergency: "Emergency · 24/7",
  },

  stats: {
    // Keep in sync with the Google Business Profile.
    yearsInDhaka: "6+",
    carsServiced: "10,000+",
    rating: "4.8",
    reviewCount: "29",
    established: 2020,
  },

  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
    youtube: "https://youtube.com/",
  },
} as const;
