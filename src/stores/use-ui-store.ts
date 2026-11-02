import { create } from "zustand";

type UIState = {
  /** Public mobile menu. */
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;

  /** Dashboard sidebar (used in a later turn). */
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;

  /** Active homepage section, for nav highlighting. */
  activeSection: string;
  setActiveSection: (id: string) => void;
};

export const useUIStore = create<UIState>((set) => ({
  mobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  toggleMobileMenu: () => set((s) => ({ mobileMenuOpen: !s.mobileMenuOpen })),

  sidebarCollapsed: false,
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

  activeSection: "top",
  setActiveSection: (id) => set({ activeSection: id }),
}));
