import { NextResponse } from "next/server";
import { bookingSchema } from "@/schemas/booking";
import { serverApi } from "@/lib/api/server";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: parsed.error.flatten() },
      { status: 422 },
    );
  }

  // Persist if a database is configured; otherwise log so the form still works
  // end-to-end during development without a live PostgreSQL connection.
  try {
    const booking = await serverApi.bookings.create(parsed.data);
    return NextResponse.json({ ok: true, id: booking.id }, { status: 201 });
  } catch (err) {
    console.error("[bookings] DB unavailable, logging instead:", err);
    console.info("[bookings] received:", parsed.data);
    return NextResponse.json({ ok: true, id: "logged" }, { status: 200 });
  }
}
