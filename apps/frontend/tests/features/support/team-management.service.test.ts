import { beforeEach, describe, expect, it, vi } from "vitest";

const apiRequest = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/client", () => ({ apiRequest }));

import { teamManagementService } from "@/features/support/api/team-management.service";

describe("teamManagementService", () => {
  beforeEach(() => {
    apiRequest.mockReset();
  });

  it("lists teams and available agents", async () => {
    await teamManagementService.list();
    expect(apiRequest).toHaveBeenLastCalledWith("/support/teams");

    await teamManagementService.availableAgents();
    expect(apiRequest).toHaveBeenLastCalledWith("/support/teams/agents/available");
  });

  it("creates and updates a team name", async () => {
    await teamManagementService.create("Customer Care");
    expect(apiRequest).toHaveBeenLastCalledWith("/support/teams", {
      method: "POST",
      body: JSON.stringify({ name: "Customer Care" }),
    });

    await teamManagementService.update("team-1", "Priority Support");
    expect(apiRequest).toHaveBeenLastCalledWith("/support/teams/team-1", {
      method: "PATCH",
      body: JSON.stringify({ name: "Priority Support" }),
    });
  });

  it("updates team activation status", async () => {
    await teamManagementService.setActive("team-1", false);

    expect(apiRequest).toHaveBeenCalledWith("/support/teams/team-1/status", {
      method: "PATCH",
      body: JSON.stringify({ is_active: false }),
    });
  });

  it("adds and removes a team member", async () => {
    await teamManagementService.addMember("team-1", "agent-1");
    expect(apiRequest).toHaveBeenLastCalledWith("/support/teams/team-1/members", {
      method: "POST",
      body: JSON.stringify({ profile_id: "agent-1" }),
    });

    await teamManagementService.removeMember("team-1", "agent-1");
    expect(apiRequest).toHaveBeenLastCalledWith("/support/teams/team-1/members/agent-1", {
      method: "DELETE",
    });
  });
});
