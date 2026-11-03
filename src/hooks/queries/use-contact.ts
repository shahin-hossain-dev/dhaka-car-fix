"use client";

import { useMutation } from "@tanstack/react-query";
import { clientApi } from "@/lib/api/client";

/** Submit the contact form via POST /api/contact (reserved for /contact page). */
export function useSubmitContact() {
  return useMutation({
    mutationFn: clientApi.contact.submit,
  });
}
