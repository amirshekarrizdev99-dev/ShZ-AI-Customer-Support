import { beforeEach, describe, expect, it, vi } from "vitest";

const apiRequest = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/client", () => ({ apiRequest }));

import { notificationService } from "@/features/notifications/api/notification.service";

describe("notificationService", () => {
  beforeEach(() => {
    apiRequest.mockReset();
  });

  it.each(["support", "customer"] as const)("lists %s notifications", async (scope) => {
    await notificationService.list(scope);

    expect(apiRequest).toHaveBeenCalledWith(`/${scope}/notifications?page=1&page_size=20`);
  });

  it("marks a notification as read", async () => {
    await notificationService.markRead("support", "notification-1");

    expect(apiRequest).toHaveBeenCalledWith("/support/notifications/notification-1/read", {
      method: "PATCH",
    });
  });

  it("marks all notifications in a scope as read", async () => {
    await notificationService.markAllRead("customer");

    expect(apiRequest).toHaveBeenCalledWith("/customer/notifications/read-all", {
      method: "POST",
    });
  });
});
