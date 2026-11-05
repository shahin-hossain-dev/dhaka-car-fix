import Image from "next/image";
import { CheckCircle2, Star } from "lucide-react";
import { SITE } from "@/lib/constants/site";
import { Container } from "./ui";

const STATS = [
  { label: "Repaired", value: SITE.stats.carsServiced.replace(",000", "K") },
  { label: "Rating", value: SITE.stats.rating, icon: Star },
  { label: "Client retention", value: "98%" },
];

const FEATURES = [
  {
    number: "01",
    title: "Tech-First Care",
    description:
      "Integrating AI-driven predictive diagnostics into every workshop-on-wheels.",
  },
  {
    number: "02",
    title: "Sustainable Standards",
    description:
      "Leading the shift toward eco-friendly mechanical waste management in Dhaka.",
  },
];

export function LandingVision() {
  return (
    <section
      aria-labelledby="our-vision-heading"
      className="on-dark bg-ink-deep bg-lattice relative overflow-hidden border-t border-white/8 py-20 sm:py-28"
    >
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <div className="relative aspect-4/5 overflow-hidden rounded-[32px] ring-1 ring-white/10 sm:aspect-square">
            <Image
              src="/images/shop/shop-2.webp"
              alt="Our vision for the future of mobile car care in Dhaka"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div
              className="from-ink-deep/90 absolute inset-0 bg-linear-to-t via-transparent to-transparent"
              aria-hidden
            />
            <span className="bg-ink-deep/70 text-paper absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2 text-xs font-medium backdrop-blur-md">
              <CheckCircle2 className="text-primary h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
              Dhaka&apos;s most trusted
            </span>
            <h3 className="text-paper absolute bottom-6 left-6 max-w-[75%] text-2xl leading-[1.1] font-medium tracking-tight sm:text-3xl">
              Premium automotive care perfected
            </h3>
          </div>

          <ul className="absolute top-8 -right-3 flex flex-col gap-2 sm:-right-5">
            {STATS.map((stat) => (
              <li
                key={stat.label}
                className="bg-primary text-ink inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap shadow-[0_14px_26px_-12px_rgba(0,194,160,0.8)]"
              >
                {stat.icon && (
                  <stat.icon className="h-3 w-3" strokeWidth={2.5} fill="currentColor" aria-hidden />
                )}
                {stat.value} {stat.label}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2
            id="our-vision-heading"
            className="text-paper text-[clamp(28px,4.2vw,46px)] leading-[1.12] font-medium tracking-[-0.02em]"
          >
            Driving the next generation of{" "}
            <span className="text-primary">car care in Bangladesh</span>
          </h2>

          <p className="text-paper/70 mt-5 max-w-[560px] text-sm leading-relaxed sm:text-base">
            Our vision is to become Dhaka&apos;s most trusted and technologically integrated{" "}
            <span className="text-paper font-semibold">mobile automotive service</span>,
            transforming the way drivers maintain their vehicles. We aren&apos;t just fixing cars;
            we are engineering a future where vehicle maintenance is invisible, predictive, and
            100% stress-free.
          </p>

          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <li
                key={feature.number}
                className="flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-5"
              >
                <span className="bg-primary text-ink flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold">
                  {feature.number}
                </span>
                <div>
                  <h3 className="text-paper text-sm font-semibold">{feature.title}</h3>
                  <p className="text-paper/65 mt-1 text-[13px] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
