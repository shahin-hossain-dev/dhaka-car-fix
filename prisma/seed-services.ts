import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Additive service seed — inserts the catalog below in list order and never
 * touches a slug that already exists. Safe to re-run; images are added later
 * from the admin panel.
 */
const services = [
  {
    slug: "jump-start-car",
    title: "Jump Start Car",
    description:
      "Dead battery, no crank? A mobile van reaches you anywhere in Dubai, with an average arrival time under 45 minutes.",
  },
  {
    slug: "car-alternator-repair",
    title: "Car Alternator Repair",
    description:
      "Battery light on? We test the full charging circuit, then rebuild or replace on site.",
  },
  {
    slug: "car-fuel-pump-repair",
    title: "Car Fuel Pump Repair",
    description:
      "Sputtering, stalling and hard starts — fuel pressure tested and the pump fixed properly.",
  },
  {
    slug: "car-starter-motor-repair",
    title: "Car Starter Motor Repair",
    description:
      "Clicks but won't turn over? Starter motor and solenoid repair or replacement, same day.",
  },
  {
    slug: "radiator-repair-replacement",
    title: "Radiator Repair & Replacement",
    description:
      "Overheating in Dubai traffic — leak repair, coolant flush and full radiator swaps.",
  },
  {
    slug: "abs-system-repair",
    title: "ABS System Repair",
    description:
      "ABS warning traced to the exact sensor or module. Braking safety restored, not just reset.",
  },
  {
    slug: "car-detailing-service",
    title: "Car Detailing Service",
    description:
      "Interior deep clean, paint correction and ceramic coating built for the Gulf sun.",
  },
  {
    slug: "car-mechanic-service",
    title: "Car Mechanic Service",
    description:
      "Certified mechanics for every make and model — workshop visit or mobile call-out.",
  },
  {
    slug: "car-transmission-repair",
    title: "Car Transmission Repair",
    description:
      "Slipping gears and rough shifts — fluid service, clutch work and full rebuilds.",
  },
  {
    slug: "car-service-dubai",
    title: "Car Service Dubai",
    description:
      "Scheduled servicing to manufacturer spec, with genuine parts and no dealership markup.",
  },
  {
    slug: "auto-repair-shop",
    title: "Auto Repair Shop",
    description:
      "A fully equipped Al Khabaisi, Deira workshop — diagnostics through to major mechanical work.",
  },
  {
    slug: "vehicle-inspection-service",
    title: "Vehicle Inspection Service",
    description:
      "Annual registration and roadworthiness checks — brakes, tyres, lights and emissions — before you go for the RTA test.",
  },
];

async function main() {
  console.log(`Seeding ${services.length} services (additive)...`);

  // Stamp createdAt sequentially so the public list — ordered by createdAt asc —
  // keeps the catalog order above.
  const base = Date.now();
  let created = 0;
  let skipped = 0;

  for (const [i, service] of services.entries()) {
    const existing = await prisma.service.findUnique({
      where: { slug: service.slug },
      select: { id: true },
    });

    if (existing) {
      console.log(`  skip   ${service.slug} (already exists)`);
      skipped += 1;
      continue;
    }

    await prisma.service.create({
      data: {
        slug: service.slug,
        title: service.title,
        description: service.description,
        active: true,
        heroTitle: service.title,
        heroSubtitle: service.description,
        sections: [],
        grids: [],
        faqs: [],
        createdAt: new Date(base + i * 1000),
      },
    });

    console.log(`  create ${service.slug}`);
    created += 1;
  }

  console.log(`Done — ${created} created, ${skipped} skipped.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
