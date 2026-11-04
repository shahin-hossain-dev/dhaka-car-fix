import type { LucideIcon } from "lucide-react";
import { SITE } from "@/lib/constants/site";
import {
  ShieldCheck,
  Wrench,
  BadgeCheck,
  Clock,
  Handshake,
  MapPin,
} from "lucide-react";

/**
 * Content for the dedicated /about page. Kept separate from the homepage's
 * <AboutWorkshop> teaser copy in `copy.ts` — this page goes deeper.
 */

export const ABOUT_HERO = {
  eyebrow: "Est. 2020 · Tejgaon, Dhaka",
  headlineLines: ["Honest car care,"],
  headlineAccent: "since 2020",
  subhead:
    "Six years, one workshop philosophy: diagnose properly, fix it once, charge fairly. Here's how a single bay in Tejgaon became the garage Dhaka actually trusts.",
  stats: [
    { value: SITE.stats.yearsInDhaka, label: "Years in Dhaka" },
    { value: SITE.stats.carsServiced, label: "Cars Serviced" },
    { value: "12", label: "Service Bays" },
    { value: "40+", label: "Team Members" },
  ],
};

export type Milestone = {
  year: string;
  title: string;
  description: string;
};

export const MILESTONES: Milestone[] = [
  {
    year: "2020",
    title: "One Bay, One Rule",
    description:
      `${SITE.name} opens in Tejgaon with a single bay and a simple promise: diagnose properly, fix it once, charge fairly.`,
  },
  {
    year: "2021",
    title: "Mobile Fleet Launches",
    description:
      "We put mechanics on the road — Dhaka's first same-day mobile diagnostics and repair service, office to home.",
  },
  {
    year: "2023",
    title: "12-Bay Facility",
    description:
      "Outgrew three workshops. Moved into our current 25,000 sq ft facility in Tejgaon Industrial Area.",
  },
  {
    year: "2025",
    title: "10,000th Car Serviced",
    description:
      "Crossed five figures in cars serviced without losing the one-mechanic-answers-the-phone culture.",
  },
  {
    year: "Today",
    title: "A 40+ Strong Team",
    description:
      "12 bays, 18 master technicians within a 40-strong team certified across European, Japanese, Korean and American makes, and 24/7 emergency coverage across Dhaka.",
  },
];

export type Value = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const VALUES: Value[] = [
  {
    icon: ShieldCheck,
    title: "Honest Diagnostics",
    description:
      "We show you the fault on the scanner before we quote. No invented repairs, no upselling.",
  },
  {
    icon: Wrench,
    title: "OEM-Spec Parts Only",
    description:
      "Genuine or OEM-equivalent parts on every job — never grey-market substitutes.",
  },
  {
    icon: BadgeCheck,
    title: "Certified Technicians",
    description:
      "Every mechanic is factory-trained and certified across at least one brand family.",
  },
  {
    icon: Clock,
    title: "24/7 Emergency Response",
    description:
      "Roadside, towing and mobile repair around the clock, every day of the year.",
  },
  {
    icon: Handshake,
    title: "No-Commission Pricing",
    description:
      "Advisors aren't paid on upsells — the only incentive is getting it right the first time.",
  },
  {
    icon: MapPin,
    title: "We Come To You",
    description:
      "Mobile teams cover every district in Dhaka with under 45-minute average response.",
  },
];

export const CAPABILITY = {
  eyebrow: "Inside the 12 Bays",
  headlineLines: ["Specialists for"],
  headlineAccent: "every kind of car",
  body: "Forty specialists split across diagnostics, mechanical, bodywork and mobile response — so every car gets a technician who's actually trained on it.",
  roles: [
    { count: "18", label: "Master Technicians" },
    { count: "8", label: "Service Advisors" },
    { count: "7", label: "Parts & Logistics" },
    { count: "7", label: "Mobile Response Drivers" },
  ],
};
