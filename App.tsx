import React, { useState, useEffect, useMemo } from 'react';
import { 
  BookHeart, 
  Plus, 
  ChevronLeft, 
  Send, 
  Sparkles, 
  Calendar,
  X,
  History,
  TrendingUp
} from 'lucide-react';

import { EMOTIONS } from './constants';
import { JournalEntry, ViewState } from './types';
import { analyzeEmotionEntry } from './services/geminiService';
import { EmotionChip } from './components/EmotionChip';
import { Button } from './components/Button';
import { StatsChart } from './components/StatsChart';

const App: React.FC = () => {
  // State
  const [view, setView] = useState<ViewState>('home');
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  
  // Selection State for New Entry
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [context, setContext] = useState('');
  const [activeEntryId, setActiveEntryId] = useState<string | null>(null);

  // Load data on mount
  useEffect(() => {
    const saved = localStorage.getItem('mindlog_entries');
    if (saved) {
      try {
        setEntries(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse entries", e);
      }
    }
  }, []);

  // Save data on change
  useEffect(() => {
    localStorage.setItem('mindlog_entries', JSON.stringify(entries));
  }, [entries]);

  // Handlers
  const handleStartEntry = () => {
    setSelectedEmotions([]);
    setContext('');
    setView('select-emotion');
  };

  const toggleEmotion = (id: string) => {
    setSelectedEmotions(prev => 
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  };

  const handleContextSubmit = async () => {
    if (selectedEmotions.length === 0 || !context.trim()) return;

    const newId = crypto.randomUUID();
    const newEntry: JournalEntry = {
      id: newId,
      timestamp: Date.now(),
      dateString: new Date().toLocaleDateString('ko-KR', { 
        year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' 
      }),
      selectedEmotions,
      context,
      isLoadingAnalysis: true
    };

    setEntries(prev => [newEntry, ...prev]);
    setActiveEntryId(newId);
    setView('view-entry');

    // Trigger AI Analysis
    const analysis = await analyzeEmotionEntry(
      selectedEmotions.map(id => EMOTIONS.find(e => e.id === id)?.label || id),
      context
    );

    setEntries(prev => prev.map(entry => 
      entry.id === newId 
        ? { ...entry, aiAnalysis: analysis, isLoadingAnalysis: false } 
        : entry
    ));
  };

  const handleDeleteEntry = (id: string) => {
    if (confirm('정말로 이 기록을 삭제하시겠습니까?')) {
      setEntries(prev => prev.filter(e => e.id !== id));
      if (view === 'view-entry') setView('home');
    }
  };

  const activeEntry = useMemo(() => 
    entries.find(e => e.id === activeEntryId), 
  [entries, activeEntryId]);

  // Render Helpers
  const renderHome = () => (
    <div className="max-w-md mx-auto w-full pb-20 animate-fade-in">
      <header className="flex justify-between items-center mb-8 pt-4 px-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <BookHeart className="text-rose-500" />
            마음 기록
          </h1>
          <p className="text-slate-500 text-sm mt-1">오늘 당신의 마음은 어떤가요?</p>
        </div>
      </header>

      {/* Top Action Card */}
      <div className="px-4 mb-8">
        <div className="bg-gradient-to-br from-rose-500 to-orange-400 rounded-2xl p-6 text-white shadow-lg shadow-rose-200">
          <h2 className="text-lg font-bold mb-2">새로운 기록 남기기</h2>
          <p className="text-white/90 text-sm mb-6 leading-relaxed">
            감정을 단어로 표현하는 것만으로도<br/>마음이 한결 가벼워질 수 있어요.
          </p>
          <Button 
            onClick={handleStartEntry}
            className="w-full bg-white text-rose-600 hover:bg-rose-50 border-none shadow-none"
          >
            <Plus size={18} />
            기록 시작하기
          </Button>
        </div>
      </div>

      {/* Stats Section */}
      {entries.length > 0 && (
        <div className="px-4 mb-8">
           <div className="flex items-center gap-2 mb-4 text-slate-700 font-semibold">
            <TrendingUp size={18} />
            <span>최근 감정 통계</span>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
            <StatsChart entries={entries} />
          </div>
        </div>
      )}

      {/* Recent List */}
      <div className="px-4">
        <div className="flex items-center gap-2 mb-4 text-slate-700 font-semibold">
          <History size={18} />
          <span>지난 기록들</span>
        </div>
        
        {entries.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200">
            <p className="text-slate-400">아직 기록된 마음이 없어요.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {entries.map(entry => (
              <div 
                key={entry.id}
                onClick={() => { setActiveEntryId(entry.id); setView('view-entry'); }}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-md">
                    {entry.dateString}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {entry.selectedEmotions.slice(0, 3).map(eId => {
                    const em = EMOTIONS.find(def => def.id === eId);
                    return em ? (
                      <span key={eId} className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">
                        #{em.label}
                      </span>
                    ) : null;
                  })}
                  {entry.selectedEmotions.length > 3 && (
                    <span className="text-xs px-2 py-1 rounded-full bg-slate-50 text-slate-400">
                      +{entry.selectedEmotions.length - 3}
                    </span>
                  )}
                </div>
                <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed serif group-hover:text-slate-800 transition-colors">
                  {entry.context}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderSelectEmotion = () => (
    <div className="max-w-md mx-auto w-full min-h-screen flex flex-col bg-white">
      <div className="sticky top-0 bg-white/80 backdrop-blur-md z-10 px-4 py-4 border-b border-slate-100 flex items-center justify-between">
        <button onClick={() => setView('home')} className="p-2 hover:bg-slate-100 rounded-full">
          <ChevronLeft className="text-slate-600" />
        </button>
        <span className="font-semibold text-slate-800">감정 선택</span>
        <div className="w-10" /> {/* Spacer */}
      </div>

      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-2 text-slate-800">
          지금 느껴지는 감정을<br/>모두 선택해주세요.
        </h2>
        <p className="text-slate-500 mb-8">솔직한 마음을 들여다보는 것이 시작이에요.</p>

        <div className="flex flex-wrap gap-3 mb-24">
          {EMOTIONS.map(emotion => (
            <EmotionChip 
              key={emotion.id}
              emotion={emotion}
              selected={selectedEmotions.includes(emotion.id)}
              onClick={toggleEmotion}
            />
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent max-w-md mx-auto">
        <Button 
          onClick={() => setView('write-context')}
          disabled={selectedEmotions.length === 0}
          className="w-full"
        >
          다음으로
          <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full ml-1">
            {selectedEmotions.length}개 선택됨
          </span>
        </Button>
      </div>
    </div>
  );

  const renderWriteContext = () => (
    <div className="max-w-md mx-auto w-full min-h-screen flex flex-col bg-slate-50">
      <div className="sticky top-0 bg-slate-50/80 backdrop-blur-md z-10 px-4 py-4 flex items-center justify-between">
        <button onClick={() => setView('select-emotion')} className="p-2 hover:bg-slate-200 rounded-full">
          <ChevronLeft className="text-slate-600" />
        </button>
        <span className="font-semibold text-slate-800">상황 기록</span>
        <div className="w-10" />
      </div>

      <div className="flex-1 p-6">
        <div className="mb-6 flex flex-wrap gap-2">
          {selectedEmotions.map(id => {
             const em = EMOTIONS.find(e => e.id === id);
             return em ? (
               <span key={id} className="bg-white border border-slate-200 text-slate-600 px-3 py-1 rounded-full text-sm shadow-sm">
                 {em.label}
               </span>
             ) : null;
          })}
        </div>

        <h2 className="text-xl font-bold mb-4 text-slate-800">
          어떤 상황에서<br/>이런 감정이 들었나요?
        </h2>
        
        <textarea
          value={context}
          onChange={(e) => setContext(e.target.value)}
          placeholder="자세하게 적을수록 마음을 이해하는 데 도움이 돼요. (예: 오늘 회사 회의 시간에 발표를 했는데 너무 떨려서 말이 제대로 안 나왔어...)"
          className="w-full h-64 p-5 rounded-2xl border-none focus:ring-2 focus:ring-rose-200 bg-white shadow-sm resize-none text-slate-700 leading-relaxed text-lg placeholder:text-slate-300 outline-none"
        />
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent max-w-md mx-auto">
        <Button 
          onClick={handleContextSubmit}
          disabled={!context.trim()}
          className="w-full"
        >
          <Send size={18} />
          기록 완료하기
        </Button>
      </div>
    </div>
  );

  const renderEntryView = () => {
    if (!activeEntry) return null;

    return (
      <div className="max-w-md mx-auto w-full min-h-screen bg-white">
        <div className="sticky top-0 bg-white/90 backdrop-blur-md z-20 px-4 py-4 border-b border-slate-100 flex items-center justify-between">
          <button onClick={() => setView('home')} className="p-2 hover:bg-slate-100 rounded-full">
            <X className="text-slate-600" />
          </button>
          <span className="font-medium text-slate-500 text-sm">{activeEntry.dateString}</span>
          <button 
            onClick={() => handleDeleteEntry(activeEntry.id)}
            className="text-xs text-red-400 hover:text-red-600 px-2"
          >
            삭제
          </button>
        </div>

        <div className="p-6 pb-24">
          {/* User's Input Section */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {activeEntry.selectedEmotions.map(id => {
                const em = EMOTIONS.find(e => e.id === id);
                return em ? (
                  <span key={id} className={`
                    px-3 py-1 rounded-full text-sm font-medium border
                    ${id === 'joy' ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-slate-50 text-slate-600 border-slate-100'}
                  `}>
                    {em.label}
                  </span>
                ) : null;
              })}
            </div>
            <p className="text-slate-800 leading-8 serif text-lg whitespace-pre-wrap">
              {activeEntry.context}
            </p>
          </div>

          <hr className="border-slate-100 my-8" />

          {/* AI Analysis Section */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Sparkles size={64} className="text-indigo-500" />
            </div>
            
            <h3 className="text-indigo-800 font-bold mb-4 flex items-center gap-2">
              <Sparkles size={18} className="text-indigo-500" />
              마음 돌봄 AI의 메세지
            </h3>

            {activeEntry.isLoadingAnalysis ? (
              <div className="py-8 text-center">
                <div className="animate-spin w-8 h-8 border-4 border-indigo-200 border-t-indigo-500 rounded-full mx-auto mb-4"></div>
                <p className="text-indigo-400 text-sm animate-pulse">마음을 깊이 들여다보고 있어요...</p>
              </div>
            ) : (
              <div className="text-slate-700 leading-relaxed text-sm whitespace-pre-wrap animate-fade-in-up">
                {activeEntry.aiAnalysis}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-rose-100">
      {view === 'home' && renderHome()}
      {view === 'select-emotion' && renderSelectEmotion()}
      {view === 'write-context' && renderWriteContext()}
      {view === 'view-entry' && renderEntryView()}
      
      {/* Global CSS for animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;