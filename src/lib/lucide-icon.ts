import { icons, type LucideIcon } from "lucide-react";

/** Resolves a Lucide icon PascalCase name (e.g. "SquareChartGantt") to its component, or null if it isn't one. */
export function resolveLucideIcon(name: string | undefined | null): LucideIcon | null {
  if (!name) return null;
  return icons[name.trim() as keyof typeof icons] ?? null;
}
