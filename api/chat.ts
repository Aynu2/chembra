import { handleChatRequest } from "../server/_core/chat";

export default {
  async fetch(request: Request) {
    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed." }, { status: 405 });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: "Please send valid JSON." }, { status: 400 });
    }

    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientAddress = forwardedFor?.split(",")[0]?.trim() || "unknown";
    const messages = body && typeof body === "object" && "messages" in body
      ? body.messages
      : undefined;
    const result = await handleChatRequest(messages, clientAddress);
    return Response.json(result.body, { status: result.status });
  },
};
