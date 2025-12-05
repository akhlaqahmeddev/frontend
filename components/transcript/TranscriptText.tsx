"use client";

import { Card } from "@/components/ui/card";

export default function TranscriptText({ text }: { text: string }) {
  return (
    <Card className="p-6 h-[70vh] overflow-y-auto whitespace-pre-wrap leading-7">
      <h2 className="text-xl font-semibold mb-4">Transcript</h2>

      <p className="text-gray-700">{text}</p>
    </Card>
  );
}
