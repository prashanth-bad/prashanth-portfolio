export async function verifyEmbeddingEndpoint(
  baseUrl: string = process.env.AI_BASE_URL || "http://localhost:1235/v1",
  model: string = process.env.AI_EMBEDDING_MODEL || "text-embedding-nomic-embed-text-v1.5"
) {
  const response = await fetch(`${baseUrl.replace(/\/$/, "")}/embeddings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      input: "Smart Infant Incubator Monitoring System using IoT",
    }),
  });

  if (!response.ok) {
    throw new Error(`Embedding check failed: ${response.status} ${response.statusText}`);
  }

  const result = await response.json();
  return {
    dimensions: result.data?.[0]?.embedding?.length ?? 0,
    model,
  };
}
