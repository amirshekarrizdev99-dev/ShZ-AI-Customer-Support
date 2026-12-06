import { beforeEach, describe, expect, it, vi } from "vitest";

const apiRequest = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/client", () => ({ apiRequest }));

import { analyticsService } from "@/features/support/api/analytics.service";

describe("analyticsService", () => {
  beforeEach(() => {
    apiRequest.mockReset();
  });

  it("includes required and optional filters in the overview request", async () => {
    await analyticsService.getOverview({
      start_at: "2026-01-01",
      end_at: "2026-01-31",
      timezone: "UTC",
      team_id: "team 1",
      agent_id: "agent-1",
      category_id: "category-1",
      priority: "urgent",
    });

    expect(apiRequest).toHaveBeenCalledWith(
      "/support/analytics/overview?start_at=2026-01-01&end_at=2026-01-31&timezone=UTC&team_id=team+1&agent_id=agent-1&category_id=category-1&priority=urgent",
    );
  });

  it("does not add empty optional filters", async () => {
    await analyticsService.getOverview({
      start_at: "2026-01-01",
      end_at: "2026-01-31",
      timezone: "UTC",
      team_id: "",
    });

    expect(apiRequest).toHaveBeenCalledWith(
      "/support/analytics/overview?start_at=2026-01-01&end_at=2026-01-31&timezone=UTC",
    );
  });
});
