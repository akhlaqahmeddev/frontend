import TranscriptCard from "@/components/transcript-card";
import { Card } from "@/components/ui/card";
import Link from "next/link";

async function fetchJSON(url: string) {
  try {
    const res = await fetch(url, { cache: "no-store" });
    return await res.json();
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const transcripts = await fetchJSON("http://localhost:3005/api/transcripts");
  const topics = await fetchJSON("http://localhost:3005/api/analytics/topics");
  const participants = await fetchJSON("http://localhost:3005/api/analytics/participants");

  const recentTranscripts = Array.isArray(transcripts) ? transcripts.slice(0, 4) : [];

  // FIX: Read backend structure correctly
  const topTopics = Array.isArray(topics?.topics)
    ? topics.topics
    : [];

  const latestParticipants = Array.isArray(participants?.participants)
    ? participants.participants
    : [];

  return (
    <div className="p-8 space-y-10">
      <h1 className="text-2xl font-bold mb-4">Brain Dashboard</h1>

      {/* Recent Transcripts */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-semibold">Recent Transcripts</h2>
          <Link href="/transcripts" className="text-blue-600 hover:underline">
            View all →
          </Link>
        </div>

        {recentTranscripts.length === 0 ? (
          <p className="text-gray-500">No transcripts found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentTranscripts.map((t: any) => (
              <TranscriptCard key={t.id} transcript={t} />
            ))}
          </div>
        )}
      </div>

      {/* Top Topics */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Top Topics</h2>

        <Card className="p-4">
          {topTopics.length > 0 ? (
            <p className="text-gray-700">
              {topTopics.map((t: any) => t.topic).join(", ")}
            </p>
          ) : (
            <p className="text-gray-500">No topics found.</p>
          )}
        </Card>
      </div>

      {/* Participants */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Most Active Participants</h2>

        <Card className="p-4 space-y-2">
          {latestParticipants.length > 0 ? (
            latestParticipants.map((p: any) => (
              <p key={p.email}>
                {p.name} — <span className="text-gray-500">{p.email}</span>
              </p>
            ))
          ) : (
            <p className="text-gray-500">No participants.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
