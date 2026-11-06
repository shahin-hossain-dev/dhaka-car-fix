import { Check } from "lucide-react";
import { VALUES } from "@/lib/constants/about";
import { Container } from "@/components/landing/ui";

/** Value cards styled like the contact page's method cards. */
export function AboutValuesGrid() {
  return (
    <section aria-labelledby="values-heading" className="bg-paper py-16 sm:py-24">
      <Container>
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <h2
            id="values-heading"
            className="text-ink text-[clamp(32px,4.6vw,54px)] leading-[1.05] font-medium tracking-[-0.03em]"
          >
            The values behind <span className="text-primary">every repair</span>
          </h2>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {VALUES.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="bg-bone/50 flex flex-col items-center rounded-[26px] px-6 py-9 text-center ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="relative mb-5">
                <Icon className="text-ink h-9 w-9" strokeWidth={1.5} aria-hidden />
                <span className="border-primary text-primary bg-paper absolute -top-2.5 -right-3.5 flex h-6 w-6 items-center justify-center rounded-full border-[1.5px]">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                </span>
              </span>
              <h3 className="text-ink text-base font-semibold">{title}</h3>
              <p className="text-muted mt-2 max-w-[300px] text-sm leading-relaxed">{description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
