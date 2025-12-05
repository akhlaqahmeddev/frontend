"use client";

import { Card } from "@/components/ui/card";

export default function ParticipantsPanel({ participants }: { participants: any[] }) {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-3">Participants</h2>

      {participants.length === 0 && (
        <p className="italic text-gray-400">No participants recorded.</p>
      )}

      <div className="flex flex-wrap gap-3 mt-3">
        {participants.map((p: any) => (
          <div
            key={p.id}
            className="border rounded-lg px-4 py-2 shadow-sm bg-white"
          >
            <p className="text-gray-700 font-medium">{p.name}</p>
            <p className="text-gray-500 text-sm">{p.email}</p>
            {p.role && <p className="text-gray-400 text-xs">({p.role})</p>}
          </div>
        ))}
      </div>
    </Card>
  );
}
