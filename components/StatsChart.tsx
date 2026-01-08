import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { JournalEntry, ChartData } from '../types';
import { EMOTIONS, CATEGORY_COLORS } from '../constants';

interface StatsChartProps {
  entries: JournalEntry[];
}

export const StatsChart: React.FC<StatsChartProps> = ({ entries }) => {
  const data = React.useMemo(() => {
    const counts: Record<string, number> = {};
    
    entries.forEach(entry => {
      entry.selectedEmotions.forEach(emotionId => {
        counts[emotionId] = (counts[emotionId] || 0) + 1;
      });
    });

    // Convert to array and sort by count desc
    const sortedData: ChartData[] = Object.entries(counts)
      .map(([key, value]) => {
        const emotionDef = EMOTIONS.find(e => e.id === key);
        return {
          name: emotionDef?.label || key,
          count: value,
          category: emotionDef?.category || 'neutral'
        };
      })
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // Top 5

    return sortedData;
  }, [entries]);

  if (data.length === 0) {
    return (
      <div className="h-40 flex items-center justify-center text-gray-400 text-sm bg-gray-50/50 rounded-xl">
        아직 데이터가 충분하지 않아요.
      </div>
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <XAxis type="number" hide />
          <YAxis 
            dataKey="name" 
            type="category" 
            tick={{ fill: '#64748b', fontSize: 12 }} 
            width={60}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip 
            cursor={{ fill: 'transparent' }}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={20}>
            {data.map((entry, index) => {
              // Extract color class logic is tricky in inline styles, using hardcoded map for safety or default
              // Simplified color mapping for chart
              const fillColors: Record<string, string> = {
                positive: '#f43f5e', // rose-500
                negative: '#3b82f6', // blue-500
                angry: '#ef4444',    // red-500
                anxious: '#a855f7',  // purple-500
                neutral: '#78716c',  // stone-500
              };
              // @ts-ignore
              return <Cell key={`cell-${index}`} fill={fillColors[entry.category] || '#cbd5e1'} />;
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};