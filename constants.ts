import { Emotion } from './types';

export const EMOTIONS: Emotion[] = [
  // Positive
  { id: 'joy', label: '기쁨', category: 'positive' },
  { id: 'excited', label: '설렘', category: 'positive' },
  { id: 'proud', label: '뿌듯함', category: 'positive' },
  { id: 'comfortable', label: '편안함', category: 'positive' },
  { id: 'grateful', label: '감사함', category: 'positive' },
  { id: 'relieved', label: '홀가분함', category: 'positive' },
  { id: 'fun', label: '신남', category: 'positive' },
  { id: 'lovely', label: '사랑스러움', category: 'positive' },
  
  // Negative / Sad
  { id: 'sad', label: '슬픔', category: 'negative' },
  { id: 'depressed', label: '우울함', category: 'negative' },
  { id: 'lonely', label: '외로움', category: 'negative' },
  { id: 'lethargic', label: '무기력함', category: 'negative' },
  { id: 'empty', label: '허탈함', category: 'negative' },
  { id: 'missing', label: '그리움', category: 'negative' },
  { id: 'hurt', label: '상처받음', category: 'negative' },

  // Angry / Frustrated
  { id: 'angry', label: '화남', category: 'angry' },
  { id: 'annoyed', label: '짜증', category: 'angry' },
  { id: 'unfair', label: '억울함', category: 'angry' },
  { id: 'frustrated', label: '답답함', category: 'angry' },
  { id: 'hateful', label: '미움', category: 'angry' },

  // Anxious / Fear
  { id: 'anxious', label: '불안', category: 'anxious' },
  { id: 'scared', label: '두려움', category: 'anxious' },
  { id: 'nervous', label: '긴장', category: 'anxious' },
  { id: 'worried', label: '걱정', category: 'anxious' },
  { id: 'confused', label: '혼란스러움', category: 'anxious' },

  // Neutral / Others
  { id: 'shy', label: '부끄러움', category: 'neutral' },
  { id: 'regret', label: '후회', category: 'neutral' },
  { id: 'embarrassed', label: '당황스러움', category: 'neutral' },
  { id: 'tired', label: '지침', category: 'neutral' },
  { id: 'bored', label: '심심함', category: 'neutral' },
];

export const CATEGORY_COLORS: Record<string, string> = {
  positive: 'bg-rose-100 text-rose-700 hover:bg-rose-200 border-rose-200',
  negative: 'bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200',
  angry: 'bg-red-100 text-red-700 hover:bg-red-200 border-red-200',
  anxious: 'bg-purple-100 text-purple-700 hover:bg-purple-200 border-purple-200',
  neutral: 'bg-stone-100 text-stone-700 hover:bg-stone-200 border-stone-200',
};

export const CATEGORY_LABELS: Record<string, string> = {
  positive: '긍정',
  negative: '슬픔',
  angry: '분노',
  anxious: '불안',
  neutral: '기타',
};