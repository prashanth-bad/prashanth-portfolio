export class AIUnavailableError extends Error {
  readonly statusCode = 503;

  constructor(
    message = "The AI assistant is currently unavailable. Please try again later or explore the portfolio sections directly."
  ) {
    super(message);
    this.name = "AIUnavailableError";
  }
}

export type AIConfig = {
  available: true;
  baseUrl: string;
  apiKey?: string;
  chatModel: string;
  embeddingModel: string;
} | {
  available: false;
  reason: string;
};

const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "::1", "[::1]", "0.0.0.0"]);

export function isLocalhostUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return LOCAL_HOSTNAMES.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function normalizeBaseUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim().replace(/\/+$/, "");
  if (trimmed.endsWith("/v1")) {
    return trimmed;
  }
  return `${trimmed}/v1`;
}

export function getAIConfig(): AIConfig {
  const isProd = process.env.NODE_ENV === "production";
  const allowLocalInProd = process.env.ALLOW_LOCAL_AI_IN_PRODUCTION === "true";

  const configuredBaseUrl =
    process.env.AI_BASE_URL ||
    process.env.BIONIC_API_URL ||
    process.env.OPENAI_BASE_URL;

  const chatModel = process.env.AI_CHAT_MODEL?.trim() || "qwen2.5-1.5b-instruct";
  const embeddingModel =
    process.env.AI_EMBEDDING_MODEL?.trim() || "text-embedding-nomic-embed-text-v1.5";
  const apiKey = process.env.AI_API_KEY?.trim() || undefined;

  if (!configuredBaseUrl) {
    if (isProd && !allowLocalInProd) {
      return {
        available: false,
        reason: "No public AI backend is configured for this deployment.",
      };
    }

    return {
      available: true,
      baseUrl: "http://localhost:1235/v1",
      apiKey,
      chatModel,
      embeddingModel,
    };
  }

  const normalizedUrl = normalizeBaseUrl(configuredBaseUrl);

  if (isProd && !allowLocalInProd && isLocalhostUrl(normalizedUrl)) {
    return {
      available: false,
      reason: "Localhost AI endpoints are disabled in production.",
    };
  }

  return {
    available: true,
    baseUrl: normalizedUrl,
    apiKey,
    chatModel,
    embeddingModel,
  };
}

export function buildAIHeaders(apiKey?: string): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }
  return headers;
}
