import { beforeEach, describe, expect, it, vi } from "vitest";

const apiRequest = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/client", () => ({ apiRequest }));

import { copilotService } from "@/features/support/api/copilot.service";

describe("copilotService", () => {
  beforeEach(() => {
    apiRequest.mockReset();
  });

  it.each([
    ["findSimilarTickets", () => copilotService.findSimilarTickets("ticket-1"), "/similar-tickets"],
    ["analyzeTicketRouting", () => copilotService.analyzeTicketRouting("ticket-1"), "/routing-analysis"],
    ["generateSmartReplies", () => copilotService.generateSmartReplies("ticket-1"), "/smart-replies"],
  ])("%s posts to the ticket endpoint", async (_name, action, suffix) => {
    await action();

    expect(apiRequest).toHaveBeenCalledWith(`/support/tickets/ticket-1${suffix}`, {
      method: "POST",
    });
  });

  it("sends the duplicate review decision", async () => {
    await copilotService.reviewDuplicate("ticket-1", "ticket-2", "confirmed_duplicate");

    expect(apiRequest).toHaveBeenCalledWith("/support/tickets/ticket-1/duplicate-review", {
      method: "POST",
      body: JSON.stringify({
        similar_ticket_id: "ticket-2",
        decision: "confirmed_duplicate",
      }),
    });
  });

  it("sends the knowledge question", async () => {
    await copilotService.askKnowledgeQuestion("How do refunds work?");

    expect(apiRequest).toHaveBeenCalledWith("/support/knowledge/ask", {
      method: "POST",
      body: JSON.stringify({ question: "How do refunds work?" }),
    });
  });
});
