import { z } from "zod";

/** Shared booking schema — used by the form (client) and route handler (server). */
export const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z
    .string()
    .min(7, "Please enter a valid phone number")
    .regex(/^[+\d][\d\s()-]{6,}$/, "Please enter a valid phone number"),
  email: z.email("Please enter a valid email"),
  carMakeModel: z.string().min(2, "Tell us your car make & model"),
  service: z.string().trim().min(2, "Tell us which service you need").max(120),
  preferredDate: z.string().min(1, "Please pick a preferred date"),
  message: z.string().max(1000).optional().or(z.literal("")),
});

export type BookingInput = z.infer<typeof bookingSchema>;
