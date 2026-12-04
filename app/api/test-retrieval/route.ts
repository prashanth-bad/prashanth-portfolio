import { AIUnavailableError } from "@/lib/aiConfig";
import { retrieveRelevantChunks } from "@/lib/retrieval";

export async function GET(request: Request) {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.ENABLE_DIAGNOSTIC_ENDPOINTS !== "true"
  ) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const question =
      searchParams.get("q")?.trim() ||
      "What technologies did I use in my Smart Infant Incubator project?";
    const rawK = Number(searchParams.get("k"));
    const topK = Number.isFinite(rawK) && rawK > 0 ? Math.min(rawK, 10) : 5;

    const results = await retrieveRelevantChunks(question, topK);

    return Response.json({
      success: true,
      question,
      results,
    });
  } catch (error) {
    if (error instanceof AIUnavailableError) {
      return Response.json(
        { success: false, unavailable: true, error: error.message },
        { status: 503 }
      );
    }

    console.error("Retrieval check failed:", error);
    return Response.json(
      { success: false, error: "Retrieval check failed." },
      { status: 500 }
    );
  }
}
