import {
  generateEmbedding,
  generateKnowledgeEmbeddings,
} from "@/lib/embeddings";
import type { KnowledgeChunk } from "@/lib/knowledge";

export type RetrievedChunk = KnowledgeChunk & {
  score: number;
};

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length || a.length === 0) {
    throw new Error("Embedding dimensions do not match.");
  }

  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;

  for (let i = 0; i < a.length; i++) {
    const valA = a[i];
    const valB = b[i];
    if (!Number.isFinite(valA) || !Number.isFinite(valB)) {
      return 0;
    }
    dotProduct += valA * valB;
    magnitudeA += valA * valA;
    magnitudeB += valB * valB;
  }

  if (magnitudeA === 0 || magnitudeB === 0) {
    return 0;
  }

  return dotProduct / (Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB));
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/\bb\.?\s*tech\b/g, "btech")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length >= 3);
}

export function computeLexicalBoost(question: string, chunk: KnowledgeChunk): number {
  const queryTokens = Array.from(new Set(tokenize(question)));
  if (queryTokens.length === 0) return 0;

  const titleLower = chunk.title.toLowerCase();
  const contentLower = chunk.content.toLowerCase();

  let matches = 0;
  for (const token of queryTokens) {
    if (titleLower.includes(token)) {
      matches += 1.5;
    } else if (contentLower.includes(token)) {
      matches += 0.6;
    }
  }

  return Math.min(0.08, (matches / queryTokens.length) * 0.04);
}

export function rankChunksByEmbedding<T extends KnowledgeChunk & { embedding: number[] }>(
  question: string,
  questionEmbedding: number[],
  knowledgeChunks: T[],
  topK: number = 5
): RetrievedChunk[] {
  const clampedK = Math.max(1, Math.min(topK, knowledgeChunks.length));

  const scored = knowledgeChunks.map((chunk) => {
    const semanticScore = cosineSimilarity(questionEmbedding, chunk.embedding);
    const lexicalBoost = computeLexicalBoost(question, chunk);
    return {
      id: chunk.id,
      source: chunk.source,
      title: chunk.title,
      content: chunk.content,
      score: semanticScore + lexicalBoost,
    };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, clampedK);
}

export async function retrieveRelevantChunks(
  question: string,
  topK: number = 5
): Promise<RetrievedChunk[]> {
  const questionEmbedding = await generateEmbedding(question);
  const knowledgeChunks = await generateKnowledgeEmbeddings();
  return rankChunksByEmbedding(question, questionEmbedding, knowledgeChunks, topK);
}
