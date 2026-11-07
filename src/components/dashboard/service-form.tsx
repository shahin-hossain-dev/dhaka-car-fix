"use client";

import { useState, useCallback, useId, useMemo } from "react";
import { useForm, useFieldArray, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Plus, Trash2, ImageIcon, AlignLeft, AlignRight,
  ChevronDown, ChevronUp, ArrowUp, ArrowDown, GripVertical,
} from "lucide-react";
import { createServiceSchema, type CreateServiceInput } from "@/schemas/service";
import { RichTextEditor } from "./rich-text-editor";
import { useUploadImage } from "@/hooks/queries/use-uploads";
import { resolveLucideIcon } from "@/lib/lucide-icon";
import type { FieldErrors, UseFormRegister, UseFormSetValue, UseFormWatch } from "react-hook-form";

// ─── Helpers ───────────────────────────────────────────────────────────────
function uid() {
  return Math.random().toString(36).slice(2);
}

// ─── Shared field components ────────────────────────────────────────────────
function Label({ htmlFor, children }: { htmlFor?: string; children: React.ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-xs font-bold tracking-[0.06em] text-ink uppercase"
    >
      {children}
    </label>
  );
}

function Field({ label, htmlFor, children, error }: {
  label: string; htmlFor?: string; children: React.ReactNode; error?: string;
}) {
  return (
    <div>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error && <p className="mt-1 text-xs text-primary">{error}</p>}
    </div>
  );
}

function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`block w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary ${className ?? ""}`}
    />
  );
}

function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      rows={3}
      className={`block w-full resize-none rounded-lg border border-line bg-paper px-3 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary ${className ?? ""}`}
    />
  );
}

// ─── Image Upload ────────────────────────────────────────────────────────────
function ImageUpload({ value, onChange, label }: {
  value: string; onChange: (url: string) => void; label?: string;
}) {
  const upload = useUploadImage();
  const inputId = useId();

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const result = await upload.mutateAsync(file);
      onChange(result.url);
      toast.success("Image uploaded");
    } catch {
      toast.error("Image upload failed");
    }
    e.target.value = "";
  };

  return (
    <div className="space-y-2">
      {label && <Label htmlFor={inputId}>{label}</Label>}
      <div className="flex items-start gap-3">
        {/* Preview */}
        <div className="h-20 w-28 flex-shrink-0 overflow-hidden rounded-lg border border-line bg-bone">
          {value ? (
            <img src={value} alt="Preview" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center">
              <ImageIcon size={20} className="text-muted" />
            </div>
          )}
        </div>
        <div className="flex-1 space-y-2">
          <label
            htmlFor={inputId}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-bone px-3 py-2 text-xs font-bold text-ink transition-colors hover:border-primary hover:text-primary"
          >
            <ImageIcon size={13} />
            {upload.isPending ? "Uploading…" : "Choose Image"}
          </label>
          <input id={inputId} type="file" accept="image/*" onChange={handleFile} className="sr-only" />
          <Input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="or paste image URL"
            className="text-xs"
          />
        </div>
      </div>
    </div>
  );
}

// ─── Types shared across card components ─────────────────────────────────────
type FormHelpers = {
  register: UseFormRegister<CreateServiceInput>;
  watch: UseFormWatch<CreateServiceInput>;
  setValue: UseFormSetValue<CreateServiceInput>;
  errors: FieldErrors<CreateServiceInput>;
};

