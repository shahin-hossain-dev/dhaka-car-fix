import { SignJWT, jwtVerify, type JWTPayload } from "jose";

export const AUTH_COOKIE = "crdxb_session";

const EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? "7d";

function getSecretKey(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not set");
  return new TextEncoder().encode(secret);
}

export type SessionUser = {
  id: string;
  email: string;
  role: string;
};

/** Sign a JWT for the given user. Edge-safe (jose only). */
export async function signToken(user: SessionUser): Promise<string> {
  return new SignJWT({ email: user.email, role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(EXPIRES_IN)
    .sign(getSecretKey());
}

/** Verify a JWT and return the session payload, or null if invalid. Edge-safe. */
export async function verifyToken(token: string): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify<
      JWTPayload & { email: string; role: string }
    >(token, getSecretKey());
    if (!payload.sub) return null;
    return { id: payload.sub, email: payload.email, role: payload.role };
  } catch {
    return null;
  }
}
