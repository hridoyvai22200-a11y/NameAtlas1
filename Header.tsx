import React from 'react';
import { Compass, Sparkles, Search, Globe2, Scale, Heart, Moon, Sun } from 'lucide-react';
import { ActiveTab } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  favoriteCount: number;
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  favoriteCount,
  darkMode,
  setDarkMode,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF8FF]/90 dark:bg-[#0F172A]/90 backdrop-blur-md border-b border-[#E2E7FF] dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <div
          onClick={() => setActiveTab('generator')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00288E] to-[#1E40AF] text-white flex items-center justify-center shadow-md shadow-blue-900/10 group-hover:scale-105 transition-transform">
            <Compass className="w-6 h-6 text-blue-100" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-bold tracking-tight text-[#00288E] dark:text-blue-400">
                NameAtlas
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-semibold tracking-wider text-[#00288E] bg-[#DBEAFE] dark:bg-blue-900/50 dark:text-blue-200 rounded-full">
                GLOBAL IDENTITY
              </span>
            </div>
            <p className="text-xs text-[#444653] dark:text-slate-400 font-medium hidden sm:block">
              Etymology & Cultural Discovery Engine
            </p>
          </div>
        </div>

        {/* Navigation Tabs (Desktop & Tablet) */}
        <nav className="hidden md:flex items-center gap-1 bg-[#EAEDFF]/80 dark:bg-slate-800/80 p-1.5 rounded-xl border border-[#E2E7FF] dark:border-slate-700">
          <button
            onClick={() => setActiveTab('generator')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'generator'
                ? 'bg-[#00288E] text-white shadow-sm'
                : 'text-[#444653] dark:text-slate-300 hover:text-[#00288E] dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Generator</span>
          </button>

          <button
            onClick={() => setActiveTab('lookup')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'lookup'
                ? 'bg-[#00288E] text-white shadow-sm'
                : 'text-[#444653] dark:text-slate-300 hover:text-[#00288E] dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Meaning Lookup</span>
          </button>

          <button
            onClick={() => setActiveTab('explorer')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'explorer'
                ? 'bg-[#00288E] text-white shadow-sm'
                : 'text-[#444653] dark:text-slate-300 hover:text-[#00288E] dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
            }`}
          >
            <Globe2 className="w-4 h-4" />
            <span>Cultural Regions</span>
          </button>

          <button
            onClick={() => setActiveTab('compare')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'compare'
                ? 'bg-[#00288E] text-white shadow-sm'
                : 'text-[#444653] dark:text-slate-300 hover:text-[#00288E] dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>Compare</span>
          </button>

          <button
            onClick={() => setActiveTab('favorites')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all relative ${
              activeTab === 'favorites'
                ? 'bg-[#00288E] text-white shadow-sm'
                : 'text-[#444653] dark:text-slate-300 hover:text-[#00288E] dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Favorites</span>
            {favoriteCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 text-[10px] font-bold bg-pink-500 text-white rounded-full">
                {favoriteCount}
              </span>
            )}
          </button>
        </nav>

        {/* Right side controls (Dark mode toggle & Mobile Favorites button) */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('favorites')}
            className="md:hidden relative p-2 rounded-lg text-[#00288E] dark:text-blue-400 bg-[#EAEDFF] dark:bg-slate-800"
            aria-label="View Favorites"
          >
            <Heart className="w-5 h-5" />
            {favoriteCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center text-[10px] font-bold bg-pink-500 text-white rounded-full">
                {favoriteCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setDarkMode((prev) => !prev)}
            className="p-2 rounded-xl text-[#00288E] dark:text-amber-300 bg-[#EAEDFF] dark:bg-slate-800 hover:bg-[#E2E7FF] dark:hover:bg-slate-700 transition-colors"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Tab Scroll Bar */}
      <div className="md:hidden flex items-center gap-1 overflow-x-auto px-4 py-2 border-t border-[#EAEDFF] dark:border-slate-800 no-scrollbar">
        <button
          onClick={() => setActiveTab('generator')}
          className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
            activeTab === 'generator'
              ? 'bg-[#00288E] text-white'
              : 'bg-[#EAEDFF] dark:bg-slate-800 text-[#444653] dark:text-slate-300'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Generator</span>
        </button>

        <button
          onClick={() => setActiveTab('lookup')}
          className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
            activeTab === 'lookup'
              ? 'bg-[#00288E] text-white'
              : 'bg-[#EAEDFF] dark:bg-slate-800 text-[#444653] dark:text-slate-300'
          }`}
        >
          <Search className="w-3.5 h-3.5" />
          <span>Lookup</span>
        </button>

        <button
          onClick={() => setActiveTab('explorer')}
          className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
            activeTab === 'explorer'
              ? 'bg-[#00288E] text-white'
              : 'bg-[#EAEDFF] dark:bg-slate-800 text-[#444653] dark:text-slate-300'
          }`}
        >
          <Globe2 className="w-3.5 h-3.5" />
          <span>Cultural Regions</span>
        </button>

        <button
          onClick={() => setActiveTab('compare')}
          className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
            activeTab === 'compare'
              ? 'bg-[#00288E] text-white'
              : 'bg-[#EAEDFF] dark:bg-slate-800 text-[#444653] dark:text-slate-300'
          }`}
        >
          <Scale className="w-3.5 h-3.5" />
          <span>Compare</span>
        </button>

        <button
          onClick={() => setActiveTab('favorites')}
          className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
            activeTab === 'favorites'
              ? 'bg-[#00288E] text-white'
              : 'bg-[#EAEDFF] dark:bg-slate-800 text-[#444653] dark:text-slate-300'
          }`}
        >
          <Heart className="w-3.5 h-3.5" />
          <span>Saved ({favoriteCount})</span>
        </button>
      </div>
    </header>
  );
};
