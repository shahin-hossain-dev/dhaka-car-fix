"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/constants/site";

/**
 * Fixed WhatsApp button. Hidden while the #contact booking section is in the
 * viewport (the form is the better conversion path there).
 */
export function FloatingWhatsApp() {
  const [hidden, setHidden] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const target = document.getElementById("contact");
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setShowTooltip((v) => !v), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={cn(
        "fixed right-6 bottom-6 z-99 flex flex-col items-end gap-3 transition-all duration-300",
        hidden && "pointer-events-none translate-y-24 opacity-0",
      )}
    >
      <a
        href={SITE.contact.phoneHref}
        aria-label="Call us"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-blue-500 shadow-[0_10px_30px_rgba(59,130,246,0.5)] transition-transform duration-300 hover:scale-105"
      >
        <Phone className="h-6 w-6 text-paper" aria-hidden />
      </a>

      <div className="relative">
        <span
          role="status"
          className={cn(
            "absolute right-[calc(100%+12px)] bottom-2.5 w-max max-w-45 rounded-xl bg-ink px-3.5 py-2 text-xs font-semibold text-paper shadow-[0_10px_24px_-8px_rgba(15,23,42,0.4)] transition-all duration-300",
            showTooltip
              ? "translate-x-0 opacity-100"
              : "pointer-events-none translate-x-2 opacity-0",
          )}
        >
          Get a reply within 5 minutes
          <span
            className="absolute top-1/2 left-full h-2.5 w-2.5 -translate-y-1/2 -translate-x-1/2 rotate-45 bg-ink"
            aria-hidden
          />
        </span>

        <a
          href={SITE.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] shadow-[0_10px_30px_rgba(37,211,102,0.5)] transition-transform duration-300 animate-floaty hover:scale-105"
        >
          <MessageCircle className="h-6 w-6 text-paper" aria-hidden />
          <span
            className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-pulse-ring"
            aria-hidden
          />
        </a>
      </div>
    </div>
  );
}
