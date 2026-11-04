import type { LucideIcon } from "lucide-react";
import { Battery, BatteryCharging, BatteryMedium, Zap, Gauge, Cpu, Wrench, BadgeCheck } from "lucide-react";
import type { Faq } from "@/lib/constants/copy";

/**
 * Content for the dedicated /services/battery-replacement page. Sourced from
 * the long-form battery replacement article — kept close to the original
 * wording since it's purpose-written SEO copy.
 */

export const BATTERY_HERO = {
  eyebrow: "Same-Day Service · Warranty-Backed",
  headlineLines: ["Car Battery"],
  headlineAccent: "Replacement in Dhaka.",
  subhead:
    "Fast, accurate, and backed by warranty. A battery that dies in Dhaka does not give much warning — we test properly, fit the right spec, and confirm it before you drive off.",
  stats: [
    { value: "30–60min", label: "Workshop Turnaround" },
    { value: "<45min", label: "Average Mobile Arrival" },
    { value: "2–3yrs", label: "Battery Life in Dhaka Heat" },
    { value: "100%", label: "Load-Tested Before Fit" },
  ],
};

export const HEAT_SCIENCE = {
  eyebrow: "Why Batteries Fail Here",
  headlineLines: ["Dhaka Heat Doesn't"],
  headlineAccent: "Give a Warning.",
  intro: [
    "In a temperate climate, a weak battery will often reveal itself over several weeks. The engine cranks a little slower in the morning. The radio hesitates. There are signs. In Dhaka, the story is different. Heat and humidity together accelerate battery degradation, and hours of stop-go traffic with the AC running never let the battery fully recharge. A battery that passes a load test in March can fail completely by the July monsoon without any obvious intermediate symptoms. The car starts fine on Monday and does not start on Tuesday. This is not unusual — it is a direct result of what sustained heat in the mid-30s, near-constant humidity and chronic undercharging do to the chemistry inside a conventional lead-acid battery.",
    "We have assisted Dhaka drivers through enough of these situations to know that what they need is not just a replacement — they need a replacement done correctly, on a battery that is appropriately specified for the vehicle and the climate, and they need it confirmed with a proper test rather than a visual check of the old unit.",
  ],
  scienceTitle: "What Heat Does to a Car Battery",
  science: [
    "A car battery generates electricity through a chemical reaction between lead plates and a sulphuric acid electrolyte. Heat accelerates that chemical reaction, which sounds positive but is actually damaging. Faster reactions increase the rate at which the battery self-discharges, and more critically, a battery that spends its life partially charged — as it does in hours of Dhaka traffic with the AC, fans and lights drawing power at idle — never gets the full recharge it needs. Undercharged plates sulphate, meaning lead sulphate crystals form on the surface and permanently reduce the plate's capacity to participate in the reaction. This capacity loss is not reversible.",
    "The standard lifespan of a car battery is cited as four to five years in manufacturer documentation, but that figure assumes an average ambient temperature of around 25 degrees Celsius. With Dhaka's pre-monsoon highs of 35 to 38 degrees, humidity that rarely drops, and daily stop-go traffic jams, battery life shortens to two to three years in many cases. Vehicles parked on open streets in the sun, or left standing in monsoon waterlogging, face even more aggressive degradation and terminal corrosion.",
    "This is why we treat battery replacement in Dhaka as a technically specific job rather than a simple swap. The best replacement car battery for a vehicle in this climate is not simply the original manufacturer specification — it may be a specification step up in reserve capacity or cold cranking amps to give a longer useful life under these conditions.",
  ],
  comparison: [
    { value: "4–5 yrs", label: "Manufacturer-Rated Lifespan · ~25°C" },
    { value: "2–3 yrs", label: "Real-World Lifespan · Dhaka Traffic & Heat" },
  ],
};

