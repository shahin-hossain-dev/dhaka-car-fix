/**
 * All user-facing homepage copy and structured content, in one place.
 * Keeping strings here (rather than inline in components) makes adding
 * `next-intl` later a config change, not a rewrite.
 */

import { SITE } from "@/lib/constants/site";

export const HERO = {
  eyebrow: "24/7 Emergency Car Service",
  // Each line is a list of {text, accent} segments — accent renders green.
  headline: [
    [{ text: "Best", accent: false }],
    [{ text: "Car Battery Fixing", accent: true }],
    [{ text: "in Dhaka", accent: false }],
  ],
  subhead:
    "Fast, reliable service at your home, office or roadside — we come to you.",
  primaryCta: "Call Now",
  secondaryCta: "WhatsApp",
};

export const EMERGENCY_ITEMS = [
  "24/7 Emergency",
  "Roadside",
  "AC Failure",
  "Battery Jump",
  "Towing",
  "Flat Tire",
  "Lockout",
];

export type WhyFeature = {
  tag: string;
  title: string;
  description: string;
};

export const WHY = {
  eyebrow: "Why Choose Us",
  stats: [
    { value: SITE.stats.yearsInDhaka, label: "Years in Dhaka" },
    { value: SITE.stats.carsServiced, label: "Cars Serviced" },
    { value: "ALL", label: "Major Brands" },
  ],
  features: [
    {
      tag: "Mobile",
      title: "On-Site Service",
      description:
        "Our mechanics come to your home, office or roadside — anywhere in Dhaka.",
    },
    {
      tag: "Established",
      title: `${SITE.stats.yearsInDhaka} Years Experience`,
      description:
        "Family-owned in Tejgaon, serving Dhaka drivers since 2020.",
    },
    {
      tag: "Certified",
      title: "All Makes & Models",
      description:
        "Dealer-grade diagnostics for European, Japanese, Korean and American cars.",
    },
    {
      tag: "Honest",
      title: "100% Transparent Pricing",
      description:
        "Final quote after inspection. No hidden fees, no surprise add-ons.",
    },
    {
      tag: "Fast",
      title: "Rapid Response",
      description:
        "Average arrival time under 45 minutes, anywhere across the city.",
    },
    {
      tag: "24/7",
      title: "Emergency Support",
      description:
        "Roadside assistance and mobile repairs around the clock, every day.",
    },
    {
      tag: "Reliable",
      title: "Certified Technicians",
      description:
        "18 master technicians in a 40+ strong team, using OEM parts and calibrated tooling.",
    },
    {
      tag: "Guaranteed",
      title: "Warranty on Repairs",
      description:
        "12-month / 20,000 km warranty on mechanical repairs, parts and labour. Batteries carry the manufacturer warranty.",
    },
  ] satisfies WhyFeature[],
};

export type PricingRow = {
  no: string;
  category: string;
  name: string;
  price: string;
  time: string;
};

export const PRICING: PricingRow[] = [
  {
    no: "01",
    category: "Maintenance",
    name: "Oil Change & Filter",
    price: "4,500",
    time: "45 minutes · same day",
  },
  {
    no: "02",
    category: "AC Service",
    name: "AC Gas Refill & Check",
    price: "6,000",
    time: "60 minutes · same day",
  },
  {
    no: "03",
    category: "Brake System",
    name: "Brake Pad Replacement",
    price: "9,000",
    time: "90 minutes · same day",
  },
  {
    no: "04",
    category: "Diagnostics",
    name: "Full Computer Diagnostic",
    price: "3,000",
    time: "30 minutes · while you wait",
  },
];

export type Review = {
  initials: string;
  name: string;
  car: string;
  quote: string;
  featured?: boolean;
  location?: string;
};

export const FEATURED_REVIEW: Review = {
  initials: "TR",
  name: "Tanvir Rahman",
  car: "Toyota Land Cruiser Prado · 2021",
  location: "Business Owner · Gulshan",
  featured: true,
  quote:
    `Broke down on Airport Road on a Friday night in the monsoon. ${SITE.name} had a mechanic with me in 30 minutes — fixed the AC, jump-started the car, refused a tip. Best service I've had anywhere. Full stop.`,
};

