"use client";

import Link from "next/link";
import { ChevronsRight } from "lucide-react";
import { useServices } from "@/hooks/queries/use-services";

/** Placeholder rows shown while the shared services query resolves. */
const SKELETON_ROWS = 8;

/**
 * Footer "Our Services" list — every active service, no cap.
 *
 * Reads from the same ["services"] React Query key the navbar dropdown already
 * populates on every public page, so this adds no network request of its own —
 * it's a cache hit. Deliberately not falling back to the static SERVICES
 * catalog: that list has drifted from the database and several of its slugs no
 * longer resolve.
 */
export function FooterServices() {
  const { data, isPending } = useServices();

  if (isPending) {
    return (
      <ul className="flex flex-col gap-3" aria-hidden>
        {Array.from({ length: SKELETON_ROWS }).map((_, i) => (
          <li key={i} className="bg-paper/10 h-4 w-40 animate-pulse rounded" />
        ))}
      </ul>
    );
  }

  const services = (data ?? []).filter((s) => s.active !== false);
  if (services.length === 0) return null;

  return (
    <ul className="flex flex-col gap-3">
      {services.map((s) => (
        <li key={s.slug}>
          <Link
            href={`/services/${s.slug}`}
            className="text-paper/70 hover:text-paper inline-flex items-center gap-1.5 text-sm transition-colors"
          >
            <ChevronsRight
              className="text-primary h-3.5 w-3.5 shrink-0"
              strokeWidth={2.5}
              aria-hidden
            />
            {s.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
