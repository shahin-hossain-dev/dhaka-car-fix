import { cookies } from "next/headers";
import {
  AUTH_COOKIE,
  signToken,
  verifyToken,
  type SessionUser,
} from "@/lib/jwt";

export { AUTH_COOKIE, signToken, verifyToken };
export type { SessionUser };

/** Read and verify the session from the httpOnly cookie. */
export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(AUTH_COOKIE)?.value;
  if (!token) return null;
  return verifyToken(token);
}

/** Set the auth cookie (httpOnly). */
export async function setAuthCookie(token: string): Promise<void> {
  const store = await cookies();
  store.set(AUTH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

/** Clear the auth cookie. */
export async function clearAuthCookie(): Promise<void> {
  const store = await cookies();
  store.delete(AUTH_COOKIE);
}
