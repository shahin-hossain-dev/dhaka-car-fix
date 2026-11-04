"use client";

import { ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Faq } from "@/lib/constants/copy";

/**
 * Accordion list of Q&As — the recurring FAQ presentation, shared by the
 * homepage FAQ section and per-service pages.
 */
export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const items = faqs.map((faq, i) => ({ faq, value: `item-${i}` }));
  const columns = [
    items.filter((_, i) => i % 2 === 0),
    items.filter((_, i) => i % 2 === 1),
  ];

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="item-0"
      className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 sm:gap-5"
    >
      {columns.map((column, colIndex) => (
        <div key={colIndex} className="flex min-w-0 flex-col gap-3 sm:gap-5">
          {column.map(({ faq, value }) => (
            <AccordionItem
              key={value}
              value={value}
              className=""
            >
              <AccordionTrigger className="group">
                <span className="text-[15px] font-bold tracking-tight text-ink sm:text-base">{faq.q}</span>
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-bone text-primary transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-data-[state=open]:rotate-180 group-data-[state=open]:bg-primary group-data-[state=open]:text-ink"
                  aria-hidden
                >
                  <ChevronDown className="h-4 w-4" strokeWidth={2.5} />
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm leading-relaxed text-muted sm:text-[15px]">{faq.a}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </div>
      ))}
    </Accordion>
  );
}
