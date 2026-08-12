import React, { useState } from 'react';
import { Search, Sparkles, BookOpen, Compass, ArrowRight } from 'lucide-react';

interface HeroProps {
  onQuickSearch: (query: string) => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onQuickSearch, onExploreClick }) => {
  const [searchInput, setSearchInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onQuickSearch(searchInput.trim());
    }
  };

  return (
    <section className="relative overflow-hidden pt-10 pb-12 md:pt-16 md:pb-16 bg-gradient-to-b from-[#EAEDFF]/50 via-[#FAF8FF] to-[#FAF8FF] dark:from-slate-900/60 dark:via-[#0F172A] dark:to-[#0F172A] border-b border-[#E2E7FF] dark:border-slate-800">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-blue-400/10 via-indigo-500/10 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAEDFF] dark:bg-blue-950/60 border border-[#C4C5D5]/50 dark:border-blue-800/50 text-[#00288E] dark:text-blue-300 text-xs font-semibold tracking-wide uppercase mb-6 shadow-xs">
          <Compass className="w-3.5 h-3.5 text-[#1E40AF] dark:text-blue-400" />
          <span>GLOBAL IDENTITY ENGINE v2.4</span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#131B2E] dark:text-white tracking-tight leading-[1.15] mb-4">
          Discover Names with <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00288E] via-[#1E40AF] to-[#3B82F6] dark:from-blue-400 dark:to-indigo-300">
            Cultural Heritage & AI Depth
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-[#444653] dark:text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto mb-8">
          Search etymology, IPA phonetics, regional naming traditions, or generate personalized recommendations grounded in authentic global roots.
        </p>

        {/* Integrated Quick Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          className="max-w-2xl mx-auto flex items-center bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-xl shadow-blue-900/5 border border-[#C4C5D5]/60 dark:border-slate-700 focus-within:border-[#00288E] dark:focus-within:border-blue-400 transition-all mb-8"
        >
          <div className="pl-3 text-[#757684] dark:text-slate-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search any name or meaning (e.g., 'Amara', 'Koa', 'light', 'peace')..."
            className="w-full px-3 py-2 bg-transparent text-[#131B2E] dark:text-white placeholder-[#757684] dark:placeholder-slate-400 text-sm md:text-base focus:outline-none"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#00288E] hover:bg-[#1E40AF] dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold text-sm rounded-xl transition-all flex items-center gap-1.5 shrink-0 shadow-sm"
          >
            <span>Search Name</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Feature Badges */}
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium text-[#444653] dark:text-slate-300">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EAEDFF]/60 dark:bg-slate-800/60 border border-[#E2E7FF] dark:border-slate-700">
            <Globe2Icon className="w-4 h-4 text-[#1E40AF] dark:text-blue-400" />
            <span>120+ Cultural Origins</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EAEDFF]/60 dark:bg-slate-800/60 border border-[#E2E7FF] dark:border-slate-700">
            <BookOpen className="w-4 h-4 text-[#1E40AF] dark:text-blue-400" />
            <span>Etymology & Stories</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EAEDFF]/60 dark:bg-slate-800/60 border border-[#E2E7FF] dark:border-slate-700">
            <Sparkles className="w-4 h-4 text-[#1E40AF] dark:text-blue-400" />
            <span>AI Precision Engine</span>
          </div>
        </div>
      </div>
    </section>
  );
};

function Globe2Icon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}
