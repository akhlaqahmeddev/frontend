import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3005/api",
});

// ---------- HELPERS ----------
export const fetchTranscripts = () => api.get("/transcripts");
export const fetchTranscriptById = (id: string) => api.get(`/transcripts/${id}`);
export const searchTranscripts = (q: string) => api.get(`/search?q=${q}`);
export const fetchAnalyticsTopics = () => api.get("/analytics/topics");
export const fetchAnalyticsParticipants = () => api.get("/analytics/participants");
export const fetchGraphConnections = () => api.get("/graph/connections");
export const fetchSentimentAnalytics = () => api.get("/analytics/sentiment");

export default api;
