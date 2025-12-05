"use client";

import { Card } from "@/components/ui/card";

export default function TranscriptHeader({ transcript }: any) {
  return (
    <Card className="p-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">{transcript.title}</h1>

        <div className="text-gray-500 text-sm">
          <p>
            <strong>Date:</strong>{" "}
            {new Date(transcript.occurredAt).toLocaleString()}
          </p>
          <p>
            <strong>Duration:</strong> {transcript.durationMinutes} min
          </p>
          {transcript.platform && (
            <p>
              <strong>Platform:</strong> {transcript.platform}
            </p>
          )}
          {transcript.recordingUrl && (
            <p>
              <a
                className="text-blue-600 underline hover:text-blue-800"
                href={transcript.recordingUrl}
                target="_blank"
              >
                View Recording
              </a>
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}
