import { beforeEach, describe, expect, it, vi } from "vitest";

const apiRequest = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/client", () => ({ apiRequest }));

import { dashboardService } from "@/features/support/api/dashboard.service";

describe("dashboardService", () => {
  beforeEach(() => {
    apiRequest.mockReset();
  });

  it("includes the overview period and timezone in the request", async () => {
    await dashboardService.getOverview({
      start_at: "2026-01-01",
      end_at: "2026-01-31",
      timezone: "Asia/Tehran",
    });

    expect(apiRequest).toHaveBeenCalledWith(
      "/support/dashboard/overview?start_at=2026-01-01&end_at=2026-01-31&timezone=Asia%2FTehran",
    );
  });

  it("requests the dashboard notifications page", async () => {
    await dashboardService.getNotifications();

    expect(apiRequest).toHaveBeenCalledWith("/support/notifications?page=1&page_size=5");
  });
});
