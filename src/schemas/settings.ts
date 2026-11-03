import { z } from "zod";

export const updateSiteSettingsSchema = z.object({
  headCode: z.string().optional().or(z.literal("")),
  bodyCode: z.string().optional().or(z.literal("")),
  footerCode: z.string().optional().or(z.literal("")),
});

export type UpdateSiteSettingsInput = z.infer<typeof updateSiteSettingsSchema>;

export type SiteSettingsRecord = {
  id: string;
  headCode: string | null;
  bodyCode: string | null;
  footerCode: string | null;
  updatedAt: string;
};
