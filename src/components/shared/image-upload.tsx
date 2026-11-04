"use client";

import { useRef } from "react";
import { toast } from "sonner";
import { ImagePlus, Loader2, X } from "lucide-react";
import { useUploadImage } from "@/hooks/queries/use-uploads";
import { HttpError } from "@/lib/api/client";

const MAX_SIZE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

/**
 * File picker + preview that uploads to Cloudinary on selection and
 * reports back the resulting URL string. Parent forms treat `value` as a
 * plain string field — this component is the only thing that knows uploads
 * happen at all.
 */
export function ImageUpload({
  value,
  onChange,
  label = "Image",
}: {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const upload = useUploadImage();

  const pickFile = () => inputRef.current?.click();

  const handleFile = (file: File | undefined) => {
    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      toast.error("Unsupported file type — use JPEG, PNG, WebP or GIF");
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      toast.error("File is too large — 5MB max");
      return;
    }

    upload.mutate(file, {
      onSuccess: (result) => onChange(result.url),
      onError: (err) => {
        const message = err instanceof HttpError ? err.message : "Upload failed.";
        toast.error(message);
      },
    });
  };

  return (
    <div>
      <span className="mb-1.5 block text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
        {label}
      </span>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(",")}
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={pickFile}
          disabled={upload.isPending}
          className="relative flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden border-2 border-dashed border-line bg-bone transition-colors hover:border-primary disabled:cursor-wait"
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element -- external Cloudinary URL, not a local/optimizable asset
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImagePlus className="h-6 w-6 text-muted" strokeWidth={1.5} aria-hidden />
          )}
          {upload.isPending && (
            <span className="absolute inset-0 flex items-center justify-center bg-ink/60">
              <Loader2 className="h-5 w-5 animate-spin text-paper" aria-hidden />
            </span>
          )}
        </button>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={pickFile}
              disabled={upload.isPending}
              className="text-left text-xs font-bold tracking-[0.08em] text-primary uppercase hover:underline disabled:opacity-60"
            >
              {upload.isPending ? "Uploading…" : value ? "Replace" : "Upload"}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="inline-flex items-center gap-1 text-left text-xs font-semibold text-muted uppercase hover:text-ink"
              >
                <X className="h-3 w-3" strokeWidth={2.5} aria-hidden />
                Remove
              </button>
            )}
          </div>
          <input
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="or paste an image URL…"
            className="block w-full rounded-lg border border-line bg-paper px-3 py-2 text-xs text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>
    </div>
  );
}
