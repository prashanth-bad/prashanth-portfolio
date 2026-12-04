import { AIUnavailableError } from "@/lib/aiConfig";
import { generateRAGAnswer } from "@/lib/generateAnswer";

export async function GET() {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.ENABLE_DIAGNOSTIC_ENDPOINTS !== "true"
  ) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const question =
      "What technologies did I use in my Smart Infant Incubator project?";
    const result = await generateRAGAnswer(question);

    return Response.json({
      success: true,
      question,
      answer: result.answer,
      sources: result.sources,
    });
  } catch (error) {
    if (error instanceof AIUnavailableError) {
      return Response.json(
        { success: false, unavailable: true, error: error.message },
        { status: 503 }
      );
    }

    console.error("RAG check failed:", error);
    return Response.json(
      { success: false, error: "RAG check failed." },
      { status: 500 }
    );
  }
}
