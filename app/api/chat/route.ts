import { AIUnavailableError, buildAIHeaders, getAIConfig } from "@/lib/aiConfig";
import { generateRAGAnswer, type ChatHistoryMessage } from "@/lib/generateAnswer";

const MAX_QUESTION_LENGTH = 500;
const MAX_HISTORY_ITEMS = 6;
const MAX_HISTORY_CONTENT_LENGTH = 1000;

function sanitizeHistory(rawHistory: unknown): ChatHistoryMessage[] {
  if (!Array.isArray(rawHistory)) {
    return [];
  }

  return rawHistory
    .slice(-MAX_HISTORY_ITEMS)
    .filter(
      (item): item is { role: unknown; content: unknown } =>
        Boolean(item) && typeof item === "object"
    )
    .filter(
      (item): item is ChatHistoryMessage =>
        (item.role === "user" || item.role === "assistant") &&
        typeof item.content === "string" &&
        item.content.trim().length > 0
    )
    .map((item) => ({
      role: item.role,
      content: item.content.trim().slice(0, MAX_HISTORY_CONTENT_LENGTH),
    }));
}

export async function GET() {
  const config = getAIConfig();
  if (!config.available) {
    return Response.json({
      available: false,
      status: "unavailable",
      message:
        "The AI assistant is currently offline because no public AI backend is configured.",
    });
  }

  try {
    const response = await fetch(`${config.baseUrl}/models`, {
      method: "GET",
      headers: buildAIHeaders(config.apiKey),
      signal: AbortSignal.timeout(1500),
    });

    if (!response.ok) {
      return Response.json({
        available: false,
        status: "offline",
        message: "The AI assistant backend is currently offline.",
      });
    }

    return Response.json({
      available: true,
      status: "online",
    });
  } catch {
    return Response.json({
      available: false,
      status: "offline",
      message: "The AI assistant backend is currently offline.",
    });
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return Response.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const rawQuestion = (body as { question?: unknown }).question;
  if (typeof rawQuestion !== "string" || !rawQuestion.trim()) {
    return Response.json(
      { success: false, error: "Please enter a question." },
      { status: 400 }
    );
  }

  const question = rawQuestion.trim();
  if (question.length > MAX_QUESTION_LENGTH) {
    return Response.json(
      {
        success: false,
        error: `Please keep your question under ${MAX_QUESTION_LENGTH} characters.`,
      },
      { status: 400 }
    );
  }

  const history = sanitizeHistory((body as { history?: unknown }).history);

  try {
    const result = await generateRAGAnswer(question, history);

    return Response.json({
      success: true,
      question,
      answer: result.answer,
      sources: result.sources,
    });
  } catch (error) {
    if (error instanceof AIUnavailableError) {
      return Response.json(
        {
          success: false,
          unavailable: true,
          error: error.message,
        },
        { status: 503 }
      );
    }

    console.error("Chat API error:", error);

    return Response.json(
      {
        success: false,
        error: "Unable to process your question right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
