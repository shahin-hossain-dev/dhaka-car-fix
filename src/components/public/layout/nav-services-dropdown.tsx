"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Clock, ShieldCheck, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useServices } from "@/hooks/queries/use-services";

/** Desktop "Services" nav item — numbered list of all services. */
export function NavServicesDropdown() {
  const [open, setOpen] = useState(false);
  // Viewport Y of the button bottom; the panel is fixed + centred on the page so
  // a wide panel never overflows when the button sits off-centre in the navbar.
  const [top, setTop] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const { data: services } = useServices();
  const active = pathname.startsWith("/services");
  const items = (services ?? []).filter((s) => s.active !== false);

  // Hover-intent: open on hover, close after a short grace period so moving
  // the pointer across the gap to the panel doesn't snap it shut.
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const measure = () => {
    // Anchor to the header's bottom edge so the panel sits flush under the navbar.
    const anchor = rootRef.current?.closest("header") ?? rootRef.current;
    if (anchor) setTop(anchor.getBoundingClientRect().bottom);
  };
  const openNow = () => {
    cancelClose();
    measure();
    setOpen(true);
  };
  const closeSoon = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };
  const close = () => {
    cancelClose();
    setOpen(false);
  };

  useEffect(() => cancelClose, []);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      const t = e.target as Node;
      if (rootRef.current?.contains(t) || panelRef.current?.contains(t)) return;
      setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, { passive: true });
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
    >
      <button
        type="button"
        onClick={() => {
          measure();
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-haspopup="true"
        className={cn(
          "hover:text-paper flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[14px] font-medium whitespace-nowrap transition-colors hover:bg-white/10",
          active || open ? "text-paper bg-white/12" : "text-paper/80",
        )}
      >
        Services
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            open && "rotate-180",
          )}
          strokeWidth={2.5}
          aria-hidden
        />
      </button>

      {open &&
        // Portalled to <body>: the navbar's backdrop-filter would otherwise become the
        // containing block for position:fixed and shift the panel.
        createPortal(
          // Full-screen panel: full viewport width, from the navbar down to the bottom edge.
          <div
            ref={panelRef}
            onMouseEnter={openNow}
            onMouseLeave={closeSoon}
            style={{ top, height: `calc(100dvh - ${top}px)` }}
            className="animate-dropdown-in fixed left-1/2 z-50 w-full"
          >
            <div className="bg-paper flex h-full flex-col overflow-hidden font-serif shadow-[0_40px_80px_-30px_rgba(6,29,38,0.55)]">
              {/* Header strip */}
              <div className="border-line bg-bone/40 flex shrink-0 items-center justify-between gap-4 border-b px-[max(1.5rem,calc((100%-1320px)/2))] py-3.5">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close services menu"
                    className="bg-primary/15 text-primary hover:bg-primary/25 flex h-6 w-6 items-center justify-center rounded-md transition-colors"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                  </button>
                  <Link
                    href="/services"
                    onClick={close}
                    className="text-ink hover:text-primary text-[11px] font-bold tracking-[0.2em] uppercase transition-colors"
                  >
                    All services
                  </Link>
                  <span className="text-muted text-xs italic">
                    ({items.length})
                  </span>
                </div>
                <div className="text-muted flex items-center gap-3 text-[11px] font-semibold tracking-[0.18em] uppercase">
                  <span className="flex items-center gap-1.5">
                    <Clock
                      className="text-primary h-3.5 w-3.5"
                      strokeWidth={2.5}
                      aria-hidden
                    />
                    24/7
                  </span>
                  <span
                    className="bg-muted/40 h-1 w-1 rounded-full"
                    aria-hidden
                  />
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck
                      className="text-primary h-3.5 w-3.5"
                      strokeWidth={2.5}
                      aria-hidden
                    />
                    Guaranteed
                  </span>
                </div>
              </div>

              {/* Numbered service list */}
              {items.length === 0 ? (
                <p className="text-muted px-8 py-8 text-sm">No services yet</p>
              ) : (
                <ul className="scrollbar-thin grid min-h-0 flex-1 auto-rows-min grid-cols-3 gap-x-10 overflow-y-auto px-[max(1.5rem,calc((100%-1320px)/2))] py-8 xl:grid-cols-4">
                  {items.map((s, i) => {
                    const isPage = pathname === `/services/${s.slug}`;
                    return (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          onClick={close}
                          aria-current={isPage ? "page" : undefined}
                          className="group flex items-center gap-3 py-3"
                        >
                          <span
                            className={cn(
                              "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10px] font-bold transition-colors",
                              isPage
                                ? "bg-primary text-paper"
                                : "bg-bone text-muted group-hover:bg-primary group-hover:text-paper",
                            )}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={cn(
                              "text-[15px] leading-snug transition-colors",
                              isPage
                                ? "text-primary"
                                : "text-ink/80 group-hover:text-primary",
                            )}
                          >
                            {s.title}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
