"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { clientApi } from "@/lib/api/client";

export const MEDIA_KEY = ["media"];

/** List all uploaded media — dashboard use. */
export function useMedia() {
  return useQuery({ queryKey: MEDIA_KEY, queryFn: clientApi.media.list });
}

export function useDeleteMedia() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: clientApi.media.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: MEDIA_KEY }),
  });
}
