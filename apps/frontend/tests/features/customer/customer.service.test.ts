import { beforeEach, describe, expect, it, vi } from "vitest";

const apiRequest = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/client", () => ({ apiRequest }));

import { customerService } from "@/features/customer/api/customer.service";

describe("customerService", () => {
  beforeEach(() => {
    apiRequest.mockReset();
  });

  it("requests the customer profile", async () => {
    apiRequest.mockResolvedValue({ id: "customer-1" });

    await customerService.getProfile();

    expect(apiRequest).toHaveBeenCalledWith("/customer/me");
  });

  it("lists tickets with defaults and optional status", async () => {
    apiRequest.mockResolvedValue({ items: [], total: 0 });

    await customerService.listTickets();
    expect(apiRequest).toHaveBeenLastCalledWith("/customer/tickets?page=1&page_size=100");

    await customerService.listTickets("open");
    expect(apiRequest).toHaveBeenLastCalledWith("/customer/tickets?page=1&page_size=100&status=open");
  });

  it("requests a ticket by id", async () => {
    await customerService.getTicket("ticket-1");

    expect(apiRequest).toHaveBeenCalledWith("/customer/tickets/ticket-1");
  });

  it("creates a ticket with its subject and initial message", async () => {
    await customerService.createTicket("Login issue", "I cannot sign in");

    expect(apiRequest).toHaveBeenCalledWith("/customer/tickets", {
      method: "POST",
      body: JSON.stringify({ subject: "Login issue", message: "I cannot sign in" }),
    });
  });

  it("sends a message to the selected ticket", async () => {
    await customerService.sendMessage("ticket-1", "Any update?");

    expect(apiRequest).toHaveBeenCalledWith("/customer/tickets/ticket-1/messages", {
      method: "POST",
      body: JSON.stringify({ content: "Any update?" }),
    });
  });
});
