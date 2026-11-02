import "server-only";
import { NextResponse } from "next/server";
import { getSession, type SessionUser } from "@/lib/auth";

/**
 * Route-handler guard for admin-only endpoints. Returns the session on
 * success, or a ready-to-return 401/403 response on failure — mirrors the
 * middleware check but lives at the route level since API routes shouldn't
 * rely solely on the middleware matcher for protection.
 */
export async function requireAdmin(): Promise<
  { session: SessionUser; error?: undefined } | { session?: undefined; error: NextResponse }
> {
  const session = await getSession();
  if (!session) {
    return { error: NextResponse.json({ message: "Unauthenticated" }, { status: 401 }) };
  }
  if (session.role !== "ADMIN") {
    return { error: NextResponse.json({ message: "Admins only" }, { status: 403 }) };
  }
  return { session };
}

/**
 * Route-handler guard for any authenticated dashboard user (ADMIN or STAFF).
 */
export async function requireAuth(): Promise<
  { session: SessionUser; error?: undefined } | { session?: undefined; error: NextResponse }
> {
  const session = await getSession();
  if (!session) {
    return { error: NextResponse.json({ message: "Unauthenticated" }, { status: 401 }) };
  }
  return { session };
}
