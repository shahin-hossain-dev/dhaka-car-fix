import { NextResponse } from "next/server";
import { loginSchema } from "@/schemas/auth";
import { prisma } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import { signToken, setAuthCookie } from "@/lib/auth";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: parsed.error.flatten() },
      { status: 422 },
    );
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email },
    });
    if (!user || !(await verifyPassword(parsed.data.password, user.password))) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 },
      );
    }

    const token = await signToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });
    await setAuthCookie(token);

    return NextResponse.json({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });
  } catch (err) {
    console.error("[auth/login]", err);
    return NextResponse.json(
      { message: "Login is unavailable (database not configured)" },
      { status: 503 },
    );
  }
}
