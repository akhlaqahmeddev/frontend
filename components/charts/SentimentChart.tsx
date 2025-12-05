"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Card } from "@/components/ui/card";

export default function SentimentChart({ data }: { data: any[] }) {
  const gradientId = "sentimentGradient";

  return (
    <Card className="p-6 h-[350px]">
      <h2 className="text-xl font-semibold mb-4">Sentiment Trend</h2>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" stopOpacity={0.7} /> {/* green */}
              <stop offset="100%" stopColor="#22c55e" stopOpacity={0.1} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="date" tick={{ fontSize: 12 }} />
          <YAxis domain={[-1, 1]} tick={{ fontSize: 12 }} />
          <Tooltip />

          <Area
            type="monotone"
            dataKey="score"
            stroke="#16a34a"
            fill={`url(#${gradientId})`}
            strokeWidth={3}
            dot={{ r: 3 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
