"use client";

import Link from "next/link";
import { toast } from "sonner";
import {
  Plus, Pencil, Trash2, Globe, CheckCircle2, XCircle,
} from "lucide-react";
import { useServices, useDeleteService } from "@/hooks/queries/use-services";
import { useConfirmDialog } from "@/hooks/use-confirm-dialog";
import type { ServiceRecord } from "@/schemas/service";

export default function DashboardServicesPage() {
  const { data: services, isLoading, error } = useServices();
  const deleteService = useDeleteService();
  const { confirm, ConfirmDialog } = useConfirmDialog();

  const handleDelete = async (service: ServiceRecord) => {
    const confirmed = await confirm({
      title: `Delete "${service.title}"?`,
      description: "This cannot be undone.",
      confirmLabel: "Delete",
    });
    if (!confirmed) return;
    try {
      await deleteService.mutateAsync(service.id);
      toast.success("Service deleted");
    } catch {
      toast.error("Failed to delete service");
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-10">
      {ConfirmDialog}
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink">Services</h1>
          <p className="mt-1 text-sm text-muted">
            Manage your service pages — hero, sections, grids and FAQs.
          </p>
        </div>
        <Link
          href="/dashboard/services/new"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-black tracking-[0.06em] text-ink uppercase transition-colors hover:bg-primary-hover"
        >
          <Plus size={14} strokeWidth={2.5} />
          New Service
        </Link>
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
          Failed to load services. Make sure the database is configured.
        </div>
      )}

      {/* State: empty */}
      {!isLoading && !error && services?.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line py-24 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-bone">
            <Globe size={28} className="text-muted" />
          </div>
          <h2 className="mb-2 font-display text-lg font-black text-ink">No services yet</h2>
          <p className="mb-6 text-sm text-muted">Create your first service page to get started.</p>
          <Link
            href="/dashboard/services/new"
            className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-xs font-black tracking-[0.06em] text-paper uppercase hover:bg-primary hover:text-ink"
          >
            <Plus size={14} /> Create Service
          </Link>
        </div>
      )}

      {/* Services table */}
      {!isLoading && !error && services && services.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-line bg-paper shadow-sm">
          <table className="w-full min-w-[860px] text-sm">
            <thead>
              <tr className="border-b border-line bg-bone text-left">
                <th className="px-5 py-3.5 text-xs font-black tracking-[0.08em] text-muted uppercase">Service</th>
                <th className="px-5 py-3.5 text-xs font-black tracking-[0.08em] text-muted uppercase">Slug</th>
                <th className="px-5 py-3.5 text-xs font-black tracking-[0.08em] text-muted uppercase">Status</th>
                <th className="px-5 py-3.5 text-xs font-black tracking-[0.08em] text-muted uppercase">Sections</th>
                <th className="px-5 py-3.5 text-xs font-black tracking-[0.08em] text-muted uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {services.map((service) => {
                const sections = Array.isArray(service.sections) ? service.sections.length : 0;
                const grids = Array.isArray(service.grids) ? service.grids.length : 0;
                const faqs = Array.isArray(service.faqs) ? service.faqs.length : 0;
                return (
                  <tr key={service.id} className="group transition-colors hover:bg-bone/50">
                    <td className="px-5 py-4">
                      <div>
                        <p className="font-bold text-ink">{service.title}</p>
                        <p className="line-clamp-1 text-xs text-muted">{service.description}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <code className="rounded bg-bone px-1.5 py-0.5 text-xs text-muted">{service.slug}</code>
                    </td>
                    <td className="px-5 py-4">
                      {service.active ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-green-600">
                          <CheckCircle2 size={13} /> Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted">
                          <XCircle size={13} /> Inactive
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {sections > 0 && (
                          <span className="rounded-full bg-bone px-2 py-0.5 text-xs text-muted">
                            {sections} section{sections !== 1 ? "s" : ""}
                          </span>
                        )}
                        {grids > 0 && (
                          <span className="rounded-full bg-bone px-2 py-0.5 text-xs text-muted">
                            {grids} grid{grids !== 1 ? "s" : ""}
                          </span>
                        )}
                        {faqs > 0 && (
                          <span className="rounded-full bg-bone px-2 py-0.5 text-xs text-muted">
                            {faqs} FAQ{faqs !== 1 ? "s" : ""}
                          </span>
                        )}
                        {sections === 0 && grids === 0 && faqs === 0 && (
                          <span className="text-xs text-muted italic">No sections</span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/dashboard/services/${service.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs font-bold text-ink transition-colors hover:border-primary hover:text-primary"
                        >
                          <Pencil size={11} /> Edit
                        </Link>
                        <Link
                          href={`/services/${service.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs font-bold text-muted transition-colors hover:border-ink hover:text-ink"
                        >
                          <Globe size={11} /> View
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(service)}
                          disabled={deleteService.isPending}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs font-bold text-muted transition-colors hover:border-primary hover:text-primary disabled:opacity-40"
                        >
                          <Trash2 size={11} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
