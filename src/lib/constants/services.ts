import type { LucideIcon } from "lucide-react";
import {
  Snowflake,
  Gauge,
  Disc3,
  BatteryCharging,
  CircleDot,
  Droplet,
  Brush,
  ScanSearch,
} from "lucide-react";

export type Service = {
  /** Stable slug — also used for the future `/services/[slug]` pages. */
  slug: string;
  /** Display number prefix, e.g. "01". */
  no: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Card thumbnail, under `/public`. */
  image: string;
};

/**
 * The service catalog. Feeds the homepage <ServicesGrid />, the booking-form
 * service dropdown, and (later) the dedicated /services page — one source.
 */
export const SERVICES: Service[] = [
  {
    slug: "ac-repair-gas-refill",
    no: "01",
    title: "AC Repair & Gas Refill",
    description: "Stay cool in 38°C humid heat — diagnostics, regas, compressor work.",
    icon: Snowflake,
    image: "/images/services/ac-repair-gas-refill.svg",
  },
  {
    slug: "engine-diagnostics-repair",
    no: "02",
    title: "Engine Diagnostics & Repair",
    description: "Dealer-grade scanners. Honest reads. Real fixes — not guesswork.",
    icon: Gauge,
    image: "/images/services/engine-diagnostics-repair.svg",
  },
  {
    slug: "brake-service-inspection",
    no: "03",
    title: "Brake Service & Inspection",
    description: "Pads, discs, calipers. Pedal-feel restored in under 90 minutes.",
    icon: Disc3,
    image: "/images/services/brake-service-inspection.svg",
  },
  {
    slug: "battery-replacement",
    no: "04",
    title: "Battery Replacement",
    description: "Free testing. Premium AGM/EFB cells. Installed at your location.",
    icon: BatteryCharging,
    image: "/images/services/battery-replacement.svg",
  },
  {
    slug: "tire-puncture-service",
    no: "05",
    title: "Tire & Puncture Service",
    description: "Run-flat, performance, all-season. Wheel alignment with every fit.",
    icon: CircleDot,
    image: "/images/services/tire-puncture-service.svg",
  },
  {
    slug: "oil-change-maintenance",
    no: "06",
    title: "Oil Change & Maintenance",
    description: "Meghna, Padma, Shell, Castrol. Full-service plans from ৳4,500.",
    icon: Droplet,
    image: "/images/services/oil-change-maintenance.svg",
  },
  {
    slug: "bodywork-paint",
    no: "07",
    title: "Bodywork & Paint",
    description: "Dent repair, panel work, factory-match paint with insurance liaison.",
    icon: Brush,
    image: "/images/services/bodywork-paint.svg",
  },
  {
    slug: "pre-purchase-inspection",
    no: "08",
    title: "Pre-Purchase Inspection",
    description: "120-point report before you buy. Avoid bad deals on the used market.",
    icon: ScanSearch,
    image: "/images/services/pre-purchase-inspection.svg",
  },
];

/** Options for the booking-form service dropdown (services + emergency). */
export const SERVICE_OPTIONS: string[] = [
  ...SERVICES.map((s) => s.title),
  "Emergency Roadside",
];