// ─── Section card ────────────────────────────────────────────────────────────
function SectionCard({ index, position, remove, moveUp, moveDown, canMoveUp, canMoveDown, register, watch, setValue, errors }: {
  index: number;
  position: number;
  remove: () => void;
  moveUp: () => void;
  moveDown: () => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
} & FormHelpers) {
  const [collapsed, setCollapsed] = useState(false);
  const imagePosition = watch(`sections.${index}.imagePosition`);
  const content = watch(`sections.${index}.content`) ?? "";

  return (
    <div className="rounded-xl border border-line bg-paper shadow-sm">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-line">
        <div className="flex flex-col">
          <button type="button" onClick={moveUp} disabled={!canMoveUp} className="text-muted hover:text-ink disabled:opacity-30">
            <ArrowUp size={12} />
          </button>
          <button type="button" onClick={moveDown} disabled={!canMoveDown} className="text-muted hover:text-ink disabled:opacity-30">
            <ArrowDown size={12} />
          </button>
        </div>
        <span className="flex-1 text-xs font-bold text-muted uppercase">Content Section {position + 1}</span>
        <button type="button" onClick={() => setCollapsed(!collapsed)} className="text-muted hover:text-ink">
          {collapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
        </button>
        <button type="button" onClick={remove} className="text-muted hover:text-primary">
          <Trash2 size={14} />
        </button>
      </div>

      {!collapsed && (
        <div className="space-y-4 p-4">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Section Title" error={(errors.sections as any)?.[index]?.title?.message}>
              <Input {...register(`sections.${index}.title`)} placeholder="e.g. Why Choose Us" />
            </Field>
            <Field label="Section Subtitle">
              <Input {...register(`sections.${index}.subtitle`)} placeholder="Optional subtitle" />
            </Field>
          </div>

          <Field label="Content">
            <RichTextEditor
              value={content}
              onChange={(html) => setValue(`sections.${index}.content`, html)}
              placeholder="Write section content here…"
            />
          </Field>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ImageUpload
              value={watch(`sections.${index}.image`) ?? ""}
              onChange={(url) => setValue(`sections.${index}.image`, url)}
              label="Section Image"
            />
            <Field label="Image Position">
              <div className="flex gap-2 pt-1">
                {(["LEFT", "RIGHT"] as const).map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => setValue(`sections.${index}.imagePosition`, pos)}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-lg border py-2.5 text-xs font-bold transition-colors ${
                      imagePosition === pos
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-line text-muted hover:border-ink hover:text-ink"
                    }`}
                  >
                    {pos === "LEFT" ? <AlignLeft size={13} /> : <AlignRight size={13} />}
                    Image {pos === "LEFT" ? "Left" : "Right"}
                  </button>
                ))}
              </div>
            </Field>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Grid block card ──────────────────────────────────────────────────────────
function GridCard({ index, position, remove, moveUp, moveDown, canMoveUp, canMoveDown, register, watch, setValue }: {
  index: number;
  position: number;
  remove: () => void;
  moveUp: () => void;
  moveDown: () => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
} & Omit<FormHelpers, "errors">) {
  const items = watch(`grids.${index}.items`) ?? [];
  const [collapsed, setCollapsed] = useState(false);

  const addItem = () => {
    setValue(`grids.${index}.items`, [
      ...items,
      { id: uid(), icon: "", title: "", description: "" },
    ]);
  };

  const removeItem = (i: number) => {
    setValue(`grids.${index}.items`, items.filter((_, idx) => idx !== i));
  };

  return (
    <div className="rounded-xl border border-line bg-paper shadow-sm">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-line">
        <div className="flex flex-col">
          <button type="button" onClick={moveUp} disabled={!canMoveUp} className="text-muted hover:text-ink disabled:opacity-30">
            <ArrowUp size={12} />
          </button>
          <button type="button" onClick={moveDown} disabled={!canMoveDown} className="text-muted hover:text-ink disabled:opacity-30">
            <ArrowDown size={12} />
          </button>
        </div>
        <span className="flex-1 text-xs font-bold text-muted uppercase">Grid Section {position + 1}</span>
        <button type="button" onClick={() => setCollapsed(!collapsed)} className="text-muted hover:text-ink">
          {collapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
        </button>
        <button type="button" onClick={remove} className="text-muted hover:text-primary">
          <Trash2 size={14} />
        </button>
      </div>

      {!collapsed && (
        <div className="space-y-4 p-4">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Grid Title">
              <Input {...register(`grids.${index}.title`)} placeholder="e.g. What's Included" />
            </Field>
            <Field label="Grid Subtitle">
              <Input {...register(`grids.${index}.subtitle`)} placeholder="Optional subtitle" />
            </Field>
          </div>

          <div className="space-y-3">
            {items.map((item, i) => {
              const LucideIconPreview = resolveLucideIcon(item.icon);
              return (
              <div key={item.id} className="flex items-start gap-2 rounded-lg border border-line bg-bone p-3">
                <div className="flex-1 grid grid-cols-3 gap-2">
                  <Field label="Icon (Lucide name or emoji)">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-paper">
                        {LucideIconPreview ? (
                          <LucideIconPreview size={16} className="text-primary" />
                        ) : (
                          <span className="text-xs text-muted">–</span>
                        )}
                      </div>
                      <Input
                        value={item.icon ?? ""}
                        onChange={(e) => {
                          const updated = [...items];
                          updated[i] = { ...updated[i], icon: e.target.value };
                          setValue(`grids.${index}.items`, updated);
                        }}
                        placeholder="e.g. Wrench or 🔧"
                      />
                    </div>
                    <a
                      href="https://lucide.dev/icons/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-[11px] font-bold text-primary hover:underline"
                    >
                      Browse Lucide icons ↗
                    </a>
                  </Field>
                  <Field label="Title">
                    <Input
                      value={item.title ?? ""}
                      onChange={(e) => {
                        const updated = [...items];
                        updated[i] = { ...updated[i], title: e.target.value };
                        setValue(`grids.${index}.items`, updated);
                      }}
                      placeholder="Feature title"
                    />
                  </Field>
                  <Field label="Description">
                    <Input
                      value={item.description ?? ""}
                      onChange={(e) => {
                        const updated = [...items];
                        updated[i] = { ...updated[i], description: e.target.value };
                        setValue(`grids.${index}.items`, updated);
                      }}
                      placeholder="Short description"
                    />
                  </Field>
                </div>
                <button type="button" onClick={() => removeItem(i)} className="mt-6 text-muted hover:text-primary">
                  <Trash2 size={13} />
                </button>
              </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={addItem}
            className="flex items-center gap-2 rounded-lg border border-dashed border-line px-3 py-2 text-xs font-bold text-muted transition-colors hover:border-primary hover:text-primary"
          >
            <Plus size={13} /> Add Grid Item
          </button>
        </div>
      )}
    </div>
  );
}

// ─── FAQ block card ───────────────────────────────────────────────────────────
function FaqCard({ index, remove, register, watch, setValue }: {
  index: number;
  remove: () => void;
} & Omit<FormHelpers, "errors">) {
  const items = watch(`faqs.${index}.items`) ?? [];
  const [collapsed, setCollapsed] = useState(false);

  const addItem = () => {
    setValue(`faqs.${index}.items`, [
      ...items,
      { id: uid(), question: "", answer: "" },
    ]);
  };

  const removeItem = (i: number) => {
    setValue(`faqs.${index}.items`, items.filter((_, idx) => idx !== i));
  };

  return (
    <div className="rounded-xl border border-line bg-paper shadow-sm">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-line">
        <GripVertical size={14} className="text-muted" />
        <span className="flex-1 text-xs font-bold text-muted uppercase">FAQ Section {index + 1}</span>
        <button type="button" onClick={() => setCollapsed(!collapsed)} className="text-muted hover:text-ink">
          {collapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
        </button>
        <button type="button" onClick={remove} className="text-muted hover:text-primary">
          <Trash2 size={14} />
        </button>
      </div>

      {!collapsed && (
        <div className="space-y-4 p-4">
          <div className="grid grid-cols-2 gap-3">
            <Field label="FAQ Section Title">
              <Input {...register(`faqs.${index}.title`)} placeholder="e.g. Frequently Asked Questions" />
            </Field>
            <Field label="FAQ Section Subtitle">
              <Input {...register(`faqs.${index}.subtitle`)} placeholder="Optional subtitle" />
            </Field>
          </div>

          <div className="space-y-3">
            {items.map((item, i) => (
              <div key={item.id} className="flex items-start gap-2 rounded-lg border border-line bg-bone p-3">
                <div className="flex-1 space-y-2">
                  <Field label={`Q${i + 1} Question`}>
                    <Input
                      value={item.question}
                      onChange={(e) => {
                        const updated = [...items];
                        updated[i] = { ...updated[i], question: e.target.value };
                        setValue(`faqs.${index}.items`, updated);
                      }}
                      placeholder="Enter question"
                    />
                  </Field>
                  <Field label="Answer">
                    <Textarea
                      value={item.answer}
                      onChange={(e) => {
                        const updated = [...items];
                        updated[i] = { ...updated[i], answer: e.target.value };
                        setValue(`faqs.${index}.items`, updated);
                      }}
                      placeholder="Enter answer"
                    />
                  </Field>
                </div>
                <button type="button" onClick={() => removeItem(i)} className="mt-6 text-muted hover:text-primary">
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addItem}
            className="flex items-center gap-2 rounded-lg border border-dashed border-line px-3 py-2 text-xs font-bold text-muted transition-colors hover:border-primary hover:text-primary"
          >
            <Plus size={13} /> Add FAQ Item
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Main form ────────────────────────────────────────────────────────────────
interface ServiceFormProps {
  defaultValues?: Partial<CreateServiceInput>;
  onSubmit: (data: CreateServiceInput) => void;
  isLoading?: boolean;
  submitLabel?: string;
}

export function ServiceForm({ defaultValues, onSubmit, isLoading, submitLabel = "Save Service" }: ServiceFormProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { register, handleSubmit, watch, setValue, control, formState: { errors } } = useForm<any>({
    resolver: zodResolver(createServiceSchema) as any,
    defaultValues: {
      title: "",
      slug: "",
      description: "",
      active: true,
      heroTitle: "",
      heroSubtitle: "",
      heroImage: "",
      metaKeywords: "",
      sections: [],
      grids: [],
      faqs: [],
      ...defaultValues,
    },
  });

  const { fields: sectionFields, append: addSection, remove: removeSection } =
    useFieldArray({ control, name: "sections" });
  const { fields: gridFields, append: addGrid, remove: removeGrid } =
    useFieldArray({ control, name: "grids" });
  const { fields: faqFields, append: addFaq, remove: removeFaq } =
    useFieldArray({ control, name: "faqs" });

  // Content sections and grid sections share one ordered sequence so admins can
  // interleave them freely (content → grid → content, several of one type in a row, etc).
  const watchedSections = useWatch({ control, name: "sections" }) ?? [];
  const watchedGrids = useWatch({ control, name: "grids" }) ?? [];

  const mergedBlocks = useMemo(() => {
    const items = [
      ...sectionFields.map((field, i) => ({
        kind: "section" as const,
        index: i,
        id: field.id,
        order: watchedSections[i]?.order ?? i,
      })),
      ...gridFields.map((field, i) => ({
        kind: "grid" as const,
        index: i,
        id: field.id,
        order: watchedGrids[i]?.order ?? (sectionFields.length + i),
      })),
    ];
    return items.sort((a, b) => a.order - b.order);
  }, [sectionFields, gridFields, watchedSections, watchedGrids]);

  const moveBlock = (position: number, direction: -1 | 1) => {
    const target = position + direction;
    if (target < 0 || target >= mergedBlocks.length) return;
    const reordered = [...mergedBlocks];
    [reordered[position], reordered[target]] = [reordered[target], reordered[position]];
    reordered.forEach((block, i) => {
      setValue(`${block.kind === "section" ? "sections" : "grids"}.${block.index}.order`, i);
    });
  };

  // Auto-slug from title on blur
  const title = watch("title");
  const autoSlug = useCallback(() => {
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    setValue("slug", slug);
  }, [title, setValue]);

  const formHelpers = { register, watch, setValue, errors } as unknown as FormHelpers;

  return (
    <form onSubmit={handleSubmit((data) => onSubmit(data as CreateServiceInput))} className="space-y-8">

      {/* ── 1. Basic details ─────────────────────────────────────────────── */}
      <section className="rounded-2xl border border-line bg-paper p-6 shadow-sm">
        <h2 className="mb-5 font-display text-sm font-black tracking-[0.08em] text-ink uppercase">
          Basic Details
        </h2>
        <div className="space-y-4">
          <Field label="Title" error={errors.title?.message as string | undefined}>
            <Input
              {...register("title")}
              onBlur={autoSlug}
              placeholder="e.g. AC Repair & Gas Refill"
            />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Slug (URL)" error={errors.slug?.message as string | undefined}>
              <Input {...register("slug")} placeholder="ac-repair-gas-refill" />
            </Field>
            <Field label="Status">
              <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-line bg-bone px-3 py-2.5">
                <input type="checkbox" {...register("active")} className="h-4 w-4 accent-primary" />
                <span className="text-sm font-medium text-ink">Active (visible on site)</span>
              </label>
            </Field>
          </div>
          <Field label="Short Description" error={errors.description?.message as string | undefined}>
            <Textarea
              {...register("description")}
              placeholder="One-line description shown in service listings…"
            />
          </Field>
          <Field label="Meta Keywords" error={errors.metaKeywords?.message as string | undefined}>
            <Input
              {...register("metaKeywords")}
              placeholder="e.g. ac repair dhaka, car ac gas refill, ac service"
            />
          </Field>
        </div>
      </section>

      {/* ── 2. Hero section ──────────────────────────────────────────────── */}
      <section className="rounded-2xl border border-line bg-paper p-6 shadow-sm">
        <h2 className="mb-5 font-display text-sm font-black tracking-[0.08em] text-ink uppercase">
          Hero Section
        </h2>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Hero Title">
              <Input {...register("heroTitle")} placeholder="Bold headline for the hero" />
            </Field>
            <Field label="Hero Subtitle">
              <Input {...register("heroSubtitle")} placeholder="Supporting tagline" />
            </Field>
          </div>
          <ImageUpload
            value={watch("heroImage") ?? ""}
            onChange={(url) => setValue("heroImage", url)}
            label="Hero Background Image"
          />
        </div>
      </section>

      {/* ── 3. Page sections (content + grid, freely orderable) ─────────── */}
      <section className="rounded-2xl border border-line bg-paper p-6 shadow-sm">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-sm font-black tracking-[0.08em] text-ink uppercase">
            Page Sections
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                addSection({
                  id: uid(), order: mergedBlocks.length,
                  title: "", subtitle: "", content: "", image: "", imagePosition: "LEFT",
                })
              }
              className="flex items-center gap-2 rounded-lg bg-ink px-3 py-2 text-xs font-bold text-paper transition-colors hover:bg-primary hover:text-ink"
            >
              <Plus size={13} /> Add Section
            </button>
            <button
              type="button"
              onClick={() => addGrid({ id: uid(), order: mergedBlocks.length, title: "", subtitle: "", items: [] })}
              className="flex items-center gap-2 rounded-lg bg-ink px-3 py-2 text-xs font-bold text-paper transition-colors hover:bg-primary hover:text-ink"
            >
              <Plus size={13} /> Add Grid Section
            </button>
          </div>
        </div>
        <div className="space-y-4">
          {mergedBlocks.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line py-10 text-center">
              <p className="text-sm text-muted">No sections yet. Click "Add Section" or "Add Grid Section" to start building.</p>
            </div>
          )}
          {mergedBlocks.map((block, position) =>
            block.kind === "section" ? (
              <SectionCard
                key={block.id}
                index={block.index}
                position={position}
                remove={() => removeSection(block.index)}
                moveUp={() => moveBlock(position, -1)}
                moveDown={() => moveBlock(position, 1)}
                canMoveUp={position > 0}
                canMoveDown={position < mergedBlocks.length - 1}
                {...formHelpers}
              />
            ) : (
              <GridCard
                key={block.id}
                index={block.index}
                position={position}
                remove={() => removeGrid(block.index)}
                moveUp={() => moveBlock(position, -1)}
                moveDown={() => moveBlock(position, 1)}
                canMoveUp={position > 0}
                canMoveDown={position < mergedBlocks.length - 1}
                {...formHelpers}
              />
            )
          )}
        </div>
      </section>

      {/* ── 5. FAQ sections ──────────────────────────────────────────────── */}
      <section className="rounded-2xl border border-line bg-paper p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-sm font-black tracking-[0.08em] text-ink uppercase">
            FAQ Sections
          </h2>
          <button
            type="button"
            onClick={() => addFaq({ id: uid(), title: "", subtitle: "", items: [] })}
            className="flex items-center gap-2 rounded-lg bg-ink px-3 py-2 text-xs font-bold text-paper transition-colors hover:bg-primary hover:text-ink"
          >
            <Plus size={13} /> Add FAQ Section
          </button>
        </div>
        <div className="space-y-4">
          {faqFields.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line py-10 text-center">
              <p className="text-sm text-muted">No FAQ sections yet. Click "Add FAQ Section" to begin.</p>
            </div>
          )}
          {faqFields.map((field, i) => (
            <FaqCard key={field.id} index={i} remove={() => removeFaq(i)} {...formHelpers} />
          ))}
        </div>
      </section>

      {/* ── Submit ───────────────────────────────────────────────────────── */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-primary px-6 py-3 text-sm font-black tracking-[0.06em] text-ink uppercase transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
