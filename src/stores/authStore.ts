import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User } from "../interfaces/IUser";
import { authService } from "../services/auth.service";
import { SignInInput } from "aws-amplify/auth";
import { syncUserWithDb } from "../services/user-sync.service";
import { logger } from "../utils/logger";
import { AuthState } from "@/interfaces/IAuth";

let checkAuthInFlight: Promise<void> | null = null;

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      loading: true,
      checked: false,

      setUser: (user) => set({ user }),
      setLoading: (loading) => set({ loading }),
      setChecked: (checked) => set({ checked }),

      checkAuth: async () => {
        const { checked } = get();
        if (checked) return;

        if (checkAuthInFlight) {
          await checkAuthInFlight;
          return;
        }

        checkAuthInFlight = (async () => {
          set({ loading: true });

          if (typeof window === "undefined") {
            set({ loading: false, checked: true });
            return;
          }

          try {
            if (!authService.isAuthenticated()) {
              set({ user: null, loading: false, checked: true });
              return;
            }

            const token = authService.getToken();
            if (token && authService.isTokenExpired(token)) {
              try {
                await authService.refreshSession();
              } catch (error) {
                logger.warn(
                  "AuthStore.checkAuth() - Failed to refresh token; clearing local auth",
                  { error },
                );
                authService.clearLocalAuth();
                set({ user: null, loading: false, checked: true });
                return;
              }
            }

            const userData = await authService.getUserDataFromToken();
            if (userData) {
              set({ user: userData, loading: false, checked: true });
              return;
            }

            const hasValidSession = await authService.checkAuthSession();
            if (hasValidSession) {
              const currentUser = await authService.getCurrentUser();
              if (currentUser) {
                set({ user: currentUser, loading: false, checked: true });
              } else {
                set({ user: null, loading: false, checked: true });
              }
            } else {
              authService.clearLocalAuth();
              set({ user: null, loading: false, checked: true });
            }
          } catch (error) {
            logger.error("AuthStore.checkAuth() - Auth check failed", {
              error,
            });
            set({ user: null, loading: false, checked: true });
          }
        })();

        try {
          await checkAuthInFlight;
        } finally {
          checkAuthInFlight = null;
        }
      },

      login: async (credentials: SignInInput) => {
        try {
          if (authService.isAuthenticated()) {
            const userData = await authService.getUserDataFromToken();
            if (userData && userData.user_id) {
              set({ user: userData, checked: true });
              syncUserWithDb(userData.user_id).catch((error) => {
                logger.error(
                  "AuthStore.login() - Failed to sync user after cache hit",
                  { error },
                );
              });
            }
            return;
          }

          const result = await authService.signIn(credentials);

          if (result.isSignedIn) {
            const userData = await authService.getUserDataFromToken();
            if (userData && userData.user_id) {
              set({ user: userData, checked: true });
              syncUserWithDb(userData.user_id).catch((error) => {
                logger.error(
                  "AuthStore.login() - Failed to sync user after sign in",
                  { error },
                );
              });
            }
          } else {
            const userStatus = result.nextStep?.signInStep || "";
            set({
              user: {
                userStatus: `Status: ${userStatus}, " Você precisa confirmar a sua senha"`,
              } as User,
              checked: true,
            });
          }
        } catch (error: unknown) {
          const errorMessage =
            error instanceof Error ? error.message : "Erro ao fazer login";
          throw new Error(errorMessage);
        }
      },

      logOut: async () => {
        try {
          await authService.signOut();
          set({ user: null, checked: false });
        } catch (error) {
          logger.error("AuthStore.logOut() - Failed to logout", { error });
          throw error;
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({ user: state.user }),
    }
  )
);

