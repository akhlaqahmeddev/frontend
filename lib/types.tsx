export interface Transcript {
  id: string;
  title: string;
  occurredAt: string;
  durationMinutes: number;
  participants: Participant[];
  summary?: string;
  sentiment?: string;
  topics: Topic[];
  actionItems: ActionItem[];
  decisions: Decision[];
}

export interface Participant {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface Topic { id: string; name: string; }
export interface ActionItem { id: string; text: string; }
export interface Decision { id: string; text: string; }
