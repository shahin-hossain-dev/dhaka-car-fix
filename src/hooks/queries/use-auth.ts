"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { clientApi } from "@/lib/api/client";

/** Log in via POST /api/auth/login — sets the httpOnly session cookie. */
export function useLogin() {
  return useMutation({
    mutationFn: clientApi.auth.login,
  });
}

/** Log out via POST /api/auth/logout — clears the session cookie. */
export function useLogout() {
  return useMutation({
    mutationFn: clientApi.auth.logout,
  });
}

/** Current signed-in session, for the dashboard nav. Null-safe on 401. */
export function useMe() {
  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: clientApi.auth.me,
    retry: false,
  });
}
