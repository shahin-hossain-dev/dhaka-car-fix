"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { bookingSchema, type BookingInput } from "@/schemas/booking";
import { SITE } from "@/lib/constants/site";
import { buildBookingWhatsAppLink } from "@/lib/whatsapp";
import { useBookingDraftStore } from "@/stores/use-booking-draft-store";

const inputBase =
  "w-full rounded-2xl border border-line bg-bone px-4 text-[15px] text-ink transition-colors placeholder:text-muted-light focus:border-primary focus:bg-paper focus:outline-none focus:ring-4 focus:ring-primary/14";
const labelBase = "mb-2 block text-[13.5px] font-semibold text-label";

export function BookingForm() {
  const { draft, setDraft, clearDraft } = useBookingDraftStore();
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      carMakeModel: "",
      service: "",
      preferredDate: "",
      message: "",
    },
  });

  // Hydrate from the persisted draft after mount (avoids SSR mismatch).
  useEffect(() => {
    if (Object.keys(draft).length) reset({ ...draft } as BookingInput);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist edits so a returning visitor keeps their input.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/incompatible-library -- documented RHF watch-subscription pattern
    const sub = watch((value) => setDraft(value as Partial<BookingInput>));
    return () => sub.unsubscribe();
  }, [watch, setDraft]);

  const onSubmit = (data: BookingInput) => {
    window.open(
      buildBookingWhatsAppLink(data),
      "_blank",
      "noopener,noreferrer",
    );
    clearDraft();
    reset();
    setShowSuccess(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="on-dark bg-ink-deep bg-grid-lines relative overflow-hidden py-16 sm:py-24"
    >
      <div className="relative mx-auto w-[90%] max-w-[1320px] sm:w-full sm:px-8">
        <div className="mb-8 sm:mb-16 text-center">
          <h2
            id="contact-heading"
            className="text-paper text-[clamp(28px,4.4vw,46px)] leading-[1.12] font-medium tracking-[-0.02em]"
          >
            Schedule your <span className="text-primary">repair</span> in minutes
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* Form / success card */}
          {showSuccess ? (
            <div className="bg-primary flex min-h-[460px] flex-col items-center justify-center rounded-[28px] p-12 text-center">
              <CheckCircle2 className="text-ink h-16 w-16" aria-hidden />
              <h3 className="font-display text-ink mt-6 text-4xl tracking-tight">
                Almost Done!
              </h3>
              <p className="text-ink/80 mt-3 max-w-[420px]">
                We&apos;ve opened WhatsApp with your booking details — just hit
                send. For anything urgent, call us right now.
              </p>
              <a
                href={SITE.contact.phoneHref}
                className="bg-ink text-paper mt-8 inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-bold tracking-[0.12em] uppercase"
              >
                <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                {SITE.contact.phone}
              </a>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="bg-paper relative overflow-hidden rounded-[28px] p-7 shadow-[0_40px_70px_-40px_rgba(0,0,0,0.8)] sm:p-11"
            >
              <span
                className="bg-primary absolute inset-x-0 top-0 h-1.5"
                aria-hidden
              />
              <h3 className="text-ink mb-8 text-2xl font-medium tracking-tight sm:text-3xl">
                Request a Booking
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
                <Field label="Phone" error={errors.phone?.message}>
                  <input
                    type="tel"
                    placeholder="+880 1712 345678"
                    autoComplete="tel"
                    className={`${inputBase} h-13.5`}
                    aria-invalid={!!errors.phone}
                    {...register("phone")}
                  />
                </Field>
                <Field label="Email" error={errors.email?.message}>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    autoComplete="email"
                    className={`${inputBase} h-13.5`}
                    aria-invalid={!!errors.email}
                    {...register("email")}
                  />
                </Field>
                <Field
                  label="Car Make & Model"
                  error={errors.carMakeModel?.message}
                >
                  <input
                    type="text"
                    placeholder="BMW M3 — 2021"
                    className={`${inputBase} h-13.5`}
                    aria-invalid={!!errors.carMakeModel}
                    {...register("carMakeModel")}
                  />
                </Field>
                <Field label="Service Needed" error={errors.service?.message}>
                  <input
                    type="text"
                    placeholder="e.g. Battery replacement"
                    className={`${inputBase} h-13.5`}
                    aria-invalid={!!errors.service}
                    {...register("service")}
                  />
                </Field>
                <Field
                  label="Preferred Date"
                  error={errors.preferredDate?.message}
                >
                  <input
                    type="date"
                    className={`${inputBase} h-13.5`}
                    aria-invalid={!!errors.preferredDate}
                    {...register("preferredDate")}
                  />
                </Field>
              </div>

              <div className="mt-4">
                <Field
                  label="Message (optional)"
                  error={errors.message?.message}
                >
                  <textarea
                    rows={3}
                    placeholder="Anything we should know? Hotel pickup? Symptoms?"
                    className={`${inputBase} min-h-27.5 resize-y py-3`}
                    {...register("message")}
                  />
                </Field>
              </div>

              <button
                type="submit"
                className="bg-primary text-ink hover:bg-primary-hover mt-8 flex w-full items-center justify-center gap-3 rounded-full py-5 text-sm font-semibold tracking-[0.12em] uppercase shadow-[0_10px_24px_-8px_rgba(0,194,160,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-10px_rgba(0,194,160,0.42)]"
              >
                Confirm Booking
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden />
              </button>
              <p className="text-muted mt-4.5 text-center text-xs">
                Sends your details straight to us on WhatsApp.
              </p>
            </form>
          )}

          {/* Contact info */}
          <div className="flex flex-col gap-5">
            <div className="border-l-primary rounded-[28px] border-y border-r border-l-4 border-white/10 bg-white/5 px-8 py-9">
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
            </div>

            <div className="grid grid-cols-1 gap-6 rounded-[28px] border border-white/10 bg-white/5 px-6 py-7 sm:grid-cols-2 sm:px-8">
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
              <ContactItem label="Email">
                <a
                  href={SITE.contact.emailHref}
                  className="text-paper hover:text-primary font-semibold break-all"
                >
                  {SITE.contact.email}
                </a>
              </ContactItem>
              <ContactItem label="Hours">
                <span className="text-paper font-semibold">
                  {SITE.hours.standard}
                  <br />
                  <span className="text-primary">{SITE.hours.emergency}</span>
                </span>
              </ContactItem>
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
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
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
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="text-[15px]">
      <p className="text-paper/50 mb-2 text-[10px] font-bold tracking-[0.15em] uppercase">
        {label}
      </p>
      {children}
    </div>
  );
}
