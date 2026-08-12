import React, { useState } from 'react';
import { Sparkles, RotateCcw, SlidersHorizontal, AlertCircle, Wand2 } from 'lucide-react';
import { FilterOptions } from '../types';
import { CountrySelect } from './CountrySelect';
import { COUNTRIES } from '../data/countries';

interface NameGeneratorProps {
  onGenerate: (filters: FilterOptions) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const STYLES = [
  'All Styles',
  'Modern',
  'Classic',
  'Royal',
  'Nature',
  'Minimalist',
  'Mythological',
  'Spiritual',
];

const GENDERS = ['Any Gender', 'Female', 'Male', 'Unisex', 'Non-binary'];

const VIBE_CHIPS = ['Elegant', 'Powerful', 'Cute', 'Mysterious', 'Nature'];

const DEFAULT_FILTERS: FilterOptions = {
  origin: 'All Origins',
  gender: 'Any Gender',
  style: 'All Styles',
  startLetter: '',
  syllables: 'Any',
  prompt: '',
  nameLength: 'Any',
  vibeChip: undefined,
};

export const NameGenerator: React.FC<NameGeneratorProps> = ({
  onGenerate,
  isLoading,
  error,
}) => {
  const [filters, setFilters] = useState<FilterOptions>(DEFAULT_FILTERS);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(filters);
  };

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const handleSurpriseMe = () => {
    const randomCountryObj = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
    const randomOrigin = randomCountryObj.name;
    const randomGender = GENDERS[Math.floor(Math.random() * (GENDERS.length - 1)) + 1];
    const randomStyle = STYLES[Math.floor(Math.random() * (STYLES.length - 1)) + 1];
    const randomVibe = VIBE_CHIPS[Math.floor(Math.random() * VIBE_CHIPS.length)];
    const randomLength = (['Short', 'Medium', 'Long'] as const)[Math.floor(Math.random() * 3)];

    const surpriseFilters: FilterOptions = {
      origin: randomOrigin,
      gender: randomGender,
      style: randomStyle,
      startLetter: '',
      syllables: 'Any',
      prompt: `${randomVibe.toLowerCase()} name with rich roots`,
      nameLength: randomLength,
      vibeChip: randomVibe,
    };

    setFilters(surpriseFilters);
    onGenerate(surpriseFilters);
  };

