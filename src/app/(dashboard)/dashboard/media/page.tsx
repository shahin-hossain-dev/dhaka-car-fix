"use client";

import { useRef } from "react";
import { toast } from "sonner";
import { ImageIcon, Loader2, Trash2, Copy, UploadCloud } from "lucide-react";
import { useMedia, useDeleteMedia } from "@/hooks/queries/use-media";
import { useUploadImage } from "@/hooks/queries/use-uploads";
import { useConfirmDialog } from "@/hooks/use-confirm-dialog";
import { HttpError } from "@/lib/api/client";
import type { MediaRecord } from "@/schemas/media";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function MediaCard({ media, onDelete, isDeleting }: {
  media: MediaRecord;
  onDelete: () => void;
  isDeleting: boolean;
}) {
  const copyUrl = async () => {
    await navigator.clipboard.writeText(media.url);
    toast.success("URL copied");
  };

  return (
    <div className="group overflow-hidden rounded-xl border border-line bg-paper shadow-sm">
      <div className="aspect-square w-full overflow-hidden bg-bone">
        {/* eslint-disable-next-line @next/next/no-img-element -- external Drive/local URLs, not optimizable */}
        <img src={media.url} alt={media.filename ?? ""} className="h-full w-full object-cover" />
      </div>
      <div className="space-y-2 p-3">
        <p className="truncate text-xs font-bold text-ink" title={media.filename ?? media.url}>
          {media.filename ?? media.url}
        </p>
        <p className="text-[11px] text-muted">{formatDate(media.createdAt)}</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={copyUrl}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line px-2 py-1.5 text-xs font-bold text-ink transition-colors hover:border-primary hover:text-primary"
          >
            <Copy size={11} /> Copy URL
          </button>
          <button
            type="button"
            onClick={onDelete}
            disabled={isDeleting}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-line px-2 py-1.5 text-xs font-bold text-muted transition-colors hover:border-primary hover:text-primary disabled:opacity-40"
          >
            <Trash2 size={11} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DashboardMediaPage() {
  const { data: media, isLoading, error } = useMedia();
  const deleteMedia = useDeleteMedia();
  const upload = useUploadImage();
  const inputRef = useRef<HTMLInputElement>(null);
  const { confirm, ConfirmDialog } = useConfirmDialog();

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
      onSuccess: () => toast.success("Image uploaded"),
      onError: (err) => {
        const message = err instanceof HttpError ? err.message : "Upload failed.";
        toast.error(message);
      },
    });
  };

  const handleDelete = async (item: MediaRecord) => {
    const confirmed = await confirm({
      title: "Delete this image?",
      description: "This cannot be undone.",
      confirmLabel: "Delete",
    });
    if (!confirmed) return;
    try {
      await deleteMedia.mutateAsync(item.id);
      toast.success("Image deleted");
    } catch {
      toast.error("Failed to delete image");
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-10">
      {ConfirmDialog}
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink">Media</h1>
          <p className="mt-1 text-sm text-muted">
            Every image uploaded across the dashboard — services, users and more.
          </p>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_TYPES.join(",")}
          className="hidden"
          onChange={(e) => {
            handleFile(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={upload.isPending}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-black tracking-[0.06em] text-ink uppercase transition-colors hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
        >
          {upload.isPending ? (
            <Loader2 size={14} className="animate-spin" strokeWidth={2.5} />
          ) : (
            <UploadCloud size={14} strokeWidth={2.5} />
          )}
          {upload.isPending ? "Uploading…" : "Upload Image"}
        </button>
      </div>

      {/* State: loading */}
      {isLoading && (
        <div className="flex items-center justify-center py-24">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-primary" />
        </div>
      )}

      {/* State: error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-primary">
          Failed to load media. Make sure the database is configured.
        </div>
      )}

      {/* State: empty */}
      {!isLoading && !error && media?.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line py-24 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-bone">
            <ImageIcon size={28} className="text-muted" />
          </div>
          <h2 className="mb-2 font-display text-lg font-black text-ink">No images yet</h2>
          <p className="mb-6 text-sm text-muted">Uploads made anywhere in the dashboard will show up here.</p>
        </div>
      )}

      {/* Media grid */}
      {!isLoading && !error && media && media.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {media.map((item) => (
            <MediaCard
              key={item.id}
              media={item}
              onDelete={() => handleDelete(item)}
              isDeleting={deleteMedia.isPending}
            />
          ))}
        </div>
      )}
    </div>
  );
}
