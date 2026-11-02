import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { BookingInput } from "@/schemas/booking";

type BookingDraft = Partial<BookingInput>;

type BookingDraftState = {
  draft: BookingDraft;
  setDraft: (patch: BookingDraft) => void;
  clearDraft: () => void;
};

/**
 * Persists in-progress booking form input so a returning visitor doesn't
 * lose what they typed. Client/UI state only — never server data.
 */
export const useBookingDraftStore = create<BookingDraftState>()(
  persist(
    (set) => ({
      draft: {},
      setDraft: (patch) => set((s) => ({ draft: { ...s.draft, ...patch } })),
      clearDraft: () => set({ draft: {} }),
    }),
    { name: "crdxb-booking-draft" },
  ),
);
