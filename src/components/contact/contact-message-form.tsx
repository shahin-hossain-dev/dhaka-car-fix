"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { contactSchema, type ContactInput } from "@/schemas/contact";
import { SITE } from "@/lib/constants/site";
import { useSubmitContact } from "@/hooks/queries/use-contact";
import { cn } from "@/lib/utils";
import { Container } from "@/components/landing/ui";

const input =
  "w-full rounded-2xl bg-paper px-5 text-sm text-ink ring-1 ring-black/5 transition placeholder:text-muted-light focus:outline-none focus:ring-2 focus:ring-primary";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="text-primary mt-1.5 pl-2 text-xs" role="alert">
      {message}
    </p>
  );
}

export function ContactMessageForm() {
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });
  const { mutate, isPending, isSuccess } = useSubmitContact();

  const onSubmit = (data: ContactInput) => {
    if (!consent) {
      setConsentError(true);
      return;
    }
    mutate(data, {
      onSuccess: () => {
        reset();
        setConsent(false);
      },
      onError: () => toast.error("Couldn't send your message. Please try again or call us."),
    });
  };

  const showSuccess = isSuccess && isSubmitSuccessful;

  return (
    <section aria-labelledby="contact-form-heading" className="bg-paper py-16 sm:py-24">
      <Container>
        <div className="bg-bone/70 grid gap-10 rounded-[32px] px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:px-16">
          <div>
            <h2
              id="contact-form-heading"
              className="text-ink text-[clamp(30px,3.6vw,44px)] leading-[1.1] font-medium tracking-[-0.03em]"
            >
              Drop us a <span className="text-primary">quick note</span>
            </h2>
            <div className="text-muted mt-6 flex max-w-[420px] flex-col gap-4 text-sm leading-relaxed">
              <p>Tell us what&apos;s going on and we&apos;ll get back to you by email or phone.</p>
              <p>
                Questions about a booking, a quote for a battery or repair, or fleet and corporate
                service? Our team reads every message.
              </p>
              <p>
                Stuck right now with a car that won&apos;t start? Don&apos;t wait for a reply —{" "}
                <a
                  href={SITE.contact.phoneHref}
                  className="text-ink hover:text-primary font-semibold underline underline-offset-4"
                >
                  call {SITE.contact.phone}
                </a>
                , we&apos;re available 24/7.
              </p>
            </div>
          </div>

          {showSuccess ? (
            <div className="bg-paper flex flex-col items-center justify-center rounded-3xl p-10 text-center">
              <CheckCircle2 className="text-primary h-14 w-14" aria-hidden />
              <h3 className="text-ink mt-5 text-2xl font-medium">Message sent</h3>
              <p className="text-muted mt-2 max-w-[360px] text-sm">
                Thanks for reaching out — we&apos;ll reply shortly. For anything urgent, call us
                right now.
              </p>
              <a
                href={SITE.contact.phoneHref}
                className="bg-ink-deep text-paper hover:bg-ink mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors"
              >
                <Phone className="h-4 w-4" strokeWidth={2.25} aria-hidden />
                {SITE.contact.phone}
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-3">
              <div>
                <label htmlFor="cf-name" className="sr-only">
                  Your name
                </label>
                <input
                  id="cf-name"
                  type="text"
                  placeholder="Your name*"
                  autoComplete="name"
                  className={cn(input, "h-13")}
                  aria-invalid={!!errors.name}
                  {...register("name")}
                />
                <FieldError message={errors.name?.message} />
              </div>
              <div>
                <label htmlFor="cf-email" className="sr-only">
                  Email
                </label>
                <input
                  id="cf-email"
                  type="email"
                  placeholder="you@email.com*"
                  autoComplete="email"
                  className={cn(input, "h-13")}
                  aria-invalid={!!errors.email}
                  {...register("email")}
                />
                <FieldError message={errors.email?.message} />
              </div>
              <div>
                <label htmlFor="cf-phone" className="sr-only">
                  Phone number (optional)
                </label>
                <input
                  id="cf-phone"
                  type="tel"
                  placeholder="Phone number (optional)"
                  autoComplete="tel"
                  className={cn(input, "h-13")}
                  aria-invalid={!!errors.phone}
                  {...register("phone")}
                />
                <FieldError message={errors.phone?.message} />
              </div>
              <div>
                <label htmlFor="cf-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="cf-message"
                  rows={5}
                  placeholder="Your car, location and what happened…*"
                  className={cn(input, "min-h-32 resize-y py-4")}
                  aria-invalid={!!errors.message}
                  {...register("message")}
                />
                <FieldError message={errors.message?.message} />
              </div>

              <label className="text-muted mt-2 flex cursor-pointer items-start gap-3 text-xs leading-relaxed">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    if (e.target.checked) setConsentError(false);
                  }}
                  className="accent-primary mt-0.5 h-4 w-4 shrink-0"
                  aria-invalid={consentError}
                />
                <span>
                  I agree to {SITE.name} using my name, email and message to reply to this
                  request.
                </span>
              </label>
              {consentError && (
                <p className="text-primary -mt-1 pl-7 text-xs" role="alert">
                  Please tick the box so we can reply to you.
                </p>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="group text-ink mt-4 inline-flex w-fit items-center gap-3 text-lg font-medium disabled:opacity-60"
              >
                <span className="bg-ink-deep text-paper group-hover:bg-primary group-hover:text-ink flex h-10 w-10 items-center justify-center rounded-full transition-colors">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
                    strokeWidth={2.25}
                    aria-hidden
                  />
                </span>
                {isPending ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
