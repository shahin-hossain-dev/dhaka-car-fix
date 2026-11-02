import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminId = process.env.ADMIN_ID || "admin";
  const adminEmail =
    process.env.ADMIN_EMAIL || "admin@carbatteryfixingdubai.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "change-me";
  const adminName = process.env.ADMIN_NAME || "Admin User";

  console.log("Seeding database...");

  // 1. Seed admin user
  const hashedPassword = await bcrypt.hash(adminPassword, 10);
  const admin = await prisma.user.upsert({
    where: { id: adminId },
    update: {
      email: adminEmail,
      password: hashedPassword,
      role: "ADMIN",
      name: adminName,
    },
    create: {
      id: adminId,
      email: adminEmail,
      name: adminName,
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log(`Admin user seeded successfully:
- ID: ${admin.id}
- Email: ${admin.email}
- Name: ${admin.name}
- Role: ${admin.role}
- Password: ${adminPassword}`);

  if (process.env.SEED_ONLY === "user") return;

  // 2. Seed default services
  const services = [
    {
      slug: "ac-repair-gas-refill",
      title: "AC Repair & Gas Refill",
      description:
        "Stay cool in 45°C heat — diagnostics, regas, compressor work.",
    },
    {
      slug: "engine-diagnostics-repair",
      title: "Engine Diagnostics & Repair",
      description:
        "Dealer-grade scanners. Honest reads. Real fixes — not guesswork.",
    },
    {
      slug: "brake-service-inspection",
      title: "Brake Service & Inspection",
      description:
        "Pads, discs, calipers. Pedal-feel restored in under 90 minutes.",
    },
    {
      slug: "battery-replacement",
      title: "Battery Replacement",
      description:
        "Free testing. Premium AGM/EFB cells. Installed at your location.",
    },
    {
      slug: "tire-puncture-service",
      title: "Tire & Puncture Service",
      description:
        "Run-flat, performance, all-season. Wheel alignment with every fit.",
    },
    {
      slug: "oil-change-maintenance",
      title: "Oil Change & Maintenance",
      description:
        "ENOC, ADNOC, Shell, Castrol. Full-service plans from AED 149.",
    },
    {
      slug: "bodywork-paint",
      title: "Bodywork & Paint",
      description:
        "Dent repair, panel work, factory-match paint with insurance liaison.",
    },
    {
      slug: "pre-purchase-inspection",
      title: "Pre-Purchase Inspection",
      description:
        "120-point report before you buy. Avoid bad deals on the used market.",
    },
  ];

  console.log("Seeding services...");
  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {
        title: service.title,
        description: service.description,
        active: true,
      },
      create: {
        slug: service.slug,
        title: service.title,
        description: service.description,
        active: true,
        heroTitle: service.title,
        heroSubtitle: service.description,
        sections: [],
        grids: [],
        faqs: [],
      },
    });
  }

  console.log("Services seeded successfully.");

  // 3. Seed default blog posts
  const posts = [
    {
      slug: "5-signs-your-car-battery-is-dying",
      title:
        "5 Signs Your Car Battery Is Dying (Before It Leaves You Stranded)",
      excerpt:
        "Dubai's heat is brutal on car batteries. Here's how to spot the warning signs before you're stuck in a parking lot at 45°C.",
      category: "Maintenance Tips",
      content:
        "<p>Extreme heat shortens battery life faster than almost anything else — and Dubai has plenty of it. Here are five warning signs to watch for.</p><h2>1. Slow engine crank</h2><p>If the engine takes longer than usual to start, your battery is losing charge capacity.</p><h2>2. Dashboard warning light</h2><p>The battery icon on your dashboard is an early signal — don't ignore it.</p><h2>3. Dim headlights</h2><p>Headlights that look dimmer than usual, especially at idle, point to a weakening battery.</p><h2>4. Swollen battery case</h2><p>Heat can cause the case to bulge — a clear sign it needs replacing immediately.</p><h2>5. Age over 3 years</h2><p>In Dubai's climate, most batteries need replacing every 2–3 years regardless of symptoms.</p><p>Our team offers free battery testing and can replace it on the spot with premium AGM/EFB cells.</p>",
    },
    {
      slug: "why-your-ac-isnt-cold-enough",
      title: "Why Your Car AC Isn't Blowing Cold Enough — and How to Fix It",
      excerpt:
        "Weak AC in summer isn't just uncomfortable — it's often a sign of a bigger issue. Here's what's usually behind it.",
      category: "AC & Cooling",
      content:
        "<p>A weak AC system in the middle of a Dubai summer is more than an inconvenience — it usually means something needs attention.</p><h2>Low refrigerant</h2><p>The most common cause. A slow leak over time reduces cooling capacity gradually.</p><h2>Clogged cabin filter</h2><p>A dirty filter restricts airflow and forces the compressor to work harder for less cooling.</p><h2>Failing compressor</h2><p>If cooling has dropped suddenly rather than gradually, the compressor itself may be the issue.</p><p>Book a diagnostic and gas top-up with us — most AC issues are fixed same-day.</p>",
    },
    {
      slug: "pre-purchase-inspection-checklist",
      title: "Buying a Used Car in Dubai? Don't Skip This Inspection Checklist",
      excerpt:
        "A used car that looks perfect on the outside can hide expensive problems underneath. Here's what our inspectors check every time.",
      category: "Buying Guide",
      content:
        "<p>The used car market in Dubai moves fast, and it's easy to fall in love with a good price before checking what's underneath.</p><h2>Engine &amp; transmission</h2><p>Diagnostic scan for stored fault codes, plus a physical check for leaks and wear.</p><h2>Accident history</h2><p>Panel gaps, paint thickness readings and frame alignment reveal prior repairs.</p><h2>Suspension &amp; brakes</h2><p>Worn bushings and thin brake pads are common on higher-mileage imports.</p><p>Our 120-point pre-purchase inspection gives you a full report before you commit.</p>",
    },
  ];

  console.log("Seeding blog posts...");
  for (const post of posts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        category: post.category,
        content: post.content,
      },
      create: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        category: post.category,
        content: post.content,
        author: " Car Battery Fixing Dubai Team",
        published: true,
        publishedAt: new Date(),
      },
    });
  }

  console.log("Blog posts seeded successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
