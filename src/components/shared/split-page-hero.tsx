import Image from "next/image";
import { SITE } from "@/lib/constants/site";
import { Container, WaveNotch } from "@/components/landing/ui";
import { QuickLink } from "@/components/contact/contact-hero";

type Stat = { value: string; label: string };

type SplitPageHeroProps = {
  id: string;
  eyebrow?: string;
  title: React.ReactNode;
  accent?: React.ReactNode;
  subhead: React.ReactNode;
  image: string;
  imageAlt: string;
  stats?: Stat[];
  /** Skip Next image optimisation (CMS URLs outside the configured image domains). */
  unoptimized?: boolean;
  /** "md" shrinks the heading for long, sentence-style titles. */
  size?: "lg" | "md";
  /** On small screens, show the image above the title instead of below it. */
  imageFirstOnMobile?: boolean;
};

/** Split hero shared by inner pages (same layout as the About page). */
export function SplitPageHero({
  id,
  title,
  accent,
  subhead,
  image,
  imageAlt,
  stats,
  unoptimized,
  size = "lg",
  imageFirstOnMobile = false,
}: SplitPageHeroProps) {
  return (
    <section
      aria-labelledby={id}
      className={`overflow-hidden ${imageFirstOnMobile ? "bg-paper lg:bg-bone/50" : "bg-bone/50"} ${stats?.length ? "pb-16 sm:pb-24" : ""}`}
    >
      <div
        className={`grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 ${
          imageFirstOnMobile ? "pb-14 lg:pb-20" : "py-14 lg:py-20"
        }`}
      >
        <div className="mx-auto w-[90%] max-w-[600px] lg:mr-0 lg:ml-auto lg:w-full lg:pl-8">
          <h1
            id={id}
            className={`text-ink leading-[1.1] font-medium tracking-[-0.03em] ${
              size === "md" ? "text-[24px] sm:text-[clamp(28px,3.4vw,42px)]" : "text-[clamp(36px,5.4vw,64px)]"
            }`}
          >
            {title}
            {accent ? (
              <>
                {" "}
                <span className="text-primary">{accent}</span>
              </>
            ) : null}
          </h1>
          {subhead ? (
            <p className="text-muted mt-6 max-w-[500px] text-base leading-relaxed">{subhead}</p>
          ) : null}
          <div className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-4">
            <QuickLink href="/#contact">Book a service</QuickLink>
            <QuickLink href={SITE.contact.phoneHref}>{SITE.contact.phone}</QuickLink>
          </div>
        </div>

        <div className={`${
            imageFirstOnMobile
              ? "order-first w-full rounded-none lg:order-none lg:rounded-[28px] lg:shadow-[0_40px_70px_-40px_rgba(6,29,38,0.6)]"
              : "w-[90%] rounded-[28px] shadow-[0_40px_70px_-40px_rgba(6,29,38,0.6)]"
          } relative mx-auto aspect-4/3 overflow-hidden lg:mx-0 lg:aspect-auto lg:h-[460px] lg:w-full lg:rounded-r-none`}>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            unoptimized={unoptimized}
            sizes="(min-width: 1024px) 52vw, 90vw"
            className="object-cover"
          />
          {imageFirstOnMobile && (
            // Landing-hero style bottom: wave notch in the section colour + scroll mouse.
            <div className="lg:hidden" aria-hidden>
              <WaveNotch className="text-paper h-9 w-52 sm:h-11 sm:w-64" />
              <span className="border-primary absolute bottom-1.5 left-1/2 z-10 flex h-6 w-4 -translate-x-1/2 justify-center rounded-full border-2 pt-1 sm:bottom-2">
                <span className="animate-scroll-dot bg-primary h-1 w-0.5 rounded-full" />
              </span>
            </div>
          )}
        </div>
      </div>

      {stats?.length ? (
        <Container>
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-paper flex flex-col items-center rounded-[26px] px-4 py-8 text-center shadow-[0_18px_40px_-30px_rgba(6,29,38,0.45)] ring-1 ring-black/5"
              >
                <dd className="text-primary text-[clamp(30px,3.4vw,42px)] leading-none font-medium tracking-tight">
                  {stat.value}
                </dd>
                <dt className="text-muted mt-2.5 text-sm">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      ) : null}
    </section>
  );
}