export const REVIEWS: Review[] = [
  {
    initials: "NI",
    name: "Nusrat Islam",
    car: "Mercedes GLE · 2023",
    quote:
      "Booked an AC service Friday, mechanic was at my house in Dhanmondi by Saturday morning. Professional, on time, fair price. They're my workshop now.",
  },
  {
    initials: "AH",
    name: "Arif Hossain",
    car: "BMW M340i · 2022",
    quote:
      `Three other garages misdiagnosed my engine issue. ${SITE.name} found the real problem in 20 minutes. Saved me thousands in unnecessary parts.`,
  },
  {
    initials: "FA",
    name: "Farhana Akter",
    car: "Range Rover Sport",
    quote:
      "Honest pricing, no upselling, and they explain everything in Bangla for my dad. Hard to find a workshop like this in Dhaka.",
  },
  {
    initials: "SC",
    name: "Sabbir Chowdhury",
    car: "Porsche Cayenne · 2021",
    quote:
      "Picked up the car from my office in Banani, returned it the same evening freshly detailed. This is what premium service looks like.",
  },
];

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "Do you service rental cars?",
    a: "Yes — we work with most major rental and corporate fleet operators in Dhaka and can liaise with them directly on your behalf. Just share your rental agreement and we'll handle the paperwork.",
  },
  {
    q: "Can you come to my hotel or location?",
    a: "Absolutely. Our mobile teams cover the entire Dhaka metro area with average response under 45 minutes. We carry tools for diagnostics, battery, tire, AC top-up and most light mechanical work on-site.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept cash (BDT), bKash, Nagad, Visa, Mastercard and Amex. Bank transfers are welcome for corporate and fleet accounts.",
  },
  {
    q: "How long does AC repair take?",
    a: "A standard regas takes 60 minutes. Compressor or evaporator work usually completes same-day if the car is dropped off before 11AM. We'll always give you a firm time estimate before starting.",
  },
  {
    q: "Do you provide a courtesy car?",
    a: "Yes, for repairs expected to take more than 6 hours we offer a free courtesy vehicle (Toyota Corolla or Yaris, subject to availability). For luxury cars we can also arrange premium loaners at a partner rate.",
  },
  {
    q: "Do you offer warranty on repairs?",
    a: "All mechanical repairs carry a 12-month / 20,000 km warranty on parts and labour. Bodywork carries a 24-month paint warranty. The details are printed on your service invoice.",
  },
];

export type CarCareTip = {
  tag: string;
  title: string;
  image: string;
};

export const CAR_CARE_TIPS: CarCareTip[] = [
  {
    tag: "AC Repair",
    title: "Professional Car AC Repair in Dhaka: Fast & Affordable Service",
    image:
      "/images/blog/tip-ac-repair.webp",
  },
  {
    tag: "Battery",
    title: "Quick Car Battery Replacement in Dhaka — Avoid Roadside Breakdowns",
    image:
      "/images/blog/tip-battery.webp",
  },
  {
    tag: "Diagnostics",
    title: "Advanced Car Engine Diagnostics in Dhaka — Catch Problems Early",
    image:
      "/images/blog/tip-diagnostics.webp",
  },
];

export const ABOUT = {
  eyebrow: "Inside the Workshop",
  headlineLines: ["Your local car battery"],
  headlineAccent: "and repair experts",
  body: [
    `${SITE.name} started in 2020 with one bay in Tejgaon and a simple rule: diagnose properly, fix it once, charge fairly. Six years later, we run a 12-bay facility with the same rule — and a team of 18 master technicians certified across European, Japanese, Korean, and American makes.`,
    "We're a real workshop, not a call center. When you ring, a mechanic answers — not a script.",
  ],
  stats: [
    { value: "25,000", unit: "sq ft", label: "Facility" },
    { value: "12", unit: "", label: "Service Bays" },
    { value: "40+", unit: "", label: "Team Members" },
  ],
};
