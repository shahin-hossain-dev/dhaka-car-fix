"use client";

import { useState } from "react";
import { ArrowRight, Mail, Phone, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/constants/site";
import { FAQS } from "@/lib/constants/copy";
import { Container } from "./ui";

/**
 * FAQ rendered as a support chat: pick a question on the left, the thread on
 * the right shows it as the customer's message with our reply beneath.
 * Every answer stays in the DOM (inactive ones are `hidden`) so the text
 * remains crawlable.
 */
export function LandingFaq() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="on-dark bg-ink-deep bg-hex py-16 sm:py-24"
    >
      <Container>
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <h2
            id="faq-heading"
            className="text-paper text-[clamp(28px,4.4vw,46px)] leading-[1.12] font-medium tracking-[-0.02em]"
          >
            Answers to your <span className="text-primary">most common questions</span>
          </h2>
          <p className="text-paper/65 mt-4 text-sm sm:text-base">
            Everything you need to know about booking mobile battery replacement and car repair
            with {SITE.name}.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Question list */}
          <ul className="flex flex-col">
            {FAQS.map((faq, i) => {
              const isActive = i === active;
              return (
                <li key={faq.q} className="border-b border-white/12 first:border-t">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={isActive}
                    aria-controls={`faq-panel-${i}`}
                    className={cn(
                      "group flex w-full items-center gap-4 py-4 text-left text-sm transition-colors sm:text-[15px]",
                      isActive ? "text-primary" : "text-paper/85 hover:text-paper",
                    )}
                  >
                    <span className="flex-1 font-medium">{faq.q}</span>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-all duration-300",
                        isActive
                          ? "translate-x-0 opacity-100 max-lg:rotate-90"
                          : "opacity-40 lg:-translate-x-2 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-60",
                      )}
                      aria-hidden
                    />
                  </button>

                  {/* Mobile / tablet: answer drops in under its question (the chat panel is desktop-only). */}
                  {isActive && (
                    <p className="text-paper/75 px-2 pb-5 text-center text-sm leading-relaxed lg:hidden">
                      {faq.a}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Mobile / tablet contact row (replaces the chat panel footer). */}
          <div className="flex flex-col items-center gap-3 text-center lg:hidden">
            <p className="text-paper/70 text-xs font-medium">Still have questions?</p>
            <div className="flex flex-wrap justify-center gap-2">
              <a
                href={SITE.contact.emailHref}
                className="bg-paper text-ink hover:bg-bone inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden />
                Email support
              </a>
              <a
                href={SITE.contact.phoneHref}
                className="text-paper inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold transition-colors hover:bg-white/10"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden />
                {SITE.contact.phone}
              </a>
            </div>
          </div>

          {/* Chat panel — desktop only */}
          <div className="hidden overflow-hidden rounded-[28px] border border-white/12 bg-white/4 shadow-[0_40px_70px_-40px_rgba(0,0,0,0.8)] backdrop-blur-sm lg:block">
            <header className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="bg-primary text-ink relative flex h-11 w-11 items-center justify-center rounded-full">
                  <Wrench className="h-5 w-5" strokeWidth={2.25} aria-hidden />
                  <span className="border-ink-deep absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 bg-emerald-400" aria-hidden />
                </span>
                <div>
                  <p className="text-paper text-sm font-semibold">{SITE.name} support</p>
                  <p className="text-paper/55 text-[11px]">Online now · replies in seconds</p>
                </div>
              </div>
            </header>

            <div className="min-h-[300px] px-5 py-6 sm:px-6" aria-live="polite">
              {FAQS.map((faq, i) => (
                <div
                  key={faq.q}
                  id={`faq-panel-${i}`}
                  hidden={i !== active}
                  className="flex flex-col gap-5"
                >
                  <div className="flex justify-end">
                    <p className="bg-primary text-ink max-w-[85%] rounded-3xl rounded-br-md px-5 py-3 text-sm font-medium">
                      {faq.q}
                    </p>
                  </div>
                  <div className="flex items-end gap-3">
                    <span className="text-primary mb-1 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/8 sm:flex" aria-hidden>
                      <Wrench className="h-3.5 w-3.5" strokeWidth={2.25} />
                    </span>
                    <p className="text-paper/90 max-w-[92%] rounded-3xl rounded-bl-md bg-white/8 px-5 py-4 text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4 sm:px-6">
              <p className="text-paper/70 text-xs font-medium">Still have questions?</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={SITE.contact.emailHref}
                  className="bg-paper text-ink hover:bg-bone inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden />
                  Email support
                </a>
                <a
                  href={SITE.contact.phoneHref}
                  className="text-paper inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold transition-colors hover:bg-white/10"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden />
                  {SITE.contact.phone}
                </a>
              </div>
            </footer>
          </div>
        </div>
      </Container>
    </section>
  );
}
