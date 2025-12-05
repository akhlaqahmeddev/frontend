import {
  fetchAnalyticsTopics,
  fetchAnalyticsParticipants,
  fetchSentimentAnalytics,
} from "@/lib/api";

import { Card } from "@/components/ui/card";
import SentimentChart from "@/components/charts/SentimentChart";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  // --- fetch raw results ---
  const topicsRes = await fetchAnalyticsTopics(); // { topics: [...] }
  const participantsRes = await fetchAnalyticsParticipants(); // { participants: [...] }
  const sentimentRes = await fetchSentimentAnalytics(); // { sentimentTrend: [...] }

  // Normalize
  const topics = Array.isArray(topicsRes?.data?.topics)
    ? topicsRes.data.topics
    : [];

  const participants = Array.isArray(participantsRes?.data?.participants)
    ? participantsRes.data.participants
    : [];

  const sentiment = Array.isArray(sentimentRes?.data?.sentimentTrend)
    ? sentimentRes.data.sentimentTrend
    : [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Analytics Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* --- TOPICS --- */}
        <Card className="p-6">
          <h2 className="text-xl mb-3 font-semibold">Top Topics</h2>
          {topics.length === 0 && (
            <p className="italic text-gray-400">No topics found.</p>
          )}
          <ul className="space-y-2">
            {topics.map((t: any) => (
              <li key={t.topic} className="flex justify-between">
                <span>{t.topic}</span>
                <span className="font-semibold">{t.count}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* --- PARTICIPANTS --- */}
        <Card className="p-6">
          <h2 className="text-xl mb-3 font-semibold">Participants Activity</h2>
          {participants.length === 0 && (
            <p className="italic text-gray-400">No participant data.</p>
          )}
          <ul className="space-y-2">
            {participants.map((p: any) => (
              <li key={p.email} className="flex justify-between">
                <span>{p.name}</span>
                <span>{p.meetingsAttended} meetings</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* --- SENTIMENT TREND --- */}
        <Card className="p-6">
          <h2 className="text-xl mb-3 font-semibold">Sentiment Trend</h2>
          <SentimentChart data={sentiment} />
        </Card>
      </div>
    </div>
  );
}
