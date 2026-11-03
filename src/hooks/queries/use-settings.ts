"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { clientApi } from "@/lib/api/client";

const SETTINGS_KEY = ["settings"];

/** Current site settings (custom head/body/footer code) — dashboard use. */
export function useSiteSettings() {
  return useQuery({ queryKey: SETTINGS_KEY, queryFn: clientApi.settings.get });
}

export function useUpdateSiteSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: clientApi.settings.update,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: SETTINGS_KEY }),
  });
}
