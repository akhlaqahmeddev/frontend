"use client";

import { useState } from "react";
import api from "@/lib/api";

export default function UploadTranscriptPage() {
  const [jsonText, setJsonText] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setMessage("");

      const parsed = JSON.parse(jsonText);

      const res = await api.post("/transcripts", parsed);

      setMessage("Transcript uploaded successfully!");
      setJsonText("");
    } catch (err: any) {
      setMessage("Failed to upload transcript. Check JSON format.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Upload Transcript</h1>

      <p className="mb-4 text-gray-600">
        Paste your transcript JSON here. You can upload **one or multiple** transcripts.
      </p>

      <textarea
        className="w-full h-96 p-4 border rounded-md font-mono text-sm"
        placeholder="Paste transcript JSON array here..."
        value={jsonText}
        onChange={(e) => setJsonText(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
      >
        {loading ? "Uploading..." : "Upload Transcript"}
      </button>

      {message && <p className="mt-3 text-green-600">{message}</p>}
    </div>
  );
}
