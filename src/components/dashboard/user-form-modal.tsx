"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Modal } from "@/components/shared/modal";
import { ImageUpload } from "@/components/shared/image-upload";
import { HttpError } from "@/lib/api/client";
import { useCreateUser, useUpdateUser } from "@/hooks/queries/use-users";
import {
  createUserSchema,
  updateUserSchema,
  type UserRecord,
  type CreateUserInput,
  type UpdateUserInput,
} from "@/schemas/user";

const inputBase =
  "w-full border-0 border-b-2 border-line bg-transparent py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-primary";
const labelBase = "mb-1.5 block text-[11px] font-bold tracking-[0.12em] text-muted uppercase";

type FormValues = CreateUserInput | UpdateUserInput;

export function UserFormModal({
  open,
  onClose,
  user,
}: {
  open: boolean;
  onClose: () => void;
  /** Present = edit mode; absent = create mode. */
  user?: UserRecord | null;
}) {
  const isEdit = !!user;
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(isEdit ? updateUserSchema : createUserSchema),
    defaultValues: { name: "", email: "", password: "", role: "STAFF", image: "" },
  });

  const image = useWatch({ control, name: "image" });

  useEffect(() => {
    if (!open) return;
    setShowPassword(false);
    reset(
      user
        ? { name: user.name ?? "", email: user.email, role: user.role, password: "", image: user.image ?? "" }
        : { name: "", email: "", password: "", role: "STAFF", image: "" },
    );
  }, [open, user, reset]);

  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const isPending = createUser.isPending || updateUser.isPending;

  const onSubmit = (data: FormValues) => {
    const onError = (err: unknown) => {
      const message = err instanceof HttpError ? err.message : "Something went wrong.";
      toast.error(message);
    };

    if (isEdit && user) {
      updateUser.mutate(
        { id: user.id, data: data as UpdateUserInput },
        {
          onSuccess: () => {
            toast.success("User updated");
            onClose();
          },
          onError,
        },
      );
    } else {
      createUser.mutate(data as CreateUserInput, {
        onSuccess: () => {
          toast.success("User created");
          onClose();
        },
        onError,
      });
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit User" : "Add User"}>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <ImageUpload
          value={image ?? ""}
          onChange={(url) => setValue("image", url, { shouldDirty: true })}
          label="Profile Photo"
        />

        <div>
          <label>
            <span className={labelBase}>Name</span>
            <input
              type="text"
              autoComplete="name"
              className={inputBase}
              aria-invalid={!!errors.name}
              {...register("name")}
            />
          </label>
          {errors.name && (
            <p className="mt-1.5 text-xs text-primary" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label>
            <span className={labelBase}>Email</span>
            <input
              type="email"
              autoComplete="email"
              className={inputBase}
              aria-invalid={!!errors.email}
              {...register("email")}
            />
          </label>
          {errors.email && (
            <p className="mt-1.5 text-xs text-primary" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label>
            <span className={labelBase}>Role</span>
            <select
              className={`${inputBase} cursor-pointer`}
              aria-invalid={!!errors.role}
              {...register("role")}
            >
              <option value="STAFF">Staff</option>
              <option value="ADMIN">Admin</option>
            </select>
          </label>
        </div>

        <div>
          <label htmlFor="user-password" className={labelBase}>
            {isEdit ? "New Password (leave blank to keep current)" : "Password"}
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder={isEdit ? "••••••••" : undefined}
              id="user-password"
              className={`${inputBase} pr-10`}
              aria-invalid={!!errors.password}
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute top-1/2 right-1 -translate-y-1/2 p-1.5 text-muted transition-colors hover:text-ink"
            >
              {showPassword ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1.5 text-xs text-primary" role="alert">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="mt-2 bg-primary py-3.5 text-sm font-extrabold tracking-[0.15em] text-ink uppercase transition-all hover:bg-primary-hover disabled:opacity-70"
        >
          {isPending ? "Saving…" : isEdit ? "Save Changes" : "Create User"}
        </button>
      </form>
    </Modal>
  );
}
