/**
 * Manufacturer logos for the /brands page. Files live in
 * public/images/brands/brand-{n}.{png,jpg}. Grouped into service tiers so the
 * page can present them the way customers actually think about their cars.
 */

export type BrandLogo = {
  name: string;
  /** Filename inside public/images/brands/ */
  file: string;
};

export type BrandTier = {
  key: string;
  title: string;
  description: string;
  brands: BrandLogo[];
};

export const BRAND_TIERS: BrandTier[] = [
  {
    key: "hypercar",
    title: "Luxury & Hypercar",
    description:
      "Bespoke diagnostics, calibrated tooling and OEM-spec parts for the world's most exclusive marques.",
    brands: [
      { name: "Bugatti", file: "brand-1.webp" },
      { name: "Pagani", file: "brand-33.webp" },
      { name: "Rolls-Royce", file: "brand-2.webp" },
      { name: "Bentley", file: "brand-4.webp" },
      { name: "Lamborghini", file: "brand-5.webp" },
      { name: "Ferrari", file: "brand-7.webp" },
      { name: "McLaren", file: "brand-11.webp" },
      { name: "Aston Martin", file: "brand-21.webp" },
      { name: "Maserati", file: "brand-10.webp" },
      { name: "Porsche", file: "brand-6.webp" },
      { name: "Lotus", file: "brand-19.webp" },
      { name: "W Motors", file: "brand-17.webp" },
    ],
  },
  {
    key: "premium",
    title: "Premium & Executive",
    description:
      "Dealer-level diagnostics for German, British, Japanese and American luxury — without dealer prices.",
    brands: [
      { name: "Mercedes-Benz", file: "brand-22.webp" },
      { name: "BMW", file: "brand-23.webp" },
      { name: "Land Rover", file: "brand-8.webp" },
      { name: "Jaguar", file: "brand-39.webp" },
      { name: "Alfa Romeo", file: "brand-3.webp" },
      { name: "Cadillac", file: "brand-9.webp" },
      { name: "Lincoln", file: "brand-27.webp" },
      { name: "Infiniti", file: "brand-45.webp" },
      { name: "Lexus", file: "brand-37.webp" },
      { name: "Acura", file: "brand-26.webp" },
      { name: "Volvo", file: "brand-25.webp" },
      { name: "MINI", file: "brand-40.webp" },
      { name: "Tesla", file: "brand-20.webp" },
    ],
  },
  {
    key: "everyday",
    title: "Everyday & Family",
    description:
      "Fast, honestly-priced servicing for the cars Dhaka actually drives every day.",
    brands: [
      { name: "Toyota", file: "brand-14.webp" },
      { name: "Honda", file: "brand-41.webp" },
      { name: "Nissan", file: "brand-12.webp" },
      { name: "Hyundai", file: "brand-13.webp" },
      { name: "Kia", file: "brand-16.webp" },
      { name: "Ford", file: "brand-15.webp" },
      { name: "Chevrolet", file: "brand-28.webp" },
      { name: "GMC", file: "brand-29.webp" },
      { name: "Dodge", file: "brand-44.webp" },
      { name: "Jeep", file: "brand-38.webp" },
      { name: "Mitsubishi", file: "brand-43.webp" },
      { name: "Renault", file: "brand-42.webp" },
      { name: "Peugeot", file: "brand-30.webp" },
      { name: "Opel", file: "brand-31.webp" },
      { name: "SEAT", file: "brand-32.webp" },
      { name: "Fiat", file: "brand-24.webp" },
      { name: "Škoda", file: "brand-34.webp" },
      { name: "Subaru", file: "brand-35.webp" },
      { name: "Daihatsu", file: "brand-36.webp" },
      { name: "MG", file: "brand-18.webp" },
    ],
  },
];

export const BRAND_TOTAL = BRAND_TIERS.reduce(
  (sum, tier) => sum + tier.brands.length,
  0,
);

/** Curated highlight set shown on the homepage brands section. */
export const FEATURED_BRANDS: BrandLogo[] = [
  { name: "Mercedes-Benz", file: "brand-22.webp" },
  { name: "BMW", file: "brand-23.webp" },
  { name: "Porsche", file: "brand-6.webp" },
  { name: "Land Rover", file: "brand-8.webp" },
  { name: "Ferrari", file: "brand-7.webp" },
  { name: "Lamborghini", file: "brand-5.webp" },
  { name: "Lexus", file: "brand-37.webp" },
  { name: "Toyota", file: "brand-14.webp" },
  { name: "Nissan", file: "brand-12.webp" },
  { name: "Honda", file: "brand-41.webp" },
  { name: "Ford", file: "brand-15.webp" },
  { name: "Tesla", file: "brand-20.webp" },
];
