"use client";

import { Card } from "@/components/ui/card";

export default function DecisionsPanel({ decisions }: { decisions: any[] }) {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-3">Key Decisions</h2>

      {decisions.length === 0 && (
        <p className="italic text-gray-400">No decisions extracted.</p>
      )}

      <ul className="mt-3 space-y-2">
        {decisions.map((d: any) => (
          <li
            key={d.id}
            className="border p-3 rounded-lg bg-white shadow-sm text-gray-700"
          >
            📝 {d.text}
          </li>
        ))}
      </ul>
    </Card>
  );
}