export type BatteryType = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const BATTERY_TYPES: BatteryType[] = [
  {
    icon: Battery,
    title: "Conventional Flooded Lead-Acid",
    description:
      "Standard flooded batteries are the most common type and are appropriate for most conventional petrol and diesel vehicles where the electrical load is predictable and the charging system is functioning correctly. We carry these in multiple capacity ratings and brand tiers, and for budget-conscious owners whose vehicles do not have high electrical demand, this is a reliable choice when correctly sized.",
  },
  {
    icon: BatteryCharging,
    title: "AGM (Absorbent Glass Mat)",
    description:
      "AGM batteries are required for vehicles equipped with stop-start systems, regenerative braking, or high-power auxiliary electrical systems. The electrolyte is absorbed into fibreglass matting between the plates, making it spill-proof, vibration-resistant, and capable of handling more partial charge/discharge cycles. Fitting a conventional battery in a vehicle that specifies AGM causes premature failure — one of the most common, avoidable battery errors we correct.",
  },
  {
    icon: BatteryMedium,
    title: "EFB (Enhanced Flooded Battery)",
    description:
      "EFB batteries sit between conventional and AGM in terms of capability. They are used in entry-level stop-start systems and are more cycle-tolerant than standard flooded units. Some manufacturers specify EFB where AGM would be over-specified. We match the battery type precisely to the vehicle's electrical architecture.",
  },
  {
    icon: Zap,
    title: "Lithium & Specialist 12V",
    description:
      "Hybrid and electric vehicles require specialist high-voltage battery management and are a separate category. For 12V auxiliary batteries in hybrid vehicles, we stock the correct specification units for models common in Bangladesh, including Toyota Prius, Lexus hybrid ranges, and plug-in hybrid crossovers.",
  },
];

export type ProcessStep = {
  no: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

export type BatteryBrand = {
  name: string;
  tagline: string;
  origin: string;
  image: string;
};

export const BATTERY_BRANDS_INTRO = {
  eyebrow: "Premium Brands",
  headlineLines: ["Trusted battery brands"],
  headlineAccent: "we fit",
  subhead: "Trusted manufacturers, in stock, for every vehicle need.",
};

/**
 * Each entry is named after the battery shown on the label in its photo —
 * filenames match, so the two can't drift apart again.
 */
export const BATTERY_BRANDS: BatteryBrand[] = [
  {
    name: "Varta Blue Dynamic",
    tagline: "E24 · 12V 70Ah 630A",
    origin: "Germany",
    image: "varta-blue-dynamic-e24.webp",
  },
  {
    name: "Varta Silver Dynamic AGM",
    tagline: "E39 · 12V 70Ah 760A, start-stop ready",
    origin: "Germany",
    image: "varta-silver-dynamic-agm-e39.webp",
  },
  {
    name: "Varta Dynamic AGM",
    tagline: "A7 · 12V 70Ah 760A, 3x cycle life",
    origin: "Germany",
    image: "varta-dynamic-agm-a7.webp",
  },
  {
    name: "Bosch S4",
    tagline: "S4 032 · 12V 74Ah 680A",
    origin: "Germany",
    image: "bosch-s4-032.webp",
  },
  {
    name: "Amaron Hi Life Pro",
    tagline: "74Ah 690A, zero maintenance",
    origin: "India",
    image: "amaron-hi-life-pro.webp",
  },
  {
    name: "Energizer Max",
    tagline: "EA70L3 · premium AGM, climate proof",
    origin: "USA",
    image: "energizer-max-premium-agm.webp",
  },
  {
    name: "ACDelco",
    tagline: "N40LMF · maintenance-free car & truck",
    origin: "USA",
    image: "acdelco-maintenance-free-n40lmf.webp",
  },
  {
    name: "Solite",
    tagline: "Calcium premium battery",
    origin: "Korea",
    image: "solite-calcium-premium.webp",
  },
  {
    name: "Sebang",
    tagline: "SMF 105D31L · sealed calcium",
    origin: "Korea",
    image: "sebang-smf-105d31l.webp",
  },
  {
    name: "Hyundai Enercell",
    tagline: "Calcium MF battery",
    origin: "Korea",
    image: "hyundai-enercell.webp",
  },
  {
    name: "Eveready",
    tagline: "H9100 · maintenance-free",
    origin: "Local Market",
    image: "eveready-h9100.webp",
  },
  {
    name: "Powertech",
    tagline: "105D31L · 95Ah JIS, maintenance-free",
    origin: "Local Market",
    image: "powertech-105d31l.webp",
  },
  {
    name: "Volcán",
    tagline: "Maintenance-free battery",
    origin: "Local Market",
    image: "volcan-maintenance-free.webp",
  },
];

export const PROCESS_INTRO =
  "Whether you visit our workshop or use our mobile car battery replacement service, the process follows a consistent standard.";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    no: "01",
    icon: Gauge,
    title: "Load & Charging System Test",
    description:
      "We begin with a battery and charging system test using an electronic load tester connected directly to the battery terminals. This measures cold cranking amps (actual versus rated), internal resistance, and state of charge. We also test the alternator output voltage to confirm the charging system is functioning correctly — because a failing alternator will destroy a new battery within weeks.",
  },
  {
    no: "02",
    icon: Cpu,
    title: "ECU Battery Registration",
    description:
      "If replacement is confirmed, the procedure varies depending on whether the vehicle has a battery registration requirement. Many modern European vehicles, and some Asian models, require the new battery to be registered with the vehicle's ECU so the charging system adjusts its output profile accordingly. Skipping this step results in over-charging of the new unit and premature failure. We carry the diagnostic equipment to perform registration on applicable models.",
  },
  {
    no: "03",
    icon: Wrench,
    title: "Careful Removal & Installation",
    description:
      "The old battery is removed with attention to terminal sequence — always negative first on removal, positive first on installation — to avoid arcing or accidental short circuits. Terminal connections are inspected and cleaned if corrosion is present. The new battery is secured in its tray with terminals torqued appropriately.",
  },
  {
    no: "04",
    icon: BadgeCheck,
    title: "Post-Installation Verification",
    description:
      "Once installed, the system is re-tested to confirm voltage and charging output are within specification — so you leave knowing the fix held, not hoping it did.",
  },
];

