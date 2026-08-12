import React, { useState } from 'react';
import { Heart, Download, Copy, Trash2, Sparkles, Share2 } from 'lucide-react';
import { NameItem } from '../types';
import { NameCard } from './NameCard';

interface FavoritesViewProps {
  favorites: NameItem[];
  onToggleFavorite: (item: NameItem) => void;
  compareList: NameItem[];
  onToggleCompare: (item: NameItem) => void;
  onClearAllFavorites: () => void;
  onShowToast: (msg: string) => void;
  onGoToGenerator: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favorites,
  onToggleFavorite,
  compareList,
  onToggleCompare,
  onClearAllFavorites,
  onShowToast,
  onGoToGenerator,
}) => {
  const [filterText, setFilterText] = useState('');

  const filteredFavorites = favorites.filter(
    (item) =>
      item.name.toLowerCase().includes(filterText.toLowerCase()) ||
      item.origin.toLowerCase().includes(filterText.toLowerCase()) ||
      item.meaning.toLowerCase().includes(filterText.toLowerCase())
  );

  const handleCopyAll = () => {
    if (favorites.length === 0) return;
    const text = favorites
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.origin}) - "${item.meaning}" [IPA: ${item.phonetic}]`
      )
      .join('\n');

    navigator.clipboard.writeText(`My NameAtlas Saved List:\n\n${text}\n\nGenerated with NameAtlas Global Identity`).then(() => {
      onShowToast('Copied all saved names to clipboard!');
    });
  };

  const handleExportTxt = () => {
    if (favorites.length === 0) return;
    const textContent = `NameAtlas - Saved Identity List
Exported on: ${new Date().toLocaleDateString()}
Total Names: ${favorites.length}

==================================================
${favorites
  .map(
    (item, idx) => `
${idx + 1}. ${item.name} (${item.origin})
   Phonetic: ${item.phonetic}
   Gender: ${item.gender}
   Meaning: ${item.meaning}
   Cultural Context: ${item.culturalStory}
   Traits: ${item.personalityTraits.join(', ')}
   Popularity: ${item.popularity}/100
--------------------------------------------------`
  )
  .join('')}`;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NameAtlas_Saved_Names_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    onShowToast('Exported saved names to text file!');
  };

  if (favorites.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-[#E2E7FF] dark:border-slate-700 p-8 text-center max-w-2xl mx-auto my-8">
        <Heart className="w-12 h-12 text-pink-500 mx-auto mb-3" />
        <h2 className="text-2xl font-bold text-[#131B2E] dark:text-white">
          Your Saved Favorites List is Empty
        </h2>
        <p className="text-sm text-[#444653] dark:text-slate-300 mt-2 mb-6">
          Click the heart icon on any name card to save it to your personal identity shortlist for later comparison and export.
        </p>
        <button
          onClick={onGoToGenerator}
          className="px-6 py-3 rounded-xl bg-[#00288E] hover:bg-[#1E40AF] text-white font-bold text-sm shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Discover Names Now</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-[#E2E7FF] dark:border-slate-700 p-6 shadow-lg shadow-blue-900/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Heart className="w-3.5 h-3.5 fill-pink-500" />
            <span>PERSONAL SHORTLIST</span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#131B2E] dark:text-white">
            Saved Favorites ({favorites.length})
          </h2>
          <p className="text-xs text-[#444653] dark:text-slate-400 mt-0.5">
            Your curated collection of global names, meanings, and phonetics.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleCopyAll}
            className="px-3.5 py-2 rounded-xl bg-[#EAEDFF] dark:bg-slate-700 hover:bg-[#E2E7FF] text-[#00288E] dark:text-blue-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy All</span>
          </button>

          <button
            onClick={handleExportTxt}
            className="px-3.5 py-2 rounded-xl bg-[#00288E] hover:bg-[#1E40AF] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Text File</span>
          </button>

          <button
            onClick={onClearAllFavorites}
            className="px-3.5 py-2 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-300 border border-red-200 dark:border-red-800/50 text-xs font-bold flex items-center gap-1.5 hover:bg-red-100 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Shortlist</span>
          </button>
        </div>
      </div>

      {/* Filter Input */}
      {favorites.length > 3 && (
        <div className="max-w-md">
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter saved names by keyword or origin..."
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-[#131B2E] dark:text-white text-sm focus:ring-2 focus:ring-[#00288E] focus:outline-none"
          />
        </div>
      )}

      {/* Grid of Saved Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFavorites.map((item) => (
          <NameCard
            key={item.id}
            item={item}
            isFavorite={true}
            onToggleFavorite={onToggleFavorite}
            isComparing={compareList.some((c) => c.name === item.name)}
            onToggleCompare={onToggleCompare}
            onShowToast={onShowToast}
          />
        ))}
      </div>
    </div>
  );
};
