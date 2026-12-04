import { createKnowledgeBase } from "@/lib/knowledge";

export async function GET() {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.ENABLE_DIAGNOSTIC_ENDPOINTS !== "true"
  ) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  const chunks = createKnowledgeBase();

  return Response.json({
    success: true,
    totalChunks: chunks.length,
    sources: Array.from(new Set(chunks.map((chunk) => chunk.source))),
    chunks: chunks.map((chunk) => ({
      id: chunk.id,
      source: chunk.source,
      title: chunk.title,
      length: chunk.content.length,
    })),
  });
}
