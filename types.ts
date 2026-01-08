export interface Emotion {
  id: string;
  label: string;
  category: 'positive' | 'negative' | 'neutral' | 'anxious' | 'angry';
}

export interface JournalEntry {
  id: string;
  timestamp: number;
  dateString: string;
  selectedEmotions: string[];
  context: string;
  aiAnalysis?: string;
  isLoadingAnalysis: boolean;
}

export type ViewState = 'home' | 'select-emotion' | 'write-context' | 'view-entry';

export interface ChartData {
  name: string;
  count: number;
}