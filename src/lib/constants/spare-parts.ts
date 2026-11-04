export type SparePart = {
  name: string;
  tagline: string;
  image: string;
};

export const SPARE_PARTS_INTRO = {
  eyebrow: "Genuine & OEM Components",
  headlineLines: ["Genuine & OEM"],
  headlineAccent: "spare parts",
  subhead: "Genuine and OEM-grade parts, sourced and fitted correctly for every make and model.",
};

/**
 * Each entry is named after the part shown in its photo — filenames match, so
 * the two can't drift apart again.
 */
export const SPARE_PARTS: SparePart[] = [
  {
    name: "Ignition Coils",
    tagline: "Wall-stocked for most makes & models",
    image: "ignition-coils-rack.webp",
  },
  {
    name: "Starter Motors",
    tagline: "New & rebuilt, 12V and 24V",
    image: "starter-motors-stock.webp",
  },
  {
    name: "Starter Motor",
    tagline: "OEM-spec replacement unit",
    image: "starter-motor-unit.webp",
  },
  {
    name: "CV Axle Drive Shafts",
    tagline: "Complete assemblies, supplied in pairs",
    image: "cv-axle-drive-shafts.webp",
  },
  {
    name: "Radiator & Cooling Module",
    tagline: "With expansion tank and hoses",
    image: "radiator-cooling-module.webp",
  },
  {
    name: "Cooling Fans & Blower Motors",
    tagline: "Radiator fans and AC blowers",
    image: "cooling-fans-blower-motors.webp",
  },
  {
    name: "Mann-Filter Oil Filter",
    tagline: "HU 711/6 z cartridge element",
    image: "mann-filter-hu711-6z-oil-filter.webp",
  },
  {
    name: "Bosch Oil Filter",
    tagline: "P 7143 spin-on, made in Germany",
    image: "bosch-p7143-oil-filter.webp",
  },
  {
    name: "Brake Pads & Shoes",
    tagline: "Full range, front and rear",
    image: "brake-pads-and-shoes.webp",
  },
  {
    name: "Air Filters",
    tagline: "Panel elements, all fitments",
    image: "air-filters.webp",
  },
  {
    name: "Fuel Pump Assembly",
    tagline: "In-tank module with level sender",
    image: "fuel-pump-assembly.webp",
  },
  {
    name: "Motorcraft Oil Filter",
    tagline: "FL-820S, Ford genuine",
    image: "motorcraft-fl820s-oil-filter.webp",
  },
  {
    name: "GM Timing Belt Kit",
    tagline: "Genuine belt, tensioner & idler pulleys",
    image: "gm-genuine-timing-belt-kit.webp",
  },
  {
    name: "Honda Spark Plugs",
    tagline: "Genuine NGK IZFR6K13, set of 4",
    image: "honda-ngk-spark-plugs.webp",
  },
  {
    name: "LED Headlight Bulbs",
    tagline: "M8 Series high-output pair",
    image: "led-headlight-bulbs-m8.webp",
  },
  {
    name: "Ignition Coil & Plug Set",
    tagline: "Six-cylinder complete set",
    image: "ignition-coils-spark-plugs-set.webp",
  },
  {
    name: "Lower Control Arms",
    tagline: "With ball joints and bushings fitted",
    image: "lower-control-arms.webp",
  },
  {
    name: "AC Compressor",
    tagline: "UAC unit with clutch fitted",
    image: "ac-compressor.webp",
  },
  {
    name: "Shock Absorbers & Struts",
    tagline: "Front struts and rear shocks",
    image: "shock-absorbers-struts.webp",
  },
  {
    name: "PowerStop Brake Kit",
    tagline: "Evolution drilled & slotted rotors with pads",
    image: "powerstop-evolution-brake-kit.webp",
  },
  {
    name: "R134a Refrigerant",
    tagline: "United Refrigerants, 13.6 kg cylinder",
    image: "r134a-refrigerant.webp",
  },
  {
    name: "Ceramic Brake Pads",
    tagline: "Front axle set of four",
    image: "brake-pads-ceramic-set.webp",
  },
  {
    name: "AC Evaporator Core",
    tagline: "OEM-fit replacement core",
    image: "ac-evaporator-core.webp",
  },
  {
    name: "Alternator Rectifiers",
    tagline: "Regulators and diode packs",
    image: "alternator-rectifiers.webp",
  },
  {
    name: "Alternators",
    tagline: "New and reconditioned, in stock",
    image: "alternators.webp",
  },
];
