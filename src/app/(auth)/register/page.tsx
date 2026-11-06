import type { Metadata } from "next";
import { ComingSoon } from "@/components/shared/coming-soon";

export const metadata: Metadata = {
  title: "Register",
  robots: { index: false },
};

export default function RegisterPage() {
  return (
    <ComingSoon
      title="Staff Register"
      note="Account registration ships with the dashboard."
      tone="dark"
    />
  );
}
