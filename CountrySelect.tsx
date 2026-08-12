import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, Check, Globe } from 'lucide-react';
import { COUNTRIES, Country, REGION_ORDER } from '../data/countries';

interface CountrySelectProps {
  value: string;
  onChange: (value: string) => void;
}

export const CountrySelect: React.FC<CountrySelectProps> = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  // Find currently selected country
  const selectedCountry = COUNTRIES.find(
    (c) =>
      c.name.toLowerCase() === value.toLowerCase() ||
      c.code.toLowerCase() === value.toLowerCase() ||
      value.toLowerCase().includes(c.name.toLowerCase())
  );

  // Filter countries based on search term (country name, ISO code, region, language)
  const filteredCountries = COUNTRIES.filter((c) => {
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    const nameMatch = c.name.toLowerCase().includes(q);
    const codeMatch = c.code.toLowerCase() === q || c.code.toLowerCase().includes(q);
    const regionMatch = c.region.toLowerCase().includes(q);
    const langMatch = c.languages.some((l) => l.toLowerCase().includes(q));

    return nameMatch || codeMatch || regionMatch || langMatch;
  });

  // Group filtered countries by region order
  const groupedCountries = REGION_ORDER.map((region) => ({
    region,
    countries: filteredCountries
      .filter((c) => c.region === region)
      .sort((a, b) => a.name.localeCompare(b.name)),
  })).filter((group) => group.countries.length > 0);

  const handleSelect = (countryName: string) => {
    onChange(countryName);
    setIsOpen(false);
    setSearch('');
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      <label className="block text-xs font-semibold text-[#131B2E] dark:text-slate-200 uppercase tracking-wider mb-2">
        Cultural Origin
      </label>

      {/* Select Box Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 text-[#131B2E] dark:text-white text-sm focus:ring-2 focus:ring-[#00288E] focus:outline-none transition-all flex items-center justify-between cursor-pointer text-left"
      >
        <div className="flex items-center gap-2 overflow-hidden truncate">
          {value === 'All Origins' || !value ? (
            <>
              <Globe className="w-4 h-4 text-[#00288E] dark:text-blue-400 shrink-0" />
              <span>All Origins / All Countries</span>
            </>
          ) : selectedCountry ? (
            <>
              <span className="text-base shrink-0">{selectedCountry.flag}</span>
              <span className="font-semibold truncate">{selectedCountry.name}</span>
              <span className="text-xs font-mono text-slate-400 dark:text-slate-500 shrink-0">
                ({selectedCountry.code})
              </span>
            </>
          ) : (
            <span>{value}</span>
          )}
        </div>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${
            isOpen ? 'rotate-180 text-[#00288E] dark:text-blue-400' : ''
          }`}
        />
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-1.5 bg-white dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden flex flex-col max-h-80 w-full animate-in fade-in zoom-in-95 duration-150">
          {/* Fixed Search Header */}
          <div className="p-2.5 border-b border-[#EAEDFF] dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-10">
            <div className="relative">
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search country, region or language..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#FAF8FF] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-[#131B2E] dark:text-white text-xs focus:ring-2 focus:ring-[#00288E] focus:outline-none"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Scrollable Country List */}
          <div className="overflow-y-auto p-1.5 space-y-2 flex-1 scrollbar-thin">
            {/* Option to clear/select All Origins */}
            <button
              type="button"
              onClick={() => handleSelect('All Origins')}
              className={`w-full text-left p-2.5 rounded-lg flex items-center justify-between text-xs transition-colors cursor-pointer ${
                value === 'All Origins'
                  ? 'bg-[#00288E]/10 dark:bg-blue-900/40 text-[#00288E] dark:text-blue-300 font-bold'
                  : 'hover:bg-[#EAEDFF] dark:hover:bg-slate-800 text-[#131B2E] dark:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#00288E] dark:text-blue-400" />
                <span>All Origins / All Countries</span>
              </div>
              {value === 'All Origins' && <Check className="w-4 h-4 text-[#00288E] dark:text-blue-400" />}
            </button>

            {groupedCountries.length > 0 ? (
              groupedCountries.map((group) => (
                <div key={group.region} className="space-y-1 pt-1">
                  {/* Region Header */}
                  <div className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#00288E] dark:text-blue-400 bg-[#EAEDFF]/60 dark:bg-slate-800/80 rounded-md">
                    {group.region} ({group.countries.length})
                  </div>

                  {/* Countries in Region */}
                  {group.countries.map((c) => {
                    const isSelected =
                      value.toLowerCase() === c.name.toLowerCase() ||
                      value.toLowerCase() === c.code.toLowerCase();

                    return (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => handleSelect(c.name)}
                        className={`w-full text-left p-2.5 rounded-lg flex items-center justify-between text-xs transition-colors cursor-pointer border-b border-slate-50 dark:border-slate-800/40 last:border-0 ${
                          isSelected
                            ? 'bg-[#00288E]/10 dark:bg-blue-900/40 text-[#00288E] dark:text-blue-300 font-bold'
                            : 'hover:bg-[#EAEDFF] dark:hover:bg-slate-800 text-[#131B2E] dark:text-slate-200'
                        }`}
                      >
                        {/* Left: Flag, Name, Code */}
                        <div className="flex flex-col gap-0.5">
                          <div className="flex items-center gap-2 font-semibold">
                            <span className="text-base">{c.flag}</span>
                            <span>{c.name}</span>
                          </div>
                          <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500 pl-6">
                            {c.code}
                          </div>
                        </div>

                        {/* Right: Region tag */}
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                            {c.region}
                          </span>
                          {isSelected && <Check className="w-4 h-4 text-[#00288E] dark:text-blue-400" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-xs text-slate-400">
                No matching countries found for "{search}"
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
