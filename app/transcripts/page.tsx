import { fetchTranscripts } from "@/lib/api";
import TranscriptCard from "@/components/transcript-card";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function TranscriptsPage() {
  const { data } = await fetchTranscripts();

  return (
    <div>
      {/* Header + Upload Button */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">All Transcripts</h1>

        <Link
          href="/transcripts/upload"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          + Upload Transcript
        </Link>
      </div>

      {/* Transcript Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {data.map((t: any) => (
          <TranscriptCard key={t.id} transcript={t} />
        ))}
      </div>
    </div>
  );
}
