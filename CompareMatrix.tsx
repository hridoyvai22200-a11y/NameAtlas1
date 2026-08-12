import React from 'react';
import { Scale, Trash2, Volume2, TrendingUp, Sparkles, AlertCircle } from 'lucide-react';
import { NameItem } from '../types';

interface CompareMatrixProps {
  compareList: NameItem[];
  onRemoveFromCompare: (item: NameItem) => void;
  onClearCompare: () => void;
  onShowToast: (msg: string) => void;
  onGoToGenerator: () => void;
}

export const CompareMatrix: React.FC<CompareMatrixProps> = ({
  compareList,
  onRemoveFromCompare,
  onClearCompare,
  onShowToast,
  onGoToGenerator,
}) => {
  const handleSpeech = (name: string, phonetic: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(name);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    } else {
      onShowToast(`Phonetic: ${phonetic}`);
    }
  };

  if (compareList.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-[#E2E7FF] dark:border-slate-700 p-8 text-center max-w-2xl mx-auto my-8">
        <Scale className="w-12 h-12 text-[#00288E] dark:text-blue-400 mx-auto mb-3" />
        <h2 className="text-2xl font-bold text-[#131B2E] dark:text-white">
          Name Comparison Matrix
        </h2>
        <p className="text-sm text-[#444653] dark:text-slate-300 mt-2 mb-6">
          Compare up to 3 names side-by-side on phonetic rhythm, etymological roots, global popularity, and personality trait synergy.
        </p>
        <button
          onClick={onGoToGenerator}
          className="px-6 py-3 rounded-xl bg-[#00288E] hover:bg-[#1E40AF] text-white font-bold text-sm shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Explore & Select Names to Compare</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-[#E2E7FF] dark:border-slate-700 p-6 shadow-lg shadow-blue-900/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAEDFF] dark:bg-slate-700 text-[#00288E] dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Scale className="w-3.5 h-3.5" />
            <span>SIDE-BY-SIDE ANALYTICS</span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#131B2E] dark:text-white">
            Comparing {compareList.length} Name{compareList.length === 1 ? '' : 's'}
          </h2>
          <p className="text-xs text-[#444653] dark:text-slate-400 mt-0.5">
            Detailed breakdown of phonetic flow, origins, and global popularity.
          </p>
        </div>

        <button
          onClick={onClearCompare}
          className="px-4 py-2 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-300 border border-red-200 dark:border-red-800/50 text-xs font-bold flex items-center gap-1.5 hover:bg-red-100 transition-colors cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear All Comparison</span>
        </button>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {compareList.map((item) => (
          <div
            key={item.id}
            className="bg-white dark:bg-slate-800 rounded-2xl border-2 border-[#00288E]/20 dark:border-blue-500/30 p-6 shadow-md relative flex flex-col justify-between"
          >
            <button
              onClick={() => onRemoveFromCompare(item)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-slate-700 transition-colors"
              title="Remove from comparison"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <div>
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-[#131B2E] dark:text-white">
                  {item.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-mono text-[#444653] dark:text-slate-400">
                    {item.phonetic}
                  </span>
                  <button
                    onClick={() => handleSpeech(item.name, item.phonetic)}
                    className="p-1 rounded bg-[#EAEDFF] dark:bg-slate-700 text-[#00288E] dark:text-blue-300"
                    title="Pronounce"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Origin & Gender */}
              <div className="space-y-3 text-xs mb-6">
                <div className="p-2.5 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#EAEDFF] dark:border-slate-700">
                  <span className="text-slate-400 font-semibold uppercase tracking-wider block text-[10px] mb-0.5">
                    Origin & Heritage
                  </span>
                  <span className="font-bold text-[#00288E] dark:text-blue-300">
                    {item.origin}
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#EAEDFF] dark:border-slate-700">
                  <span className="text-slate-400 font-semibold uppercase tracking-wider block text-[10px] mb-0.5">
                    Gender & Syllables
                  </span>
                  <span className="font-bold text-[#131B2E] dark:text-white">
                    {item.gender} • {item.syllables} Syllables
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#EAEDFF] dark:border-slate-700">
                  <span className="text-slate-400 font-semibold uppercase tracking-wider block text-[10px] mb-0.5">
                    Root Meaning
                  </span>
                  <span className="font-semibold text-[#131B2E] dark:text-slate-200">
                    "{item.meaning}"
                  </span>
                </div>

                {/* Popularity */}
                <div className="p-2.5 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#EAEDFF] dark:border-slate-700">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                      Global Index Score
                    </span>
                    <span className="font-bold text-[#00288E] dark:text-blue-300">
                      {item.popularity}/100
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#00288E] dark:bg-blue-500 rounded-full"
                      style={{ width: `${item.popularity}%` }}
                    />
                  </div>
                </div>

                {/* Personality Traits */}
                <div className="p-2.5 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#EAEDFF] dark:border-slate-700">
                  <span className="text-slate-400 font-semibold uppercase tracking-wider block text-[10px] mb-1">
                    Personality Attributes
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {item.personalityTraits.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-[#E2E7FF] dark:border-slate-700 text-[10px] font-medium text-[#00288E] dark:text-blue-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
