"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

interface SentimentPoint {
  date: string;      // Example: "2025-10-15"
  score: number;     // Example: 0.85
}

export default function SentimentLineChart({ data }: { data: SentimentPoint[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="p-4 border rounded bg-white dark:bg-neutral-900">
        <h3 className="font-semibold mb-4">Sentiment Trend</h3>
        <p className="text-gray-500 dark:text-gray-400">
          No sentiment data available.
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 border rounded bg-white dark:bg-neutral-900">
      <h3 className="font-semibold mb-4">Sentiment Trend</h3>

      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e2e2" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12 }}
              tickFormatter={(v) => new Date(v).toLocaleDateString()}
            />
            <YAxis domain={[-1, 1]} />
            <Tooltip
              labelFormatter={(v) => new Date(v).toLocaleString()}
              formatter={(val: number) => [val.toFixed(2), "Sentiment Score"]}
            />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#6366f1"           // Indigo (nice neutral color)
              strokeWidth={2}
              dot={{ strokeWidth: 2, r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
