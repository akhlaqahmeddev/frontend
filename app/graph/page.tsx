import { fetchGraphConnections } from "@/lib/api";
import { Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function GraphConnectionsPage() {
  const graph = await fetchGraphConnections();
  
  // Ensure safety
  const nodes = Array.isArray(graph?.data?.nodes) ? graph.data.nodes : [];
  const edges = Array.isArray(graph?.data?.edges) ? graph.data.edges : [];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold mb-6">Graph Connections</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* === NODES === */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-3">Nodes</h2>
          {nodes.length === 0 && <p>No nodes found.</p>}

          <ul className="space-y-2">
            {nodes.map((n: any) => (
              <li key={n.id} className="text-gray-700">
                <strong>{n.label}</strong> ({n.type})  
                {n.email ? ` — ${n.email}` : ""}
              </li>
            ))}
          </ul>
        </Card>

        {/* === EDGES === */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-3">Edges</h2>
          {edges.length === 0 && <p>No edges found.</p>}

          <ul className="space-y-2">
            {edges.map((e: any, i: number) => (
              <li key={i} className="text-gray-700">
                <strong>{e.source}</strong> → <strong>{e.target}</strong>  
                <span className="italic text-gray-500"> ({e.label}, {e.count})</span>
              </li>
            ))}
          </ul>
        </Card>

      </div>
    </div>
  );
}
