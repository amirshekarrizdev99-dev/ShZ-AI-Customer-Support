import { beforeEach, describe, expect, it, vi } from "vitest";

const apiRequest = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/client", () => ({ apiRequest }));

import { performanceIntelligenceService } from "@/features/support/api/performance-intelligence.service";

describe("performanceIntelligenceService", () => {
  beforeEach(() => {
    apiRequest.mockReset();
  });

  it.each([
    ["getOverview", () => performanceIntelligenceService.getOverview({
      start_at: "2026-01-01",
      end_at: "2026-01-31",
      timezone: "UTC",
      team_id: "team-1",
      agent_id: "agent-1",
      category_id: "category-1",
      priority: "high",
    }), "/support/analytics/performance-intelligence"],
    ["getInsights", () => performanceIntelligenceService.getInsights({
      start_at: "2026-01-01",
      end_at: "2026-01-31",
      timezone: "UTC",
      team_id: "team-1",
      agent_id: "agent-1",
      category_id: "category-1",
      priority: "high",
    }), "/support/analytics/performance-insights"],
  ])("%s forwards all supported filters", async (_name, action, endpoint) => {
    await action();

    expect(apiRequest).toHaveBeenCalledWith(
      `${endpoint}?start_at=2026-01-01&end_at=2026-01-31&timezone=UTC&team_id=team-1&agent_id=agent-1&category_id=category-1&priority=high`,
    );
  });
});
