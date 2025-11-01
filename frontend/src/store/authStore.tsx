import { create } from "zustand";
import axios from "axios";
export const useAuthStore = create((set) => {
  return {
    isSigningUp: false,
    isLoggingIn: false,
    isLoggingOut: false,
    user: null,
    isCheckingAuth: false,
    signup: async (credentials: string) => {
      set({ isSigningUp: true });
      try {
        const res = await axios.post("/api/auth/signup", credentials);
        set({ user: res.data, isSigningUp: false });
      } catch (error) {
        console.error(error);
        set({ isSigningUp: false, user: null });
      }
    },
  };
});
