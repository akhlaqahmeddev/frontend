"use client";

import { Card } from "@/components/ui/card";

export default function EmbeddingsPanel({ vector }: { vector: number[] }) {
  if (!vector || vector.length === 0)
    return (
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-3">Embeddings</h2>
        <p className="italic text-gray-400">No vector stored.</p>
      </Card>
    );

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-3">Embeddings (Debug)</h2>

      <div className="mt-2 text-xs max-h-48 overflow-auto bg-gray-50 p-4 rounded-md border">
        [{vector.slice(0, 50).join(", ")} ...]
      </div>

      <p className="text-gray-400 text-xs mt-2">
        Showing first 50 dimensions (total: {vector.length})
      </p>
    </Card>
  );
}
