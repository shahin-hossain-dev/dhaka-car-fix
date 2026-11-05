"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  MessageCircle,
  Clock,
} from "lucide-react";
import { contactSchema, type ContactInput } from "@/schemas/contact";
import { SITE } from "@/lib/constants/site";
import { useSubmitContact } from "@/hooks/queries/use-contact";

const inputBase =
  "w-full rounded-[14px] border border-line bg-bone px-4 text-[15px] text-ink transition-colors placeholder:text-muted-light focus:border-primary focus:bg-paper focus:outline-none focus:ring-4 focus:ring-primary/14";
const labelBase = "mb-2 block text-[13.5px] font-semibold text-label";

export function ContactFormSection() {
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
    mutate(data, {
      onSuccess: () => reset(),
      onError: () =>
        toast.error("Couldn't send your message. Please try again or call us."),
    });
  };

  const showSuccess = isSuccess && isSubmitSuccessful;

  return (
    <section
      aria-labelledby="contact-form-heading"
      className="bg-bone py-12 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* Form / success card */}
          {showSuccess ? (
            <div className="border-tint-border bg-tint flex min-h-[460px] flex-col items-center justify-center rounded-[26px] border p-12 text-center">
              <CheckCircle2 className="text-primary h-16 w-16" aria-hidden />
              <h3 className="font-display text-ink mt-6 text-4xl tracking-tight">
                Message Sent!
              </h3>
              <p className="text-ink/80 mt-3 max-w-[420px]">
                Thanks for reaching out — we&apos;ll reply within a few hours.
                For anything urgent, call us right now.
              </p>
              <a
                href={SITE.contact.phoneHref}
                className="bg-ink text-paper mt-8 inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-bold tracking-[0.12em] uppercase transition-all hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                {SITE.contact.phone}
              </a>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="border-line-soft bg-paper relative rounded-[26px] border p-9 shadow-[0_2px_8px_rgba(15,23,42,0.04)] sm:p-11"
            >
              <span
                className="bg-primary absolute top-0 left-0 h-1 w-20"
                aria-hidden
              />
              <h3
                id="contact-form-heading"
                className="font-display text-ink mb-8 text-3xl tracking-wide"
              >
                Send Us a Message
              </h3>

              <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
                <Field label="Your Name" error={errors.name?.message}>
                  <input
                    type="text"
                    placeholder="Rahim Uddin"
                    autoComplete="name"
                    className={`${inputBase} h-13.5`}
                    aria-invalid={!!errors.name}
                    {...register("name")}
                  />
                </Field>
                <Field label="Phone (optional)" error={errors.phone?.message}>
                  <input
                    type="tel"
                    placeholder="+880 1712 345678"
                    autoComplete="tel"
                    className={`${inputBase} h-13.5`}
                    aria-invalid={!!errors.phone}
                    {...register("phone")}
                  />
                </Field>
                <Field
                  label="Email"
                  error={errors.email?.message}
                  className="sm:col-span-2"
                >
                  <input
                    type="email"
                    placeholder="you@email.com"
                    autoComplete="email"
                    className={`${inputBase} h-13.5`}
                    aria-invalid={!!errors.email}
                    {...register("email")}
                  />
                </Field>
              </div>

              <div className="mt-4">
                <Field label="Message" error={errors.message?.message}>
                  <textarea
                    rows={5}
                    placeholder="How can we help?"
                    className={`${inputBase} min-h-35 resize-y py-3.5`}
                    aria-invalid={!!errors.message}
                    {...register("message")}
                  />
                </Field>
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="bg-primary text-ink hover:bg-primary-hover mt-8 flex w-full items-center justify-center gap-3 rounded-2xl py-5 text-sm font-extrabold tracking-[0.15em] uppercase shadow-[0_10px_24px_-8px_rgba(0,194,160,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-10px_rgba(0,194,160,0.42)] disabled:opacity-70"
              >
                {isPending ? "Sending…" : "Send Message"}
                {!isPending && (
                  <ArrowRight
                    className="h-4 w-4"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                )}
              </button>
              <p className="text-muted mt-4.5 text-center text-xs">
                Need a service booked instead?{" "}
                <Link
                  href="/#contact"
                  className="text-primary font-bold underline underline-offset-4"
                >
                  Use the booking form →
                </Link>
              </p>
            </form>
          )}

          {/* Workshop info + map */}
          <div className="flex flex-col gap-5">
            <div className="border-primary bg-ink rounded-[20px] border-l-4 px-8 py-9">
              <p className="text-primary mb-5 text-[11px] font-bold tracking-[0.25em] uppercase">
                Workshop
              </p>
              <p className="text-paper text-[17px] font-semibold">
                {SITE.legalName.replace(" LLC", "")}
              </p>
              <p className="text-paper/70 mt-2 text-sm leading-relaxed">
                {SITE.address.district}
                <br />
                {SITE.address.city}, {SITE.address.country}
              </p>
              <div className="mt-6 flex items-start gap-2.5 border-t border-white/10 pt-5">
                <Clock
                  className="text-primary mt-0.5 h-4 w-4 shrink-0"
                  strokeWidth={2.5}
                  aria-hidden
                />
                <span className="text-paper/80 text-sm">
                  {SITE.hours.standard}
                  <br />
                  <span className="text-primary font-semibold">
                    {SITE.hours.emergency}
                  </span>
                </span>
              </div>
            </div>

            <div className="bg-ink grid grid-cols-1 gap-6 rounded-[20px] px-6 py-7 sm:grid-cols-2 sm:px-8">
              <ContactItem label="Call">
                <a
                  href={SITE.contact.phoneHref}
                  className="text-paper hover:text-primary flex items-center gap-2 font-bold"
                >
                  <Phone
                    className="text-primary h-3.5 w-3.5"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                  {SITE.contact.phone}
                </a>
              </ContactItem>
              <ContactItem label="WhatsApp">
                <a
                  href={SITE.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper hover:text-primary flex items-center gap-2 font-bold"
                >
                  <MessageCircle
                    className="h-3.5 w-3.5 text-[#25D366]"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                  {SITE.contact.whatsapp}
                </a>
              </ContactItem>
              <ContactItem label="Email" className="sm:col-span-2">
                <a
                  href={SITE.contact.emailHref}
                  className="text-paper hover:text-primary font-semibold break-all"
                >
                  {SITE.contact.email}
                </a>
              </ContactItem>
            </div>

            <div className="bg-ink relative overflow-hidden rounded-[20px] p-1.5">
              <iframe
                src={SITE.address.mapEmbed}
                title="Dhaka Car Fix workshop location"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-[260px] w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label>
        <span className={labelBase}>{label}</span>
        {children}
      </label>
      {error && (
        <p className="text-primary mt-1.5 text-xs" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactItem({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`text-[15px] ${className ?? ""}`}>
      <p className="text-paper/50 mb-2 text-[10px] font-bold tracking-[0.15em] uppercase">
        {label}
      </p>
      {children}
    </div>
  );
}
