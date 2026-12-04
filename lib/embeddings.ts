import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { createKnowledgeBase, type KnowledgeChunk } from "@/lib/knowledge";
import { AIUnavailableError, buildAIHeaders, getAIConfig } from "@/lib/aiConfig";

export type EmbeddedChunk = KnowledgeChunk & {
  embedding: number[];
};

type EmbeddingCacheFile = {
  hash: string;
  model: string;
  chunks: EmbeddedChunk[];
};

const EMBEDDING_BATCH_SIZE = 8;
const SINGLE_REQUEST_CONCURRENCY = 3;

const globalCache = globalThis as typeof globalThis & {
  __portfolioEmbeddingsCache?: {
    hash: string;
    promise: Promise<EmbeddedChunk[]>;
  };
};

function computeKnowledgeHash(model: string, chunks: KnowledgeChunk[]): string {
  return createHash("sha256")
    .update(model)
    .update("\n")
    .update(JSON.stringify(chunks.map((c) => [c.id, c.title, c.content])))
    .digest("hex");
}

function getCacheFilePaths(): string[] {
  return [
    path.join(process.cwd(), ".cache", "portfolio-embeddings.json"),
    path.join("/tmp", "portfolio-embeddings.json"),
  ];
}

async function readPersistentCache(
  expectedHash: string,
  expectedModel: string
): Promise<EmbeddedChunk[] | null> {
  for (const filePath of getCacheFilePaths()) {
    try {
      const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf8");
      const parsed = JSON.parse(raw) as EmbeddingCacheFile;
      if (
        parsed.hash === expectedHash &&
        parsed.model === expectedModel &&
        Array.isArray(parsed.chunks) &&
        parsed.chunks.length > 0
      ) {
        return parsed.chunks;
      }
    } catch {
      // Cache miss or unreadable path; continue to next location
    }
  }
  return null;
}

async function writePersistentCache(payload: EmbeddingCacheFile): Promise<void> {
  const serialized = JSON.stringify(payload);
  for (const filePath of getCacheFilePaths()) {
    try {
      await fs.mkdir(/*turbopackIgnore: true*/ path.dirname(filePath), { recursive: true });
      await fs.writeFile(/*turbopackIgnore: true*/ filePath, serialized, "utf8");
      return;
    } catch {
      // Ignore read-only filesystem errors (e.g. serverless runtime)
    }
  }
}

async function requestEmbeddings(
  input: string | string[],
  timeoutMs: number
): Promise<number[][]> {
  const config = getAIConfig();
  if (!config.available) {
    throw new AIUnavailableError(config.reason);
  }

  let response: Response;
  try {
    response = await fetch(`${config.baseUrl}/embeddings`, {
      method: "POST",
      headers: buildAIHeaders(config.apiKey),
      body: JSON.stringify({
        model: config.embeddingModel,
        input,
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch {
    throw new AIUnavailableError();
  }

  if (!response.ok) {
    if (response.status >= 500 || response.status === 404 || response.status === 429) {
      throw new AIUnavailableError();
    }
    throw new Error(`Embedding service rejected request (${response.status}).`);
  }

  const result = (await response.json()) as {
    data?: Array<{ embedding?: number[]; index?: number }>;
  };

  if (!Array.isArray(result.data) || result.data.length === 0) {
    throw new Error("Embedding service returned an empty response.");
  }

  const sorted = [...result.data].sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  const vectors = sorted.map((item) => item.embedding);

  if (vectors.some((vec) => !Array.isArray(vec) || vec.length === 0)) {
    throw new Error("Embedding service returned malformed vector data.");
  }

  return vectors as number[][];
}

export async function generateEmbedding(text: string): Promise<number[]> {
  const vectors = await requestEmbeddings(text, 15000);
  return vectors[0];
}

async function embedChunksIndividually(chunks: KnowledgeChunk[]): Promise<EmbeddedChunk[]> {
  const results: EmbeddedChunk[] = new Array(chunks.length);
  let cursor = 0;

  async function worker() {
    while (cursor < chunks.length) {
      const idx = cursor++;
      const chunk = chunks[idx];
      const embedding = await generateEmbedding(chunk.content);
      results[idx] = { ...chunk, embedding };
    }
  }

  const workerCount = Math.min(SINGLE_REQUEST_CONCURRENCY, chunks.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));
  return results;
}

async function embedChunksWithBatchFallback(
  chunks: KnowledgeChunk[]
): Promise<EmbeddedChunk[]> {
  const embeddedChunks: EmbeddedChunk[] = [];

  for (let i = 0; i < chunks.length; i += EMBEDDING_BATCH_SIZE) {
    const batch = chunks.slice(i, i + EMBEDDING_BATCH_SIZE);
    try {
      const vectors = await requestEmbeddings(
        batch.map((item) => item.content),
        30000
      );
      if (vectors.length !== batch.length) {
        return embedChunksIndividually(chunks);
      }
      for (let j = 0; j < batch.length; j++) {
        embeddedChunks.push({ ...batch[j], embedding: vectors[j] });
      }
    } catch (error) {
      if (error instanceof AIUnavailableError) {
        throw error;
      }
      return embedChunksIndividually(chunks);
    }
  }

  return embeddedChunks;
}

export async function generateKnowledgeEmbeddings(): Promise<EmbeddedChunk[]> {
  const config = getAIConfig();
  if (!config.available) {
    throw new AIUnavailableError(config.reason);
  }

  const chunks = createKnowledgeBase();
  const hash = computeKnowledgeHash(config.embeddingModel, chunks);

  if (globalCache.__portfolioEmbeddingsCache?.hash === hash) {
    return globalCache.__portfolioEmbeddingsCache.promise;
  }

  const promise = (async () => {
    const cachedFromDisk = await readPersistentCache(hash, config.embeddingModel);
    if (cachedFromDisk) {
      return cachedFromDisk;
    }

    const embeddedChunks = await embedChunksWithBatchFallback(chunks);
    await writePersistentCache({
      hash,
      model: config.embeddingModel,
      chunks: embeddedChunks,
    });
    return embeddedChunks;
  })().catch((error) => {
    if (globalCache.__portfolioEmbeddingsCache?.hash === hash) {
      delete globalCache.__portfolioEmbeddingsCache;
    }
    throw error;
  });

  globalCache.__portfolioEmbeddingsCache = { hash, promise };
  return promise;
}
