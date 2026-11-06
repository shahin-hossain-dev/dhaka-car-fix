import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { SITE } from "@/lib/constants/site";
import { ABOUT } from "@/lib/constants/copy";
import { Container } from "@/components/landing/ui";

const PRINCIPLES = ["Diagnose properly", "Fix it once", "Charge fairly"];

export function AboutStorySection() {
  return (
    <section aria-labelledby="about-story-heading" className="bg-paper py-16 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Square photo shown whole so the logo in the shot isn't cropped */}
        <div className="relative">
          <div className="relative aspect-square overflow-hidden rounded-[28px] shadow-[0_40px_70px_-40px_rgba(6,29,38,0.6)]">
            <Image
              src="/images/shop/shop-2.webp"
              alt="Inside the Dhaka Car Fix workshop"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="bg-paper absolute -bottom-6 left-6 rounded-2xl px-5 py-4 shadow-[0_20px_40px_-20px_rgba(6,29,38,0.5)] ring-1 ring-black/5 sm:left-10">
            <p className="text-primary text-2xl leading-none font-semibold">
              Est. {SITE.stats.established}
            </p>
            <p className="text-muted mt-1 text-xs">Family-owned in {SITE.address.district}</p>
          </div>
        </div>

        <div>
          <h2
            id="about-story-heading"
            className="text-ink text-[clamp(32px,4.4vw,52px)] leading-[1.05] font-medium tracking-[-0.03em]"
          >
            How one bay grew into{" "}
            <span className="text-primary">a trusted workshop</span>
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {PRINCIPLES.map((p) => (
              <li
                key={p}
                className="bg-bone text-ink inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
              >
                <BadgeCheck className="text-primary h-4 w-4" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
          {ABOUT.body.map((para, i) => (
            <p key={i} className="text-muted mt-5 text-sm leading-relaxed sm:text-base">
              {para}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}
