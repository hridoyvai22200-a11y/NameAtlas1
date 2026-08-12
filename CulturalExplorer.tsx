import React, { useState } from 'react';
import { Globe2, BookOpen, AlertTriangle, Sparkles, ArrowRight } from 'lucide-react';
import { CULTURAL_REGIONS } from '../data/culturalData';

interface CulturalExplorerProps {
  onSelectNameForLookup: (name: string) => void;
}

export const CulturalExplorer: React.FC<CulturalExplorerProps> = ({
  onSelectNameForLookup,
}) => {
  const [selectedRegionId, setSelectedRegionId] = useState<string>(CULTURAL_REGIONS[0].id);

  const selectedRegion =
    CULTURAL_REGIONS.find((r) => r.id === selectedRegionId) || CULTURAL_REGIONS[0];

  return (
    <div className="space-y-8">
      {/* Title Header */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-[#E2E7FF] dark:border-slate-700 p-6 shadow-lg shadow-blue-900/5">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAEDFF] dark:bg-slate-700 text-[#00288E] dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Globe2 className="w-3.5 h-3.5" />
            <span>GLOBAL IDENTITY ARCHITECTURE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#131B2E] dark:text-white">
            Cultural Naming Identity Explorer
          </h2>
          <p className="text-sm text-[#444653] dark:text-slate-300 mt-1">
            Explore how different world traditions bestow names through astrology, nature, ancestral lines, ceremonial rituals, and linguistic taboos.
          </p>
        </div>

        {/* Region Selector Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {CULTURAL_REGIONS.map((region) => (
            <button
              key={region.id}
              onClick={() => setSelectedRegionId(region.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                selectedRegionId === region.id
                  ? 'bg-[#00288E] text-white shadow-md shadow-blue-900/10'
                  : 'bg-[#EAEDFF] dark:bg-slate-700 text-[#444653] dark:text-slate-300 hover:bg-[#E2E7FF]'
              }`}
            >
              <span className="text-base">{region.flag}</span>
              <span>{region.region.split('(')[0].trim()}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Region Detailed Guide Card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-[#E2E8F0] dark:border-slate-700 p-6 md:p-8 shadow-md">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#EAEDFF] dark:border-slate-700">
          <span className="text-4xl">{selectedRegion.flag}</span>
          <div>
            <h3 className="text-2xl font-bold text-[#131B2E] dark:text-white">
              {selectedRegion.region}
            </h3>
            <p className="text-xs text-[#00288E] dark:text-blue-300 font-semibold mt-0.5">
              Includes: {selectedRegion.originsIncluded.join(' • ')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Naming Customs */}
          <div className="bg-[#FAF8FF] dark:bg-slate-900/60 p-5 rounded-xl border border-[#EAEDFF] dark:border-slate-700">
            <div className="flex items-center gap-2 text-[#00288E] dark:text-blue-400 font-bold text-sm mb-3">
              <BookOpen className="w-4 h-4" />
              <span>Naming Structure & Customs</span>
            </div>
            <p className="text-xs text-[#444653] dark:text-slate-300 leading-relaxed">
              {selectedRegion.namingCustoms}
            </p>
          </div>

          {/* Ceremonies */}
          <div className="bg-[#FAF8FF] dark:bg-slate-900/60 p-5 rounded-xl border border-[#EAEDFF] dark:border-slate-700">
            <div className="flex items-center gap-2 text-[#00288E] dark:text-blue-400 font-bold text-sm mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Sacred Naming Ceremonies</span>
            </div>
            <p className="text-xs text-[#444653] dark:text-slate-300 leading-relaxed">
              {selectedRegion.ceremonies}
            </p>
          </div>

          {/* Taboos */}
          <div className="bg-[#FAF8FF] dark:bg-slate-900/60 p-5 rounded-xl border border-[#EAEDFF] dark:border-slate-700">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-sm mb-3">
              <AlertTriangle className="w-4 h-4" />
              <span>Cultural Taboos & Caution</span>
            </div>
            <p className="text-xs text-[#444653] dark:text-slate-300 leading-relaxed">
              {selectedRegion.taboos}
            </p>
          </div>
        </div>

        {/* Popular Example Names */}
        <div className="pt-4 border-t border-[#EAEDFF] dark:border-slate-700">
          <h4 className="text-xs font-semibold text-[#131B2E] dark:text-slate-300 uppercase tracking-wider mb-3">
            Popular Traditional & Modern Names in this Region:
          </h4>
          <div className="flex flex-wrap gap-2">
            {selectedRegion.popularExamples.map((name) => (
              <button
                key={name}
                onClick={() => onSelectNameForLookup(name)}
                className="px-3.5 py-2 rounded-xl bg-[#EAEDFF] dark:bg-slate-700 hover:bg-[#00288E] hover:text-white dark:hover:bg-blue-600 text-[#00288E] dark:text-blue-200 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>{name}</span>
                <ArrowRight className="w-3 h-3 opacity-60" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
