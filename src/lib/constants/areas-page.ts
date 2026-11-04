/**
 * Content for the dedicated /areas ("Areas We Serve") page. Fully static —
 * no CMS/DB source, mirrors the AREAS list in `areas.ts`.
 */

export const AREAS_HERO = {
  eyebrow: "Our Coverage",
  headline: "Mobile Car Repair Across Every Dhaka Area",
  subhead:
    "We provide fast, reliable mobile car services across all neighborhoods in Dhaka.",
};

export type OperatingHourRow = {
  day: string;
  hours: string;
};

export const OPERATING_HOURS: OperatingHourRow[] = [
  { day: "Saturday", hours: "24 Hours" },
  { day: "Sunday", hours: "24 Hours" },
  { day: "Monday", hours: "24 Hours" },
  { day: "Tuesday", hours: "24 Hours" },
  { day: "Wednesday", hours: "24 Hours" },
  { day: "Thursday", hours: "24 Hours" },
  { day: "Friday", hours: "24 Hours" },
];

export type AreaFeature = {
  tag: string;
  title: string;
  stat: string;
};

export const AREAS_WHY_CHOOSE = {
  eyebrow: "Our Advantage",
  headline: "Fast, Local Service Wherever You Are in Dhaka",
  subhead:
    "Dhaka's most trusted mobile car service, with guaranteed quality across all neighborhoods.",
  features: [
    { tag: "Fast", title: "Rapid Response", stat: "Under 45 Min" },
    { tag: "Certified", title: "Expert Technicians", stat: "18 Master Technicians" },
    {
      tag: "Transparent",
      title: "Same Price Guarantee",
      stat: "Zero Hidden Costs",
    },
    { tag: "24/7", title: "Emergency Available", stat: "Always Available" },
    { tag: "Reliable", title: "Area Guarantee", stat: "All Dhaka Covered" },
    { tag: "Local", title: "Local Specialists", stat: "Area Experts" },
  ] satisfies AreaFeature[],
};
