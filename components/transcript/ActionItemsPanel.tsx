"use client";

import { Card } from "@/components/ui/card";

export default function ActionItemsPanel({ items }: { items: any[] }) {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-3">Action Items</h2>

      {items.length === 0 && (
        <p className="italic text-gray-400">No action items extracted.</p>
      )}

      <ul className="mt-3 space-y-2">
        {items.map((item: any) => (
          <li
            key={item.id}
            className="border p-3 rounded-lg bg-white shadow-sm text-gray-700"
          >
            ✔ {item.text}
          </li>
        ))}
      </ul>
    </Card>
  );
}