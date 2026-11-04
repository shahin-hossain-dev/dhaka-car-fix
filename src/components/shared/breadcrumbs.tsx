import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { JsonLd } from "@/components/shared/json-ld";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export type Crumb = { name: string; path: string };

/**
 * Visible breadcrumb trail + matching schema.org BreadcrumbList JSON-LD.
 * Pass the trail *after* Home — Home is always prepended.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail: Crumb[] = [{ name: "Home", path: "/" }, ...items];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(trail)} />
      <nav aria-label="Breadcrumb" className="border-line bg-bone/40 border-b">
        <ol className="mx-auto flex max-w-[1440px] items-center gap-1.5 overflow-x-auto px-4 py-3 text-xs whitespace-nowrap sm:px-8 sm:text-sm">
          {trail.map((crumb, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={crumb.path} className="flex min-w-0 items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight className="text-muted/60 h-3.5 w-3.5 shrink-0" aria-hidden />
                )}
                {last ? (
                  <span aria-current="page" className="text-ink truncate font-medium">
                    {crumb.name}
                  </span>
                ) : (
                  <Link
                    href={crumb.path}
                    className="text-muted hover:text-primary flex items-center gap-1 transition-colors"
                  >
                    {i === 0 && <Home className="h-3.5 w-3.5" aria-hidden />}
                    {crumb.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
