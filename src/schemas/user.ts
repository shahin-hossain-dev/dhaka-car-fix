import { z } from "zod";

export const userRoleSchema = z.enum(["ADMIN", "STAFF"]);

/** Image is always a plain URL string — file bytes never touch this schema. */
const imageField = z.union([z.string().url(), z.literal("")]).optional();

export const createUserSchema = z.object({
  name: z.string().min(2, "Please enter a name"),
  email: z.email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: userRoleSchema,
  image: imageField,
});

/** Password is optional on update — leave blank to keep the current one. */
export const updateUserSchema = z.object({
  name: z.string().min(2, "Please enter a name"),
  email: z.email("Please enter a valid email"),
  role: userRoleSchema,
  password: z
    .union([z.string().min(8, "Password must be at least 8 characters"), z.literal("")])
    .optional(),
  image: imageField,
});

export type UserRole = z.infer<typeof userRoleSchema>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;

/** Shape returned by the users API — password is never included. */
export type UserRecord = {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  role: UserRole;
  createdAt: string;
};
