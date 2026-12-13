import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const refreshSession = vi.fn();
const isAuthenticated = vi.fn();
const getToken = vi.fn();
const isTokenExpired = vi.fn();
const clearLocalAuth = vi.fn();
const getUserDataFromToken = vi.fn();

vi.mock("../../src/services/auth.service", () => ({
  authService: {
    refreshSession,
    isAuthenticated,
    getToken,
    isTokenExpired,
    clearLocalAuth,
    getUserDataFromToken,
    checkAuthSession: vi.fn(),
    getCurrentUser: vi.fn(),
    signIn: vi.fn(),
    signOut: vi.fn(),
  },
}));

vi.mock("../../src/utils/logger", () => ({
  logger: {
    warn: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
  },
}));

vi.mock("../../src/services/user-sync.service", () => ({
  syncUserWithDb: vi.fn(),
}));

describe("useAuthStore.checkAuth", () => {
  beforeEach(() => {
    const storage: Record<string, string> = {};
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => storage[key] ?? null,
      setItem: (key: string, value: string) => {
        storage[key] = value;
      },
      removeItem: (key: string) => {
        delete storage[key];
      },
    });
    vi.stubGlobal("window", {
      localStorage: globalThis.localStorage,
    } as Window & typeof globalThis);
    vi.resetModules();
    refreshSession.mockReset();
    isAuthenticated.mockReset();
    getToken.mockReset();
    isTokenExpired.mockReset();
    clearLocalAuth.mockReset();
    getUserDataFromToken.mockReset();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("deduplicates concurrent checkAuth calls", async () => {
    isAuthenticated.mockReturnValue(true);
    getToken.mockReturnValue("token");
    isTokenExpired.mockReturnValue(true);
    refreshSession.mockImplementation(
      () => new Promise((resolve) => setTimeout(resolve, 50)),
    );
    getUserDataFromToken.mockResolvedValue({ user_id: "u1" });

    const { useAuthStore } = await import("../../src/stores/authStore");
    useAuthStore.setState({ checked: false, loading: true, user: null });

    const first = useAuthStore.getState().checkAuth();
    const second = useAuthStore.getState().checkAuth();

    await Promise.all([first, second]);

    expect(refreshSession).toHaveBeenCalledTimes(1);
    expect(useAuthStore.getState().checked).toBe(true);
  });

  it("clears local auth when refresh fails", async () => {
    isAuthenticated.mockReturnValue(true);
    getToken.mockReturnValue("token");
    isTokenExpired.mockReturnValue(true);
    refreshSession.mockRejectedValue(new Error("no session"));

    const { useAuthStore } = await import("../../src/stores/authStore");
    useAuthStore.setState({ checked: false, loading: true, user: null });

    await useAuthStore.getState().checkAuth();

    expect(clearLocalAuth).toHaveBeenCalledTimes(1);
    expect(useAuthStore.getState().user).toBeNull();
    expect(useAuthStore.getState().checked).toBe(true);
  });
});