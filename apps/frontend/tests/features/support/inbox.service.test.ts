import { beforeEach, describe, expect, it, vi } from "vitest";

const apiRequest = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/client", () => ({ apiRequest }));

import { inboxService, slaService } from "@/features/support/api/inbox.service";

describe("inboxService", () => {
  beforeEach(() => {
    apiRequest.mockReset();
  });

  it("uses default ticket-list paging and trims search text", async () => {
    await inboxService.listTickets({
      view: "mine",
      search: "  login issue  ",
      unassigned: true,
    });

    expect(apiRequest).toHaveBeenCalledWith(
      "/support/tickets?page=1&page_size=20&sort_by=updated_at&sort_order=desc&my_tickets=true&unassigned=true&search=login+issue",
    );
  });

  it("adds the supported ticket filters and custom ordering", async () => {
    await inboxService.listTickets({
      view: "team",
      status: "open",
      priority: "urgent",
      team_id: "team-1",
      category_id: "category-1",
      assigned_agent_id: "agent-1",
      page: 2,
      page_size: 50,
      sort_by: "ticket_number",
      sort_order: "asc",
    });

    expect(apiRequest).toHaveBeenCalledWith(
      "/support/tickets?page=2&page_size=50&sort_by=ticket_number&sort_order=asc&status=open&priority=urgent&team_id=team-1&category_id=category-1&assigned_agent_id=agent-1",
    );
  });

  it("encodes repeated ticket ids for duplicate relationship lookup", async () => {
    await inboxService.getDuplicateRelationships(["ticket-1", "ticket 2"]);

    expect(apiRequest).toHaveBeenCalledWith(
      "/support/tickets/duplicate-relationships?ticket_ids=ticket-1&ticket_ids=ticket+2",
    );
  });

  it("requests ticket details and supporting inbox data", async () => {
    await inboxService.getTicket("ticket-1");
    expect(apiRequest).toHaveBeenLastCalledWith("/support/tickets/ticket-1");

    await inboxService.getTeams();
    expect(apiRequest).toHaveBeenLastCalledWith("/support/teams");

    await inboxService.getCategories();
    expect(apiRequest).toHaveBeenLastCalledWith("/support/ticket-categories");

    await inboxService.getCustomerHistory("ticket-1");
    expect(apiRequest).toHaveBeenLastCalledWith(
      "/support/tickets/ticket-1/customer-history?page=1&page_size=10",
    );

    await inboxService.getProfile();
    expect(apiRequest).toHaveBeenLastCalledWith("/support/me");
  });

  it("updates tickets, sends public or internal messages, and transfers tickets", async () => {
    const fields = { status: "pending" as const, assigned_agent_id: "agent-1" };
    await inboxService.updateTicket("ticket-1", fields);
    expect(apiRequest).toHaveBeenLastCalledWith("/support/tickets/ticket-1", {
      method: "PATCH",
      body: JSON.stringify(fields),
    });

    await inboxService.sendMessage("ticket-1", "Reply");
    expect(apiRequest).toHaveBeenLastCalledWith("/support/tickets/ticket-1/messages", {
      method: "POST",
      body: JSON.stringify({ content: "Reply" }),
    });

    await inboxService.sendMessage("ticket-1", "Internal note", true);
    expect(apiRequest).toHaveBeenLastCalledWith("/support/tickets/ticket-1/internal-notes", {
      method: "POST",
      body: JSON.stringify({ content: "Internal note" }),
    });

    await inboxService.transferTicket("ticket-1", "team-2", "Specialist needed");
    expect(apiRequest).toHaveBeenLastCalledWith("/support/tickets/ticket-1/transfer", {
      method: "POST",
      body: JSON.stringify({
        destination_team_id: "team-2",
        reason: "Specialist needed",
      }),
    });
  });
});

describe("slaService", () => {
  beforeEach(() => {
    apiRequest.mockReset();
  });

  it("requests SLA dashboards, ticket summaries, and configuration", async () => {
    await slaService.getDashboard();
    expect(apiRequest).toHaveBeenLastCalledWith("/support/sla/dashboard");

    await slaService.getTicketSLA("ticket-1");
    expect(apiRequest).toHaveBeenLastCalledWith("/support/tickets/ticket-1/sla");

    await slaService.getInboxSummaries(["ticket-1", "ticket-2"]);
    expect(apiRequest).toHaveBeenLastCalledWith("/support/sla/inbox-summaries", {
      method: "POST",
      body: JSON.stringify({ ticket_ids: ["ticket-1", "ticket-2"] }),
    });

    await slaService.getConfiguration();
    expect(apiRequest).toHaveBeenLastCalledWith("/support/sla/configuration");
  });

  it("saves SLA calendars, team assignments, policies, and holidays", async () => {
    const calendar = {
      code: "weekday",
      name: "Weekday",
      timezone: "UTC",
      workdays: [1, 2, 3, 4, 5],
      opens_at: "09:00",
      closes_at: "17:00",
    };
    await slaService.saveCalendar(calendar);
    expect(apiRequest).toHaveBeenLastCalledWith("/support/sla/calendars", {
      method: "PUT",
      body: JSON.stringify(calendar),
    });

    await slaService.assignTeamCalendar("team-1", "calendar-1");
    expect(apiRequest).toHaveBeenLastCalledWith("/support/sla/teams/team-1/calendar", {
      method: "PUT",
      body: JSON.stringify({ calendar_id: "calendar-1" }),
    });

    const policy = {
      name: "Urgent",
      priority: "urgent" as const,
      first_response_minutes: 15,
      resolution_minutes: 60,
      warning_percent: 80,
      is_active: true,
    };
    await slaService.savePolicy(policy);
    expect(apiRequest).toHaveBeenLastCalledWith("/support/sla/policies", {
      method: "PUT",
      body: JSON.stringify(policy),
    });

    const holiday = {
      calendar_id: "calendar-1",
      holiday_date: "2026-12-25",
      name: "Holiday",
      is_working_day: false,
    };
    await slaService.saveHoliday(holiday);
    expect(apiRequest).toHaveBeenLastCalledWith("/support/sla/holidays", {
      method: "PUT",
      body: JSON.stringify(holiday),
    });
  });
});
