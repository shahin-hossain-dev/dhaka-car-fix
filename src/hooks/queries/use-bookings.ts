"use client";

import { useMutation } from "@tanstack/react-query";
import { clientApi } from "@/lib/api/client";

/** Create a booking via POST /api/bookings. */
export function useCreateBooking() {
  return useMutation({
    mutationFn: clientApi.bookings.create,
  });
}
