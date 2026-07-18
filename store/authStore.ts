import * as SecureStore from "expo-secure-store";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  organizationId: string;
}

interface Auth {
  token: string | null;
  user: User | null;
  isHydrated: boolean; // Tracks if storage has finished loading
  setAuth: (token: string, user: User) => void;
  logout: () => void;
  setHydrated: (state: boolean) => void;
}

const secureStorage = {
  getItem: async (name: string) => await SecureStore.getItemAsync(name),
  setItem: async (name: string, value: string) =>
    await SecureStore.setItemAsync(name, value),
  removeItem: async (name: string) => await SecureStore.deleteItemAsync(name),
};

export const useAuthStore = create<Auth>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isHydrated: false, // Default to false on boot
      setAuth: (token, user) => set({ token, user }),
      logout: () => set({ token: null, user: null }),
      setHydrated: (state) => set({ isHydrated: state }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => secureStorage),
      // Automatically sets isHydrated to true when reading completes
      onRehydrateStorage: (state) => {
        return () => state.setHydrated(true);
      },
    },
  ),
);
