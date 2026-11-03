import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { requireAdmin } from "@/lib/api/guards";
import { createUserSchema } from "@/schemas/user";

const USER_SELECT = {
  id: true,
  name: true,
  email: true,
  image: true,
  role: true,
  createdAt: true,
} as const;

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const users = await prisma.user.findMany({
      select: USER_SELECT,
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(users);
  } catch (err) {
    console.error("[users] list", err);
    return NextResponse.json(
      { message: "Users are unavailable (database not configured)" },
      { status: 503 },
    );
  }
}

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = createUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: parsed.error.flatten() },
      { status: 422 },
    );
  }

  try {
    const existing = await prisma.user.findUnique({
      where: { email: parsed.data.email },
    });
    if (existing) {
      return NextResponse.json(
        { message: "A user with that email already exists" },
        { status: 409 },
      );
    }

    const user = await prisma.user.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        role: parsed.data.role,
        image: parsed.data.image || null,
        password: await hashPassword(parsed.data.password),
      },
      select: USER_SELECT,
    });

    return NextResponse.json(user, { status: 201 });
  } catch (err) {
    console.error("[users] create", err);
    return NextResponse.json(
      { message: "Unable to create user (database not configured)" },
      { status: 503 },
    );
  }
}
