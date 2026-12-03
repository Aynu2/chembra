import { describe, expect, it } from "vitest";
import { handleChatRequest } from "./_core/chat";

describe("handleChatRequest", () => {
  it("rejects empty message lists", async () => {
    await expect(handleChatRequest([], "test-empty")).resolves.toEqual({
      status: 400,
      body: { error: "Please ask a question to get started." },
    });
  });

  it("requires the last message to be from the user", async () => {
    await expect(handleChatRequest([{ role: "assistant", content: "Hello" }], "test-assistant-last")).resolves.toEqual({
      status: 400,
      body: { error: "Please send a new question." },
    });
  });
});
