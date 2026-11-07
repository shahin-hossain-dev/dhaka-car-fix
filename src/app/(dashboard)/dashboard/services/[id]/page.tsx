"use client";

import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { ServiceForm } from "@/components/dashboard/service-form";
import { useService, useCreateService, useUpdateService } from "@/hooks/queries/use-services";
import type { CreateServiceInput } from "@/schemas/service";

export default function ServiceEditorPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const isNew = id === "new";

  const { data: service, isLoading } = useService(isNew ? "" : (id ?? ""));
  const createService = useCreateService();
  const updateService = useUpdateService();

  const handleSubmit = async (data: CreateServiceInput) => {
    try {
      if (isNew) {
        const created = await createService.mutateAsync(data);
        toast.success("Service created!");
        router.push(`/dashboard/services/${created.id}`);
      } else {
        await updateService.mutateAsync({ id: id!, data });
        toast.success("Service saved!");
      }
    } catch (err: any) {
      toast.error(err?.message ?? "Failed to save service");
    }
  };

  const isPending = createService.isPending || updateService.isPending;

  // Loading state for edit mode
  if (!isNew && isLoading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-primary" />
      </div>
    );
  }

  // 404 for edit mode when service not found
  if (!isNew && !isLoading && !service) {
    return (
      <div className="mx-auto max-w-[1440px] px-6 py-10 text-center">
        <h1 className="font-display text-2xl font-black text-ink">Service not found</h1>
        <Link href="/dashboard/services" className="mt-4 inline-block text-sm text-primary underline">
          Back to Services
        </Link>
      </div>
    );
  }

  // Build defaultValues from existing record when editing
  const defaultValues = service
    ? {
        title: service.title,
        slug: service.slug,
        description: service.description,
        active: service.active,
        heroTitle: service.heroTitle ?? "",
        heroSubtitle: service.heroSubtitle ?? "",
        heroImage: service.heroImage ?? "",
        metaKeywords: service.metaKeywords ?? "",
        sections: Array.isArray(service.sections) ? service.sections : [],
        grids: Array.isArray(service.grids) ? service.grids : [],
        faqs: Array.isArray(service.faqs) ? service.faqs : [],
      }
    : undefined;

  return (
    <div className="mx-auto max-w-[1000px] px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/dashboard/services"
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.06em] text-muted uppercase transition-colors hover:text-ink"
        >
          <ArrowLeft size={13} /> Back to Services
        </Link>
        <h1 className="font-display text-3xl font-black tracking-tight text-ink">
          {isNew ? "New Service" : `Edit: ${service?.title}`}
        </h1>
        {!isNew && service && (
          <p className="mt-1 text-xs text-muted">
            Public URL:{" "}
            <a
              href={`/services/${service.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-2 hover:underline"
            >
              /services/{service.slug}
            </a>
          </p>
        )}
      </div>

      <ServiceForm
        key={service?.id ?? "new"}
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        isLoading={isPending}
        submitLabel={isNew ? "Create Service" : "Save Changes"}
      />
    </div>
  );
}
