"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useUsers, useDeleteUser } from "@/hooks/queries/use-users";
import { UserFormModal } from "@/components/dashboard/user-form-modal";
import { Modal } from "@/components/shared/modal";
import { HttpError } from "@/lib/api/client";
import { useMe } from "@/hooks/queries/use-auth";
import type { UserRecord } from "@/schemas/user";

export default function DashboardUsersPage() {
  const { data: users, isLoading, isError, error } = useUsers();
  const { data: me } = useMe();
  const deleteUser = useDeleteUser();

  const [formOpen, setFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserRecord | null>(null);
  const [deletingUser, setDeletingUser] = useState<UserRecord | null>(null);

  const openCreate = () => {
    setEditingUser(null);
    setFormOpen(true);
  };

  const openEdit = (user: UserRecord) => {
    setEditingUser(user);
    setFormOpen(true);
  };

  const confirmDelete = () => {
    if (!deletingUser) return;
    deleteUser.mutate(deletingUser.id, {
      onSuccess: () => {
        toast.success("User deleted");
        setDeletingUser(null);
      },
      onError: (err) => {
        const message = err instanceof HttpError ? err.message : "Something went wrong.";
        toast.error(message);
      },
    });
  };

  return (
    <div className="p-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-ink">Users</h1>
          <p className="mt-1 text-sm text-muted">Manage staff and admin accounts.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-xs font-bold tracking-[0.12em] text-ink uppercase transition-colors hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden />
          Add User
        </button>
      </div>

      {isLoading && <p className="text-sm text-muted">Loading users…</p>}

      {isError && (
        <p className="border border-line bg-bone p-4 text-sm text-muted">
          {error instanceof HttpError ? error.message : "Couldn't load users."}
        </p>
      )}

      {users && users.length === 0 && (
        <p className="border border-line bg-bone p-4 text-sm text-muted">No users yet.</p>
      )}

      {users && users.length > 0 && (
        <div className="overflow-x-auto border border-line">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-bone">
                <th className="px-5 py-3 text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
                  Name
                </th>
                <th className="px-5 py-3 text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
                  Email
                </th>
                <th className="px-5 py-3 text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
                  Role
                </th>
                <th className="px-5 py-3 text-right text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-line last:border-b-0">
                  <td className="px-5 py-3.5 font-semibold text-ink">
                    <div className="flex items-center gap-3">
                      {user.image ? (
                        // eslint-disable-next-line @next/next/no-img-element -- external Cloudinary URL
                        <img
                          src={user.image}
                          alt=""
                          className="h-8 w-8 flex-shrink-0 rounded-full object-cover"
                        />
                      ) : (
                        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center bg-bone text-xs font-bold text-muted">
                          {(user.name || user.email).charAt(0).toUpperCase()}
                        </span>
                      )}
                      {user.name || "—"}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-muted">{user.email}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`px-2.5 py-1 text-[11px] font-bold tracking-[0.08em] uppercase ${
                        user.role === "ADMIN"
                          ? "bg-primary text-ink"
                          : "bg-bone text-muted"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => openEdit(user)}
                        aria-label={`Edit ${user.email}`}
                        className="text-muted transition-colors hover:text-ink"
                      >
                        <Pencil className="h-4 w-4" strokeWidth={2} aria-hidden />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingUser(user)}
                        disabled={user.id === me?.id}
                        aria-label={`Delete ${user.email}`}
                        title={user.id === me?.id ? "You can't delete your own account" : undefined}
                        className="text-muted transition-colors hover:text-primary disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:text-muted"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <UserFormModal open={formOpen} onClose={() => setFormOpen(false)} user={editingUser} />

      <Modal
        open={!!deletingUser}
        onClose={() => setDeletingUser(null)}
        title="Delete User"
      >
        <p className="text-sm text-muted">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-ink">{deletingUser?.email}</span>? This
          can&apos;t be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setDeletingUser(null)}
            className="px-5 py-2.5 text-xs font-bold tracking-[0.1em] text-muted uppercase transition-colors hover:text-ink"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={confirmDelete}
            disabled={deleteUser.isPending}
            className="bg-primary px-5 py-2.5 text-xs font-bold tracking-[0.1em] text-ink uppercase transition-colors hover:bg-primary-hover disabled:opacity-70"
          >
            {deleteUser.isPending ? "Deleting…" : "Delete"}
          </button>
        </div>
      </Modal>
    </div>
  );
}
