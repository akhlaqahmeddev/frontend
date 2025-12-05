import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function TranscriptCard({ transcript }: { transcript: any }) {
  return (
    <Link href={`/transcripts/${transcript.id}`}>
      <Card className="p-4 cursor-pointer hover:bg-gray-50">
        <h2 className="font-semibold text-lg">{transcript.title}</h2>
        <p className="text-sm text-gray-500">
          {new Date(transcript.occurredAt).toLocaleString()}
        </p>

        <div className="mt-2 flex gap-2 flex-wrap">
          {transcript.topics.slice(0, 3).map((t: any) => (
            <Badge key={t.id}>{t.name}</Badge>
          ))}
        </div>
      </Card>
    </Link>
  );
}
