import React from 'react';
import { CATEGORY_COLORS } from '../constants';
import { Emotion } from '../types';

interface EmotionChipProps {
  emotion: Emotion;
  selected: boolean;
  onClick: (id: string) => void;
}

export const EmotionChip: React.FC<EmotionChipProps> = ({ emotion, selected, onClick }) => {
  const baseStyle = CATEGORY_COLORS[emotion.category];
  
  return (
    <button
      onClick={() => onClick(emotion.id)}
      className={`
        px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border
        ${selected 
          ? 'ring-2 ring-offset-1 ring-gray-400 scale-105 shadow-md ' + baseStyle
          : 'bg-white border-gray-100 text-gray-500 hover:scale-105 hover:bg-gray-50'
        }
      `}
    >
      {emotion.label}
    </button>
  );
};