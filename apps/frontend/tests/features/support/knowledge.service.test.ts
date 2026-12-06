import { beforeEach, describe, expect, it, vi } from "vitest";

const apiRequest = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/client", () => ({ apiRequest }));

import { knowledgeService } from "@/features/support/api/knowledge.service";

describe("knowledgeService", () => {
  beforeEach(() => {
    apiRequest.mockReset();
  });

  it("uses list defaults and trims search filters", async () => {
    await knowledgeService.listArticles({
      status: "published",
      category: "  Billing  ",
      search: "  refund policy ",
    });

    expect(apiRequest).toHaveBeenCalledWith(
      "/support/knowledge/articles?page=1&page_size=20&sort_by=updated_at&sort_order=desc&status=published&category=Billing&search=refund+policy",
    );
  });

  it("sends create and update payloads using the expected methods", async () => {
    const payload = { title: "Refunds", content: "Refund details", category: "Billing" };

    await knowledgeService.createArticle(payload);
    expect(apiRequest).toHaveBeenLastCalledWith("/support/knowledge/articles", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    await knowledgeService.updateArticle("article-1", payload);
    expect(apiRequest).toHaveBeenLastCalledWith("/support/knowledge/articles/article-1", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  });

  it.each([
    ["publishArticle", (id: string) => knowledgeService.publishArticle(id), "/publish"],
    ["archiveArticle", (id: string) => knowledgeService.archiveArticle(id), "/archive"],
    ["keepArticleDraft", (id: string) => knowledgeService.keepArticleDraft(id), "/draft"],
  ])("%s posts to the matching article action", async (_name, action, suffix) => {
    await action("article-1");

    expect(apiRequest).toHaveBeenCalledWith(`/support/knowledge/articles/article-1${suffix}`, {
      method: "POST",
    });
  });

  it("starts reindexing published articles", async () => {
    await knowledgeService.reindexPublishedArticles();

    expect(apiRequest).toHaveBeenCalledWith("/support/knowledge/reindex", {
      method: "POST",
    });
  });
});
