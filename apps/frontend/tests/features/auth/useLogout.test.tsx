import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";

const mockLogout = vi.hoisted(() => vi.fn());
const mockRefresh = vi.hoisted(() => vi.fn());
const mockReplace = vi.hoisted(() => vi.fn());

vi.mock("@/features/auth/api/auth.service", () => ({
  authService: { logout: mockLogout },
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: mockRefresh, replace: mockReplace }),
}));

import { useLogout } from "@/features/auth/hooks/useLogout";

describe("useLogout", () => {
  let queryClient: QueryClient;
  let wrapper: ({ children }: PropsWithChildren) => React.JSX.Element;

  beforeEach(() => {
    mockLogout.mockReset();
    mockRefresh.mockReset();
    mockReplace.mockReset();
    queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    });
    wrapper = ({ children }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  });

  it("clears cached data and redirects after a successful logout", async () => {
    const clear = vi.spyOn(queryClient, "clear");
    mockLogout.mockResolvedValue(undefined);

    const { result } = renderHook(() => useLogout(), { wrapper });
    result.current.mutate();

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockLogout).toHaveBeenCalledOnce();
    expect(clear).toHaveBeenCalledOnce();
    expect(mockRefresh).toHaveBeenCalledOnce();
    expect(mockReplace).toHaveBeenCalledWith("/signin");
  });

  it("preserves the cache and does not redirect when logout fails", async () => {
    const error = new Error("Logout failed");
    const clear = vi.spyOn(queryClient, "clear");
    mockLogout.mockRejectedValue(error);

    const { result } = renderHook(() => useLogout(), { wrapper });
    result.current.mutate();

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toBe(error);
    expect(clear).not.toHaveBeenCalled();
    expect(mockRefresh).not.toHaveBeenCalled();
    expect(mockReplace).not.toHaveBeenCalled();
  });
});
