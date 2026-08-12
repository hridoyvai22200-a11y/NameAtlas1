import React, { useState } from 'react';
import { Search, Sparkles, BookOpen, AlertCircle } from 'lucide-react';
import { NameItem } from '../types';
import { NameCard } from './NameCard';

interface NameMeaningLookupProps {
  onLookup: (query: string) => Promise<void>;
  searchResults: NameItem[];
  isLoading: boolean;
  favorites: NameItem[];
  onToggleFavorite: (item: NameItem) => void;
  compareList: NameItem[];
  onToggleCompare: (item: NameItem) => void;
  onShowToast: (msg: string) => void;
  initialQuery?: string;
}

const POPULAR_THEMES = ['Light', 'Peace', 'Warrior', 'Royal', 'Water', 'Sky', 'Wisdom', 'Flora', 'Joy'];
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const NameMeaningLookup: React.FC<NameMeaningLookupProps> = ({
  onLookup,
  searchResults,
  isLoading,
  favorites,
  onToggleFavorite,
  compareList,
  onToggleCompare,
  onShowToast,
  initialQuery = '',
}) => {
  const [query, setQuery] = useState(initialQuery);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onLookup(query.trim());
    }
  };

  const handleTagClick = (tag: string) => {
    setQuery(tag);
    onLookup(tag);
  };

  const handleLetterClick = (letter: string) => {
    setQuery(letter);
    onLookup(letter);
  };

  return (
    <div className="space-y-8">
      {/* Search Header Box */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-[#E2E7FF] dark:border-slate-700 p-6 shadow-lg shadow-blue-900/5">
        <div className="max-w-3xl mx-auto text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAEDFF] dark:bg-slate-700 text-[#00288E] dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>ETYMOLOGY ARCHIVE & AI RESEARCH</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#131B2E] dark:text-white">
            Name Meaning & Origin Lookup
          </h2>
          <p className="text-sm text-[#444653] dark:text-slate-300 mt-1">
            Search any name or keyword to discover its root meaning, IPA pronunciation, cultural story, and global usage.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter name or theme (e.g., 'Amara', 'Koa', 'wisdom')..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 text-[#131B2E] dark:text-white text-sm focus:ring-2 focus:ring-[#00288E] focus:outline-none transition-all"
            />
            <Search className="w-5 h-5 text-[#757684] dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-3.5 rounded-xl bg-[#00288E] hover:bg-[#1E40AF] dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-bold text-sm shadow-sm flex items-center gap-2 disabled:opacity-50 shrink-0 cursor-pointer"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Search</span>
              </>
            )}
          </button>
        </form>

        {/* Popular Tags */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="font-semibold text-[#444653] dark:text-slate-400 mr-1">Popular Themes:</span>
          {POPULAR_THEMES.map((theme) => (
            <button
              key={theme}
              onClick={() => handleTagClick(theme)}
              className="px-2.5 py-1 rounded-lg bg-[#EAEDFF] dark:bg-slate-700 hover:bg-[#E2E7FF] text-[#00288E] dark:text-blue-200 font-medium transition-colors cursor-pointer"
            >
              #{theme}
            </button>
          ))}
        </div>

        {/* Alphabet Quick Filter */}
        <div className="mt-4 pt-4 border-t border-[#EAEDFF] dark:border-slate-700 flex flex-wrap justify-center gap-1">
          {ALPHABET.map((letter) => (
            <button
              key={letter}
              onClick={() => handleLetterClick(letter)}
              className="w-7 h-7 rounded-md bg-[#FAF8FF] dark:bg-slate-900 border border-[#E2E7FF] dark:border-slate-700 hover:bg-[#00288E] hover:text-white dark:hover:bg-blue-600 text-[11px] font-bold transition-all"
            >
              {letter}
            </button>
          ))}
        </div>
      </div>

      {/* Results Section */}
      <div>
        {isLoading ? (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-2xl border border-[#E2E7FF] dark:border-slate-700 p-8">
            <div className="w-10 h-10 border-4 border-[#00288E] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-base font-bold text-[#131B2E] dark:text-white">
              Analyzing Etymology Archives & Cultural Root DB...
            </p>
            <p className="text-xs text-[#444653] dark:text-slate-400 mt-1">
              Extracting IPA phonetics, cultural origins, and historical context.
            </p>
          </div>
        ) : searchResults.length > 0 ? (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#131B2E] dark:text-white">
                Found {searchResults.length} Match{searchResults.length === 1 ? '' : 'es'}
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchResults.map((item) => (
                <NameCard
                  key={item.id}
                  item={item}
                  isFavorite={favorites.some((f) => f.name === item.name)}
                  onToggleFavorite={onToggleFavorite}
                  isComparing={compareList.some((c) => c.name === item.name)}
                  onToggleCompare={onToggleCompare}
                  onShowToast={onShowToast}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-2xl border border-[#E2E7FF] dark:border-slate-700 p-8">
            <AlertCircle className="w-10 h-10 text-[#757684] mx-auto mb-3" />
            <h3 className="text-base font-bold text-[#131B2E] dark:text-white">
              No matching names found for "{query}"
            </h3>
            <p className="text-xs text-[#444653] dark:text-slate-400 mt-1 max-w-md mx-auto">
              Try searching for a broader term like 'light', 'warrior', 'peace', or choose a starting letter above.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
