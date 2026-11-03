import { z } from "zod";

/** Generic contact form schema (reserved for the future /contact page). */
export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email"),
  phone: z.string().min(7, "Please enter a valid phone number").optional().or(z.literal("")),
  message: z.string().min(5, "Please enter a message").max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;