export type IncludedItem = { title: string; description: string };

export const INCLUDED: IncludedItem[] = [
  {
    title: "Pre-replacement battery load test",
    description: "Measures actual CCA and compares it against the battery's rated specification to confirm failure.",
  },
  {
    title: "Alternator and charging system check",
    description: "Ensures the replacement battery will be charged correctly from the vehicle's electrical system.",
  },
  {
    title: "Battery type matching",
    description: "AGM, EFB, or flooded selected based on the vehicle's actual electrical specification, not assumption.",
  },
  {
    title: "ECU battery registration",
    description: "Carried out on all vehicles that require it to avoid over-charge failure of the new unit.",
  },
  {
    title: "Terminal cleaning and anti-corrosion treatment",
    description: "Battery terminal corrosion is cleaned and treated before the new connection is made.",
  },
  {
    title: "Post-installation voltage test",
    description: "Confirms the installed battery and charging system are working within operating parameters.",
  },
  {
    title: "Battery warranty documentation",
    description: "All replacement batteries come with a documented warranty, recorded on your service record.",
  },
];

export const WHY_US = {
  eyebrow: "Track Record",
  headlineLines: ["Why Our Battery Service"],
  headlineAccent: "Holds Up.",
  paragraphs: [
    "Replacing a car battery Dhaka drivers trust starts with getting the specification right. We do not carry a single shelf of generic units and fit the one that is closest in size. Our stock is organised by vehicle compatibility, battery chemistry type, and capacity tier. When you replace a car battery in Dhaka through our workshop, the unit that goes into your vehicle has been selected against your specific make, model, year, and — where relevant — factory option specification.",
    "Our technicians are trained on the ECU registration procedures for the major European brands that require them. This matters because these are among the most commonly owned premium vehicles in Dhaka, and incorrect battery replacement on them is a known source of avoidable repeat failures.",
    "Every battery we install comes with a manufacturer warranty, and we document the installation comprehensively. Transparent pricing means the quote given before installation is the amount on the invoice. We do not charge separately for the load test, the registration procedure, or the terminal service — these are part of the job, not add-ons. Turnaround at our workshop is typically 30 to 60 minutes depending on the vehicle. Our mobile car battery replacement service brings the same capability to your location when the vehicle cannot be started or driven.",
  ],
  registrationBrands: ["BMW", "Mercedes-Benz", "Audi", "Volkswagen", "Volvo", "Range Rover"],
};

