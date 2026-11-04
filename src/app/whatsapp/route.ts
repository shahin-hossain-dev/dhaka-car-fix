import { NextResponse, type NextRequest } from "next/server";

// wa.me rate-limits crawlers (HTTP 429), which SEO audits report as broken
// links. Pages link here instead; this redirects humans to WhatsApp, and
// robots.ts keeps crawlers away from it.
const NUMBERS = {
  business: "8801676446077",
  developer: "8801676446077",
} as const;

export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const to = searchParams.get("to") === "developer" ? "developer" : "business";
  const target = new URL(`https://wa.me/${NUMBERS[to]}`);
  const text = searchParams.get("text");
  if (text) target.searchParams.set("text", text);
  return NextResponse.redirect(target, 302);
}
