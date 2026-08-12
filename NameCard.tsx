import React, { useState } from 'react';
import {
  Volume2,
  Heart,
  Copy,
  Scale,
  Sparkles,
  BookOpen,
  User,
  Share2,
  Check,
  TrendingUp,
} from 'lucide-react';
import { NameItem } from '../types';

interface NameCardProps {
  item: NameItem;
  isFavorite: boolean;
  onToggleFavorite: (item: NameItem) => void;
  isComparing: boolean;
  onToggleCompare: (item: NameItem) => void;
  onShowToast: (msg: string) => void;
}

export const NameCard: React.FC<NameCardProps> = ({
  item,
  isFavorite,
  onToggleFavorite,
  isComparing,
  onToggleCompare,
  onShowToast,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSpeech = () => {
    if ('speechSynthesis' in window) {
      setIsPlayingAudio(true);
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(item.name);
      utterance.rate = 0.9; // Slightly slower for clear phonetics
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    } else {
      onShowToast(`Pronunciation: ${item.phonetic}`);
    }
  };

  const handleCopyDetails = () => {
    const textToCopy = `Name: ${item.name}
Phonetic: ${item.phonetic}
Origin: ${item.origin}
Meaning: ${item.meaning}
Cultural Background: ${item.culturalStory}
Popularity Index: ${item.popularity}/100
Traits: ${item.personalityTraits.join(', ')}
Discovered via NameAtlas Global Identity`;

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      onShowToast(`Copied ${item.name}'s etymology to clipboard!`);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleShare = () => {
    const shareText = `Explore "${item.name}" (${item.origin}) - ${item.meaning} on NameAtlas!`;
    if (navigator.share) {
      navigator
        .share({
          title: `NameAtlas: ${item.name}`,
          text: shareText,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
      onShowToast('Share link copied to clipboard!');
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-[#E2E8F0] dark:border-slate-700/80 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
      {/* Top Header Row */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-2xl font-bold text-[#131B2E] dark:text-white tracking-tight">
                {item.name}
              </h3>
              <button
                onClick={handleSpeech}
                className={`p-1.5 rounded-lg border border-[#E2E7FF] dark:border-slate-700 hover:bg-[#EAEDFF] dark:hover:bg-slate-700 transition-colors text-[#00288E] dark:text-blue-300 ${
                  isPlayingAudio ? 'animate-pulse bg-[#EAEDFF]' : ''
                }`}
                title="Listen to Pronunciation"
                aria-label={`Listen to pronunciation of ${item.name}`}
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs font-mono font-medium text-[#444653] dark:text-slate-400 mt-0.5">
              {item.phonetic}
            </p>
          </div>

          {/* Favorites & Compare Buttons */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => onToggleCompare(item)}
              className={`p-2 rounded-xl border transition-colors ${
                isComparing
                  ? 'bg-[#00288E] text-white border-[#00288E]'
                  : 'bg-[#FAF8FF] dark:bg-slate-900 border-[#E2E7FF] dark:border-slate-700 text-[#444653] dark:text-slate-300 hover:text-[#00288E]'
              }`}
              title={isComparing ? 'Remove from Compare' : 'Add to Compare Matrix'}
              aria-label="Toggle compare"
            >
              <Scale className="w-4 h-4" />
            </button>

            <button
              onClick={() => onToggleFavorite(item)}
              className={`p-2 rounded-xl border transition-colors ${
                isFavorite
                  ? 'bg-pink-50 dark:bg-pink-950/50 text-pink-600 border-pink-200 dark:border-pink-800'
                  : 'bg-[#FAF8FF] dark:bg-slate-900 border-[#E2E7FF] dark:border-slate-700 text-[#444653] dark:text-slate-300 hover:text-pink-500'
              }`}
              title={isFavorite ? 'Remove from Favorites' : 'Save to Favorites'}
              aria-label="Toggle favorite"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-pink-500 text-pink-500' : ''}`} />
            </button>
          </div>
        </div>

        {/* Chips & Tags */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#DBEAFE] dark:bg-blue-900/40 text-[#00288E] dark:text-blue-200">
            {item.origin}
          </span>
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#EAEDFF] dark:bg-slate-700 text-[#131B2E] dark:text-slate-200">
            {item.gender}
          </span>
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#EAEDFF] dark:bg-slate-700 text-[#444653] dark:text-slate-300">
            {item.syllables} {item.syllables === 1 ? 'Syllable' : 'Syllables'}
          </span>
        </div>

        {/* Meaning Box */}
        <div className="bg-[#FAF8FF] dark:bg-slate-900/60 p-3.5 rounded-xl border border-[#EAEDFF] dark:border-slate-700/60 mb-4">
          <p className="text-sm font-semibold text-[#131B2E] dark:text-white leading-snug">
            "{item.meaning}"
          </p>
        </div>

        {/* Cultural Background Story */}
        <div className="space-y-3 text-xs text-[#444653] dark:text-slate-300 mb-4 leading-relaxed">
          <div className="flex items-start gap-2">
            <BookOpen className="w-4 h-4 text-[#1E40AF] dark:text-blue-400 shrink-0 mt-0.5" />
            <p className="line-clamp-3">{item.culturalStory}</p>
          </div>

          {/* Personality Traits */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {item.personalityTraits.map((trait) => (
              <span
                key={trait}
                className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-[#E2E7FF] dark:border-slate-700 text-[11px] font-medium text-[#00288E] dark:text-blue-300"
              >
                #{trait}
              </span>
            ))}
          </div>
        </div>

        {/* Popularity Bar */}
        <div className="pt-2 border-t border-[#EAEDFF] dark:border-slate-700/60 mb-4">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="font-semibold text-[#444653] dark:text-slate-400 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-blue-500" /> Global Index Score
            </span>
            <span className="font-bold text-[#00288E] dark:text-blue-300">
              {item.popularity}/100
            </span>
          </div>
          <div className="w-full h-2 bg-[#EAEDFF] dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#1E40AF] to-[#3B82F6] rounded-full transition-all duration-500"
              style={{ width: `${item.popularity}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#EAEDFF] dark:border-slate-700/60 mt-auto">
        <button
          onClick={handleCopyDetails}
          className="flex-1 py-2 px-3 rounded-xl bg-[#EAEDFF]/70 dark:bg-slate-700/70 hover:bg-[#E2E7FF] dark:hover:bg-slate-700 text-[#00288E] dark:text-blue-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Info</span>
            </>
          )}
        </button>

        <button
          onClick={handleShare}
          className="p-2 rounded-xl bg-[#EAEDFF]/70 dark:bg-slate-700/70 hover:bg-[#E2E7FF] dark:hover:bg-slate-700 text-[#00288E] dark:text-blue-200 transition-colors"
          title="Share Name"
          aria-label="Share name"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
