"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Code2 } from "lucide-react";
import { useSiteSettings, useUpdateSiteSettings } from "@/hooks/queries/use-settings";
import { updateSiteSettingsSchema, type UpdateSiteSettingsInput } from "@/schemas/settings";

function CodeField({
  label,
  hint,
  placeholder,
  register,
  error,
}: {
  label: string;
  hint: string;
  placeholder: string;
  register: ReturnType<typeof useForm<UpdateSiteSettingsInput>>["register"];
  error?: string;
}) {
  const name = label.toLowerCase().includes("head")
    ? "headCode"
    : label.toLowerCase().includes("footer")
      ? "footerCode"
      : "bodyCode";

  return (
    <div>
      <label className="mb-1.5 block text-xs font-bold tracking-[0.06em] text-ink uppercase">
        {label}
      </label>
      <p className="mb-2 text-xs text-muted">{hint}</p>
      <textarea
        {...register(name as "headCode" | "bodyCode" | "footerCode")}
        rows={8}
        spellCheck={false}
        placeholder={placeholder}
        className="block w-full resize-y rounded-lg border border-line bg-paper px-3 py-2.5 font-mono text-xs text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      />
      {error && <p className="mt-1 text-xs text-primary">{error}</p>}
    </div>
  );
}

export default function DashboardSettingsPage() {
  const { data: settings, isLoading } = useSiteSettings();
  const updateSettings = useUpdateSiteSettings();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<UpdateSiteSettingsInput>({
    resolver: zodResolver(updateSiteSettingsSchema),
    defaultValues: { headCode: "", bodyCode: "", footerCode: "" },
  });

  useEffect(() => {
    if (settings) {
      reset({
        headCode: settings.headCode ?? "",
        bodyCode: settings.bodyCode ?? "",
        footerCode: settings.footerCode ?? "",
      });
    }
  }, [settings, reset]);

  const onSubmit = handleSubmit(async (data) => {
    try {
      await updateSettings.mutateAsync(data);
      toast.success("Settings saved");
    } catch {
      toast.error("Failed to save settings");
    }
  });

  return (
    <div className="mx-auto max-w-[860px] px-6 py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-black tracking-tight text-ink">Settings</h1>
        <p className="mt-1 text-sm text-muted">Profile & password settings ship with the dashboard.</p>
      </div>

      <section className="rounded-2xl border border-line bg-paper p-6 shadow-sm">
        <div className="mb-5 flex items-start gap-3">
          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-bone text-ink">
            <Code2 size={16} aria-hidden />
          </span>
          <div>
            <h2 className="font-display text-sm font-black tracking-[0.08em] text-ink uppercase">
              Custom Code
            </h2>
            <p className="mt-0.5 text-xs text-muted">
              Paste raw HTML or scripts (analytics, pixels, verification tags) to inject into the
              live site. Runs on every page — double-check anything you paste here.
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-primary" />
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-6">
            <CodeField
              label="Head Code"
              hint="Injected at the end of <head> — e.g. site verification tags, analytics."
              placeholder={'<meta name="google-site-verification" content="…" />'}
              register={register}
              error={errors.headCode?.message}
            />
            <CodeField
              label="Body Code (top)"
              hint="Injected right after <body> opens — e.g. GTM noscript tag."
              placeholder={"<!-- Google Tag Manager (noscript) -->"}
              register={register}
              error={errors.bodyCode?.message}
            />
            <CodeField
              label="Footer Code"
              hint="Injected just before </body> closes — e.g. chat widgets, tracking pixels."
              placeholder={"<script>console.log('loaded')</script>"}
              register={register}
              error={errors.footerCode?.message}
            />

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={updateSettings.isPending}
                className="rounded-lg bg-primary px-6 py-3 text-sm font-black tracking-[0.06em] text-ink uppercase transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                {updateSettings.isPending ? "Saving…" : "Save Changes"}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
