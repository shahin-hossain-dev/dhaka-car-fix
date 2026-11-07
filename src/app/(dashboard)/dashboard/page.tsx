"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Wrench, Newspaper, CheckCircle2, FileEdit } from "lucide-react";
import { useServices } from "@/hooks/queries/use-services";
import { useBlogPosts } from "@/hooks/queries/use-blog";

function StatCard({
  icon: Icon,
  label,
  value,
  isLoading,
  href,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  isLoading: boolean;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-line bg-paper p-6 shadow-sm transition-colors hover:border-primary"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-bone text-ink transition-colors group-hover:bg-primary group-hover:text-ink">
          <Icon size={20} strokeWidth={2} aria-hidden />
        </span>
      </div>
      <p className="mt-5 font-display text-4xl font-black tracking-tight text-ink">
        {isLoading ? "—" : value}
      </p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </Link>
  );
}

export default function DashboardPage() {
  const { data: services, isLoading: servicesLoading } = useServices();
  const { data: posts, isLoading: postsLoading } = useBlogPosts();

  const totalServices = services?.length ?? 0;
  const activeServices = services?.filter((s) => s.active).length ?? 0;
  const totalPosts = posts?.length ?? 0;
  const publishedPosts = posts?.filter((p) => p.published).length ?? 0;

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-black tracking-tight text-ink">Overview</h1>
        <p className="mt-1 text-sm text-muted">A quick look at your services and blog content.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={Wrench}
          label="Total Services"
          value={totalServices}
          isLoading={servicesLoading}
          href="/dashboard/services"
        />
        <StatCard
          icon={CheckCircle2}
          label="Active Services"
          value={activeServices}
          isLoading={servicesLoading}
          href="/dashboard/services"
        />
        <StatCard
          icon={Newspaper}
          label="Total Blog Posts"
          value={totalPosts}
          isLoading={postsLoading}
          href="/dashboard/blog"
        />
        <StatCard
          icon={FileEdit}
          label="Published Posts"
          value={publishedPosts}
          isLoading={postsLoading}
          href="/dashboard/blog"
        />
      </div>
    </div>
  );
}
