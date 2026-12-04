import { AIUnavailableError } from "@/lib/aiConfig";
import { generateKnowledgeEmbeddings } from "@/lib/embeddings";

export async function GET() {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.ENABLE_DIAGNOSTIC_ENDPOINTS !== "true"
  ) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const embeddedChunks = await generateKnowledgeEmbeddings();

    return Response.json({
      success: true,
      totalChunks: embeddedChunks.length,
      vectorDimensions: embeddedChunks[0]?.embedding.length ?? 0,
      results: embeddedChunks.map((chunk) => ({
        id: chunk.id,
        source: chunk.source,
        title: chunk.title,
        vectorDimensions: chunk.embedding.length,
      })),
    });
  } catch (error) {
    if (error instanceof AIUnavailableError) {
      return Response.json(
        { success: false, unavailable: true, error: error.message },
        { status: 503 }
      );
    }

    console.error("Embedding check failed:", error);
    return Response.json(
      { success: false, error: "Embedding check failed." },
      { status: 500 }
    );
  }
}
