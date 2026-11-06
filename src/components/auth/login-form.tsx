"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import { loginSchema, type LoginInput } from "@/schemas/auth";
import { useLogin } from "@/hooks/queries/use-auth";
import { Logo } from "@/components/shared/logo";
import { HttpError } from "@/lib/api/client";

const inputBase =
  "w-full border-0 border-b-2 border-white/15 bg-transparent py-3.5 text-[15px] text-paper outline-none transition-colors placeholder:text-paper/35 focus:border-secondary";
const labelBase =
  "mb-2 block text-[11px] font-bold tracking-[0.12em] text-paper/60 uppercase";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const redirectTo = searchParams.get("redirect") || "/dashboard";

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const { mutate, isPending } = useLogin();

  const onSubmit = (data: LoginInput) => {
    mutate(data, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["auth", "me"] });
        router.push(redirectTo);
        router.refresh();
      },
      onError: (err) => {
        const message =
          err instanceof HttpError
            ? err.message
            : "Something went wrong. Please try again.";
        setError("password", { message });
        toast.error(message);
      },
    });
  };

  return (
    <section className="on-dark bg-ink flex min-h-screen items-center justify-center px-6 py-20">
      <div className="w-full max-w-[420px]">
        <div className="mb-10 flex justify-center">
          <Logo tone="dark" />
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="relative bg-white/5 p-9 sm:p-10"
        >
          <span
            className="bg-primary absolute top-0 left-0 h-1 w-20"
            aria-hidden
          />
          <h1 className="font-display text-paper mb-1.5 text-3xl tracking-tight">
            Staff Login
          </h1>
          <p className="text-paper/60 mb-8 text-sm">
            Sign in to access the dashboard.
          </p>

          <div className="flex flex-col gap-5">
            <div>
              <label>
                <span className={labelBase}>Email</span>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="you@dhakacarfix.com"
                  className={inputBase}
                  aria-invalid={!!errors.email}
                  {...register("email")}
                />
              </label>
              {errors.email && (
                <p className="text-secondary mt-1.5 text-xs" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label>
                <span className={labelBase}>Password</span>
                <input
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className={inputBase}
                  aria-invalid={!!errors.password}
                  {...register("password")}
                />
              </label>
              {errors.password && (
                <p className="text-secondary mt-1.5 text-xs" role="alert">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="bg-primary text-ink hover:bg-primary-hover mt-8 flex w-full items-center justify-center gap-3 py-4 text-sm font-extrabold tracking-[0.15em] uppercase transition-all disabled:opacity-70"
          >
            {isPending ? "Signing in…" : "Sign In"}
            {!isPending && (
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden />
            )}
          </button>
        </form>

        <p className="text-paper/40 mt-6 text-center text-xs">
          <Link href="/" className="hover:text-paper/70">
            ← Back to the main site
          </Link>
        </p>
      </div>
    </section>
  );
}