  const handleChipClick = (chip: string) => {
    setFilters((prev) => ({
      ...prev,
      vibeChip: prev.vibeChip === chip ? undefined : chip,
    }));
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-[#E2E7FF] dark:border-slate-700 p-6 shadow-lg shadow-blue-900/5 mb-8 transition-colors">
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#EAEDFF] dark:border-slate-700">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#EAEDFF] dark:bg-slate-700 text-[#00288E] dark:text-blue-300 flex items-center justify-center">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#131B2E] dark:text-white">
              AI Name Generator Filter
            </h2>
            <p className="text-xs text-[#444653] dark:text-slate-400">
              Customize cultural roots, phonetic rhythm, and identity traits
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#444653] dark:text-slate-300 hover:bg-[#EAEDFF] dark:hover:bg-slate-700 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/50 flex items-center gap-3 text-red-700 dark:text-red-300 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* 1. Cultural Origin / World Country Database */}
          <CountrySelect
            value={filters.origin}
            onChange={(val) => setFilters({ ...filters, origin: val })}
          />

          {/* 2. Gender Spectrum */}
          <div>
            <label className="block text-xs font-semibold text-[#131B2E] dark:text-slate-200 uppercase tracking-wider mb-2">
              Gender Spectrum
            </label>
            <select
              value={filters.gender}
              onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 text-[#131B2E] dark:text-white text-sm focus:ring-2 focus:ring-[#00288E] focus:outline-none transition-all"
            >
              {GENDERS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Aesthetic Vibe */}
          <div>
            <label className="block text-xs font-semibold text-[#131B2E] dark:text-slate-200 uppercase tracking-wider mb-2">
              Aesthetic Vibe
            </label>
            <select
              value={filters.style}
              onChange={(e) => setFilters({ ...filters, style: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 text-[#131B2E] dark:text-white text-sm focus:ring-2 focus:ring-[#00288E] focus:outline-none transition-all"
            >
              {STYLES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Starts With Letter */}
          <div>
            <label className="block text-xs font-semibold text-[#131B2E] dark:text-slate-200 uppercase tracking-wider mb-2">
              Starts With Letter
            </label>
            <input
              type="text"
              maxLength={2}
              placeholder="e.g. A, K, S (Optional)"
              value={filters.startLetter}
              onChange={(e) => setFilters({ ...filters, startLetter: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 text-[#131B2E] dark:text-white text-sm focus:ring-2 focus:ring-[#00288E] focus:outline-none transition-all"
            />
          </div>

          {/* 5. Syllable Count */}
          <div>
            <label className="block text-xs font-semibold text-[#131B2E] dark:text-slate-200 uppercase tracking-wider mb-2">
              Syllable Count
            </label>
            <select
              value={filters.syllables}
              onChange={(e) => setFilters({ ...filters, syllables: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 text-[#131B2E] dark:text-white text-sm focus:ring-2 focus:ring-[#00288E] focus:outline-none transition-all"
            >
              <option value="Any">Any Syllables</option>
              <option value="1">1 Syllable (e.g. Zayd)</option>
              <option value="2">2 Syllables (e.g. Kenzo, Sora)</option>
              <option value="3">3 Syllables (e.g. Amara, Mateo)</option>
              <option value="4">4+ Syllables (e.g. Ailani)</option>
            </select>
          </div>

          {/* Improvement 2: Name Length Selector */}
          <div>
            <label className="block text-xs font-semibold text-[#131B2E] dark:text-slate-200 uppercase tracking-wider mb-2">
              Name Length
            </label>
            <div className="grid grid-cols-4 gap-1 p-1 bg-[#FAF8FF] dark:bg-slate-900 rounded-xl border border-[#CBD5E1] dark:border-slate-700 h-[42px] items-center">
              {(['Any', 'Short', 'Medium', 'Long'] as const).map((len) => {
                const active = (filters.nameLength || 'Any') === len;
                return (
                  <button
                    key={len}
                    type="button"
                    onClick={() => setFilters({ ...filters, nameLength: len })}
                    className={`py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      active
                        ? 'bg-[#00288E] dark:bg-blue-600 text-white shadow-sm'
                        : 'text-[#444653] dark:text-slate-300 hover:bg-[#EAEDFF] dark:hover:bg-slate-800'
                    }`}
                  >
                    {len}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 6. Specific Meaning / Theme & Improvement 1: Name Vibe Quick Chips */}
        <div>
          <label className="block text-xs font-semibold text-[#131B2E] dark:text-slate-200 uppercase tracking-wider mb-2">
            Specific Meaning / Theme
          </label>
          <input
            type="text"
            placeholder="e.g., 'gentle strength', 'ocean breeze'"
            value={filters.prompt}
            onChange={(e) => setFilters({ ...filters, prompt: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 text-[#131B2E] dark:text-white text-sm focus:ring-2 focus:ring-[#00288E] focus:outline-none transition-all"
          />

          {/* Quick Chips */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#444653] dark:text-slate-400">
              Name Vibe:
            </span>
            {VIBE_CHIPS.map((chip) => {
              const isActive = filters.vibeChip === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleChipClick(chip)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#00288E] dark:bg-blue-600 text-white shadow-sm ring-2 ring-offset-1 ring-[#00288E] dark:ring-blue-500'
                      : 'bg-[#EAEDFF] dark:bg-slate-700 text-[#00288E] dark:text-blue-300 hover:bg-[#E2E7FF] dark:hover:bg-slate-600'
                  }`}
                >
                  ✨ {chip}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons: Improvement 3: Secondary Surprise Me + Generate */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-3 border-t border-[#EAEDFF] dark:border-slate-700">
          <button
            type="button"
            disabled={isLoading}
            onClick={handleSurpriseMe}
            className="w-full sm:w-auto px-5 py-3 rounded-xl border-2 border-[#00288E] dark:border-blue-500 text-[#00288E] dark:text-blue-300 hover:bg-[#EAEDFF] dark:hover:bg-slate-700/60 font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            <Wand2 className="w-4 h-4 text-[#00288E] dark:text-blue-300" />
            <span>✨ Surprise Me</span>
          </button>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#00288E] hover:bg-[#1E40AF] dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-bold text-sm shadow-md shadow-blue-900/10 flex items-center justify-center gap-2 disabled:opacity-60 transition-all cursor-pointer"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Generating Global Names...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-blue-200" />
                <span>Generate Custom Names</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
