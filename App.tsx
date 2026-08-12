/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NameGenerator } from './components/NameGenerator';
import { NameCard } from './components/NameCard';
import { NameMeaningLookup } from './components/NameMeaningLookup';
import { CulturalExplorer } from './components/CulturalExplorer';
import { CompareMatrix } from './components/CompareMatrix';
import { FavoritesView } from './components/FavoritesView';
import { SeoSections } from './components/SeoSections';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { ActiveTab, FilterOptions, NameItem } from './types';
import { CURATED_NAMES } from './data/curatedNames';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('generator');
  const [generatedNames, setGeneratedNames] = useState<NameItem[]>(CURATED_NAMES.slice(0, 6));
  const [searchResults, setSearchResults] = useState<NameItem[]>(CURATED_NAMES.slice(0, 6));
  const [favorites, setFavorites] = useState<NameItem[]>(() => {
    try {
      const saved = localStorage.getItem('nameatlas_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [compareList, setCompareList] = useState<NameItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [lookupQuery, setLookupQuery] = useState<string>('');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('nameatlas_dark') === 'true';
    } catch {
      return false;
    }
  });

  // Persist dark mode
  useEffect(() => {
    try {
      localStorage.setItem('nameatlas_dark', String(darkMode));
      if (darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {
      console.error(e);
    }
  }, [darkMode]);

  // Persist favorites
  useEffect(() => {
    try {
      localStorage.setItem('nameatlas_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handleToggleFavorite = (item: NameItem) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.name === item.name);
      if (exists) {
        showToast(`Removed "${item.name}" from favorites.`);
        return prev.filter((f) => f.name !== item.name);
      } else {
        showToast(`Saved "${item.name}" to favorites!`);
        return [...prev, item];
      }
    });
  };

  const handleToggleCompare = (item: NameItem) => {
    setCompareList((prev) => {
      const exists = prev.some((c) => c.name === item.name);
      if (exists) {
        showToast(`Removed "${item.name}" from compare matrix.`);
        return prev.filter((c) => c.name !== item.name);
      } else {
        if (prev.length >= 3) {
          showToast('You can compare up to 3 names at a time.');
          return prev;
        }
        showToast(`Added "${item.name}" to compare matrix.`);
        return [...prev, item];
      }
    });
  };

  const handleGenerateNames = async (filters: FilterOptions) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(filters),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      if (data.success && Array.isArray(data.names)) {
        setGeneratedNames(data.names);
        if (data.source === 'ai') {
          showToast(`Generated ${data.names.length} AI names for your query!`);
        } else {
          showToast(`Loaded ${data.names.length} curated names.`);
        }
      } else {
        setError('Unable to generate names. Loaded local curated database.');
      }
    } catch (err) {
      console.error('Generation Error:', err);
      // Serve local curated fallback directly on fetch failure
      const localFiltered = CURATED_NAMES.slice(0, 8);
      setGeneratedNames(localFiltered);
      showToast('Offline mode active. Displaying curated names.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLookupName = async (query: string) => {
    setLookupQuery(query);
    setActiveTab('lookup');
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.results)) {
        setSearchResults(data.results);
      }
    } catch (err) {
      console.error(err);
      setError('Unable to fetch lookup results. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-slate-900 text-white' : 'bg-[#FAF8FF] text-[#131B2E]'} transition-colors duration-200`}>
      {/* Toast Popup */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        favoriteCount={favorites.length}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Hero Header */}
      <Hero
        onQuickSearch={(query) => handleLookupName(query)}
        onExploreClick={() => setActiveTab('explorer')}
      />

      {/* Main App Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab 1: AI Name Generator */}
        {activeTab === 'generator' && (
          <div>
            <NameGenerator
              onGenerate={handleGenerateNames}
              isLoading={isLoading}
              error={error}
            />

            {/* Results Grid */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-extrabold text-[#131B2E] dark:text-white">
                    Generated Name Recommendations ({generatedNames.length})
                  </h3>
                  <p className="text-xs text-[#444653] dark:text-slate-400">
                    Click audio to pronounce or heart to save to shortlist.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {generatedNames.map((item) => (
                  <NameCard
                    key={item.id}
                    item={item}
                    isFavorite={favorites.some((f) => f.name === item.name)}
                    onToggleFavorite={handleToggleFavorite}
                    isComparing={compareList.some((c) => c.name === item.name)}
                    onToggleCompare={handleToggleCompare}
                    onShowToast={showToast}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Meaning Lookup */}
        {activeTab === 'lookup' && (
          <NameMeaningLookup
            onLookup={handleLookupName}
            searchResults={searchResults}
            isLoading={isLoading}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            compareList={compareList}
            onToggleCompare={handleToggleCompare}
            onShowToast={showToast}
            initialQuery={lookupQuery}
          />
        )}

        {/* Tab 3: Cultural Explorer */}
        {activeTab === 'explorer' && (
          <CulturalExplorer
            onSelectNameForLookup={(name) => handleLookupName(name)}
          />
        )}

        {/* Tab 4: Compare Matrix */}
        {activeTab === 'compare' && (
          <CompareMatrix
            compareList={compareList}
            onRemoveFromCompare={handleToggleCompare}
            onClearCompare={() => setCompareList([])}
            onShowToast={showToast}
            onGoToGenerator={() => setActiveTab('generator')}
          />
        )}

        {/* Tab 5: Favorites */}
        {activeTab === 'favorites' && (
          <FavoritesView
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            compareList={compareList}
            onToggleCompare={handleToggleCompare}
            onClearAllFavorites={() => setFavorites([])}
            onShowToast={showToast}
            onGoToGenerator={() => setActiveTab('generator')}
          />
        )}

        {/* Useful SEO Sections & FAQ */}
        <SeoSections />
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
