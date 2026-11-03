import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { requireAdmin } from "@/lib/api/guards";
import { updateUserSchema } from "@/schemas/user";

const USER_SELECT = {
  id: true,
  name: true,
  email: true,
  image: true,
  role: true,
  createdAt: true,
} as const;

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { error } = await requireAdmin();
  if (error) return error;

  const { id } = await params;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = updateUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: parsed.error.flatten() },
      { status: 422 },
    );
  }

  try {
    const duplicate = await prisma.user.findFirst({
      where: { email: parsed.data.email, NOT: { id } },
    });
    if (duplicate) {
      return NextResponse.json(
        { message: "A user with that email already exists" },
        { status: 409 },
      );
    }

    const user = await prisma.user.update({
      where: { id },
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        role: parsed.data.role,
        image: parsed.data.image || null,
        ...(parsed.data.password ? { password: await hashPassword(parsed.data.password) } : {}),
      },
      select: USER_SELECT,
    });

    return NextResponse.json(user);
  } catch (err) {
    console.error("[users] update", err);
    return NextResponse.json(
      { message: "Unable to update user (database not configured)" },
      { status: 503 },
    );
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { error, session } = await requireAdmin();
  if (error) return error;

  const { id } = await params;

  if (session.id === id) {
    return NextResponse.json(
      { message: "You can't delete your own account while signed in" },
      { status: 400 },
    );
  }

  try {
    await prisma.user.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[users] delete", err);
    return NextResponse.json(
      { message: "Unable to delete user (database not configured)" },
      { status: 503 },
    );
  }
}
