"use client";

import { useState } from "react";
import api from "@/lib/api";
import TranscriptCard from "@/components/transcript-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    if (!query.trim()) return;
    const res = await api.get(`/search?q=${query}`);
    setResults(res.data);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Semantic Search</h1>

      <div className="flex gap-3 mb-6">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search meetings by meaning..."
        />
        <Button onClick={handleSearch}>Search</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {results.map((t: any) => (
          <TranscriptCard key={t.id} transcript={t} />
        ))}
      </div>
    </div>
  );
}
