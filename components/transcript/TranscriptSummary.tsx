"use client";

import { Card } from "@/components/ui/card";

export default function TranscriptSummary({ summary }: { summary: string }) {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-3">Summary</h2>

      {!summary ? (
        <p className="italic text-gray-400">Summary not available.</p>
      ) : (
        <p className="text-gray-700 leading-relaxed whitespace-pre-line">
          {summary}
        </p>
      )}
    </Card>
  );
}
