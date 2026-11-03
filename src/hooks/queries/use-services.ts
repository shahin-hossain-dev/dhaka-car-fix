"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { clientApi } from "@/lib/api/client";
import type { UpdateServiceInput } from "@/schemas/service";

const SERVICES_KEY = ["services"];
const serviceKey = (id: string) => ["services", id];

/** List all services — dashboard use. */
export function useServices() {
  return useQuery({ queryKey: SERVICES_KEY, queryFn: clientApi.services.list });
}

/** Get a single service by ID. */
export function useService(id: string) {
  return useQuery({
    queryKey: serviceKey(id),
    queryFn: () => clientApi.services.get(id),
    enabled: !!id,
  });
}

export function useCreateService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: clientApi.services.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: SERVICES_KEY }),
  });
}

export function useUpdateService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateServiceInput }) =>
      clientApi.services.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: SERVICES_KEY });
      queryClient.invalidateQueries({ queryKey: serviceKey(id) });
    },
  });
}

export function useDeleteService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: clientApi.services.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: SERVICES_KEY }),
  });
}
