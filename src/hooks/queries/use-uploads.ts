"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clientApi } from "@/lib/api/client";
import { MEDIA_KEY } from "./use-media";

/** Upload an image file to Cloudinary; resolves to its public URL string. */
export function useUploadImage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: clientApi.uploads.image,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: MEDIA_KEY }),
  });
}
