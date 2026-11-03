"use client";

import { Toaster } from "sonner";
import { QueryProvider } from "./query-provider";

/**
 * Single client-side provider wrapper mounted in the root layout.
 * Add future providers (theme, auth session) here.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      {children}
      <Toaster
        position="top-center"
        toastOptions={{
          style: { borderRadius: "0", fontWeight: 600 },
        }}
      />
    </QueryProvider>
  );
}
