import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function TopicBarChart({ data }: { data: any[] }) {
  return (
    <div className="p-4 border rounded bg-white">
      <h3 className="font-semibold mb-4">Top Topics</h3>
      <BarChart width={500} height={300} data={data}>
        <XAxis dataKey="topic" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" />
      </BarChart>
    </div>
  );
}
