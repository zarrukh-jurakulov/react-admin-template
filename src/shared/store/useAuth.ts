import { createStore } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  token: string | null;
  removeToken: () => void;
  setToken: (token: string) => void;
}

export const useAuth = createStore<AuthState>()(
  persist(
    (set) => ({
      token: null,
      removeToken: () => {
        useAuth.persist.clearStorage();
        set({ token: null });
      },
      setToken: (token: string) => set({ token }),
    }),
    {
      name: "auth-storage",
    }
  )
);