export const WARNING_SIGNS: string[] = [
  "The engine cranks slowly before starting, especially on first start in the morning — one of the clearest indicators of a battery losing capacity.",
  "The battery warning light or check engine light is illuminated on the dashboard and the issue has not been diagnosed.",
  "The battery is more than two and a half to three years old and has not been load-tested recently.",
  "Electrical accessories such as windows, infotainment, or headlights behave unusually when the engine is under load.",
  "The vehicle needed a jump start, even once — a healthy battery in a properly functioning vehicle should not require jump starting under normal conditions.",
  "You notice a sulphur or rotten egg smell near the battery, which can indicate overcharging or an internal cell failure.",
  "The vehicle sat unused for more than three weeks during a hot or monsoon month — batteries self-discharge faster in heat and humidity and may not recover to full capacity.",
];

export type VehicleCategory = { label: string; brands: string[] };

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  { label: "Japanese", brands: ["Toyota", "Honda", "Nissan", "Mitsubishi", "Suzuki"] },
  { label: "Korean", brands: ["Hyundai", "Kia", "Genesis"] },
  {
    label: "European",
    brands: ["Mercedes-Benz", "BMW", "Audi", "Volkswagen", "Škoda", "Volvo", "Peugeot", "Renault"],
  },
  { label: "American", brands: ["Chevrolet", "Ford", "GMC", "Dodge"] },
  { label: "Luxury", brands: ["Lexus", "Porsche", "Land Rover", "Jaguar"] },
  { label: "Hybrid & Mild-Hybrid", brands: ["Toyota Prius", "Lexus Hybrid", "Plug-In Crossovers"] },
];

export const VEHICLE_TYPES_INTRO =
  "We carry out car battery replacement Dhaka-wide for all common vehicle types in the Bangladesh market — plus commercial light vehicles and diesel-powered pickups, accommodated with the high-capacity units these platforms require.";

export const BATTERY_FAQS: Faq[] = [
  {
    q: "How often should I replace the car battery in Dhaka?",
    a: "Given the heat, humidity and traffic in this city, we recommend having your battery load-tested at every service interval rather than waiting for a failure. As a general guide, batteries older than two and a half years in Dhaka should be on your watch list. Most last two to three years in Dhaka conditions, and the failure mode here tends to be sudden rather than gradual, so regular testing is worthwhile.",
  },
  {
    q: "Does battery type actually matter if the dimensions fit?",
    a: "Yes, significantly. Installing a conventional flooded battery in a vehicle that specifies AGM — common in stop-start equipped cars — will cause premature failure because the vehicle's charging system applies a different charging profile than a flooded battery can safely absorb over time. Always replace like-for-like in terms of chemistry type.",
  },
  {
    q: "What is mobile car battery replacement and how quickly can you reach me?",
    a: "Our mobile service brings a technician to your vehicle's location with the equipment and a stock of common battery sizes. For vehicles in Dhaka's main districts, our average arrival time is under 45 minutes, any hour of the day. The technician carries out the same test-and-replace process as the workshop, including any required ECU registration.",
  },
  {
    q: "Will my radio or navigation reset if you replace the battery?",
    a: "It depends on the vehicle. Many modern vehicles will reset certain memory functions including radio presets, window positions, and some navigation settings when power is interrupted. On vehicles with memory preservation protocols, we use a battery backup tool during the replacement to minimise this. We will advise you at the time of the job.",
  },
  {
    q: "What makes a battery the best replacement car battery for Dhaka?",
    a: "In practical terms, the best replacement for Dhaka is one that matches your vehicle's electrical specification exactly — correct chemistry type, adequate cold cranking amperage, and appropriate reserve capacity — while coming from a manufacturer whose products are rated for sustained high-temperature operation. We do not recommend on brand name alone; we look at the temperature durability rating and the warranty terms relative to regional conditions.",
  },
  {
    q: "Can I walk in for a battery replacement or do I need to book?",
    a: "Walk-ins are welcome. Battery replacement is one of the faster jobs we do, and we typically have capacity to accommodate same-day visitors. If you want to ensure a specific battery size or brand is in stock for your vehicle, calling ahead allows us to confirm availability before you make the trip.",
  },
];

export const BATTERY_CTA = {
  headline: "Book a Service or",
  headlineAccent: "Get in Touch.",
  hours: "24 hours a day, 7 days a week",
  body: "Walk-in customers are welcome at any hour, and advance bookings are available through WhatsApp or phone for customers who prefer a scheduled time. There is no high-pressure sales process here. You will speak to a technician, not a salesperson, and you will receive a clear explanation of what we find and what we recommend before any work proceeds.",
};
