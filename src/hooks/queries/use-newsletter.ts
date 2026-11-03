"use client";

import { useMutation } from "@tanstack/react-query";
import { clientApi } from "@/lib/api/client";

/** Subscribe to the newsletter via POST /api/newsletter. */
export function useSubscribeNewsletter() {
  return useMutation({
    mutationFn: clientApi.newsletter.subscribe,
  });
}
