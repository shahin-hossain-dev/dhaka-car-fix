export type EngineOilBrand = {
  name: string;
  tagline: string;
  image: string;
};

export const ENGINE_OIL_BRANDS_INTRO = {
  eyebrow: "Genuine & Premium Oils",
  headlineLines: ["Premium engine oils"],
  headlineAccent: "for every engine",
  subhead: "Genuine manufacturer and premium aftermarket oils, matched to your engine's exact spec.",
};

/**
 * Each entry is named after the product shown on the bottle in its photo —
 * filenames match, so the two can't drift apart again.
 */
export const ENGINE_OIL_BRANDS: EngineOilBrand[] = [
  {
    name: "Toyota",
    tagline: "Genuine synthetic 5W-30 SN motor oil",
    image: "toyota-5w-30-synthetic.webp",
  },
  {
    name: "ENOC Protec Ultra Plus",
    tagline: "Synthetic blend 10W-40, API SN",
    image: "enoc-protec-ultra-plus-10w-40.webp",
  },
  {
    name: "ENOC Protec Premium",
    tagline: "20W-50 motor oil, API SL",
    image: "enoc-protec-premium-20w-50.webp",
  },
  {
    name: "ADNOC Voyager Silver",
    tagline: "Synthetic-based 10W-40, high performance",
    image: "adnoc-voyager-silver-10w-40.webp",
  },
  {
    name: "Shell Helix HX6",
    tagline: "Synthetic technology 10W-40, API SP",
    image: "shell-helix-hx6-10w-40.webp",
  },
  {
    name: "Shell Helix HX8",
    tagline: "Fully synthetic 5W-40 for gasoline engines",
    image: "shell-helix-hx8-5w-40.webp",
  },
  {
    name: "Lexus",
    tagline: "Fully synthetic SN 5W-40 motor oil",
    image: "lexus-fully-synthetic-5w-40.webp",
  },
  {
    name: "Castrol Magnatec",
    tagline: "Full synthetic 5W-30, petrol & hybrid",
    image: "castrol-magnatec-5w-30.webp",
  },
];
