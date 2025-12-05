import axios from "axios";
import TranscriptSummary from "@/components/transcript/TranscriptSummary";
import ParticipantsPanel from "@/components/transcript/ParticipantsPanel";
import TopicsPanel from "@/components/transcript/TopicsPanel";
import ActionItemsPanel from "@/components/transcript/ActionItemsPanel";
import DecisionsPanel from "@/components/transcript/DecisionsPanel";
import EmbeddingsPanel from "@/components/transcript/EmbeddingsPanel";
import SentimentChart from "@/components/charts/SentimentChart";
import { Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";

// 🔥 Fetch Transcript + related data
async function fetchTranscript(id: string) {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  console.log("BASE URL:", base);
  const res = await axios.get(`${base}/transcripts/${id}`);
  return res.data;
}

// 🔥 Fetch Sentiment Timeline (global dataset)
async function fetchSentimentAnalytics() {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  try {
    const res = await axios.get(`${base}/analytics/sentiment`);
    return res.data;
  } catch {
    return [];
  }
}

export default async function TranscriptDetailsPage(props: any) {
  const { id } = await props.params;

  const transcript = await fetchTranscript(id);
  const sentimentData = await fetchSentimentAnalytics();

  return (
    <div className="p-6 space-y-8">
      {/* ========================= HEADER ========================= */}
      <div>
        <h1 className="text-4xl font-bold mb-2">{transcript.title}</h1>
        <p className="text-gray-500">
          {new Date(transcript.occurredAt).toLocaleString()} ·{" "}
          {transcript.durationMinutes} minutes
        </p>
      </div>

      {/* ========================= GRID LAYOUT ========================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ===================== LEFT SIDEBAR ===================== */}
        <div className="space-y-6">
          <TranscriptSummary summary={transcript.summary} />
          <TopicsPanel participants={transcript.topics} />
          <ParticipantsPanel participants={transcript.participants} />
        </div>

        {/* ===================== CENTER MAIN ANALYTICS ===================== */}
        <div className="space-y-6">
          <SentimentChart data={sentimentData} />
          <ActionItemsPanel items={transcript.actionItems} />
          <DecisionsPanel decisions={transcript.decisions} />
        </div>

        {/* ===================== RIGHT SIDEBAR ===================== */}
        <div className="space-y-6">
          <EmbeddingsPanel
            vector={transcript.embedding?.vector ?? []}
          />

          {/* FULL TRANSCRIPT RAW */}
          <Card className="p-6 max-h-[600px] overflow-auto">
            <h2 className="text-xl font-semibold mb-3">Full Transcript</h2>
            <pre className="whitespace-pre-wrap text-gray-700">
              {transcript.transcript}
            </pre>
          </Card>
        </div>
      </div>
    </div>
  );
}
