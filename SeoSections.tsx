import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck, Globe, Sparkles, BookOpen } from 'lucide-react';

export const SeoSections: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does NameAtlas analyze the origin and meaning of names?',
      a: 'NameAtlas cross-references linguistic etymology databases, regional patronymic archives, and modern AI neural models to trace root words back to ancient Sanskrit, Old Norse, Gaelic, Yoruba, Latin, Nahuatl, Arabic, and Japanese kanji roots.'
    },
    {
      q: 'Are the IPA phonetic pronunciations accurate across languages?',
      a: 'Yes, every phonetic representation utilizes standard International Phonetic Alphabet (IPA) notation with simplified vocal guides. You can also click the audio button on any card to hear the name spoken aloud.'
    },
    {
      q: 'How can I use NameAtlas for baby naming, brand building, or character design?',
      a: 'NameAtlas allows you to filter by aesthetic vibe (Royal, Nature, Minimalist, Modern, Mythological), starting letter, and syllable count. Use the Side-by-Side Comparison Matrix to evaluate phonetic rhythm and global popularity before making your final selection.'
    },
    {
      q: 'Is my saved shortlist stored securely?',
      a: 'Yes! Your saved favorites are saved locally on your device in standard web browser storage. You can export your shortlist as a text document or JSON file at any time without needing an account.'
    },
    {
      q: 'What cultural guidelines should I keep in mind when choosing a global name?',
      a: 'Visit our Cultural Regions tab to review specific naming customs, sacred naming ceremonies (such as Yoruba Ikmo or Hindu Namakarana), and cultural taboos to ensure your chosen name respects indigenous traditions.'
    }
  ];

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <section className="mt-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6">
      {/* 3-Step How It Works */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-[#E2E8F0] dark:border-slate-700 p-8 shadow-sm">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00288E] dark:text-blue-400 bg-[#DBEAFE] dark:bg-blue-950 px-3 py-1 rounded-full">
            HOW NAMEATLAS WORKS
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#131B2E] dark:text-white mt-3">
            Three Steps to Finding the Perfect Global Identity
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-6 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#EAEDFF] dark:border-slate-700">
            <div className="w-12 h-12 rounded-2xl bg-[#00288E] text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">
              1
            </div>
            <h3 className="text-lg font-bold text-[#131B2E] dark:text-white mb-2">
              Set Your Identity Criteria
            </h3>
            <p className="text-xs text-[#444653] dark:text-slate-300 leading-relaxed">
              Filter by 120+ cultural origins, gender spectrum, aesthetic vibe, starting letter, or specific thematic prompt (e.g., "ocean wisdom").
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-6 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#EAEDFF] dark:border-slate-700">
            <div className="w-12 h-12 rounded-2xl bg-[#00288E] text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">
              2
            </div>
            <h3 className="text-lg font-bold text-[#131B2E] dark:text-white mb-2">
              Explore Etymology & Audio
            </h3>
            <p className="text-xs text-[#444653] dark:text-slate-300 leading-relaxed">
              Review detailed root meanings, IPA vocal guides, cultural stories, global popularity scores, and famous historical figures.
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-6 rounded-xl bg-[#FAF8FF] dark:bg-slate-900 border border-[#EAEDFF] dark:border-slate-700">
            <div className="w-12 h-12 rounded-2xl bg-[#00288E] text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">
              3
            </div>
            <h3 className="text-lg font-bold text-[#131B2E] dark:text-white mb-2">
              Compare & Export
            </h3>
            <p className="text-xs text-[#444653] dark:text-slate-300 leading-relaxed">
              Side-by-side comparison matrix for syllable rhythm and global appeal. Save your shortlist and export to text or share with family.
            </p>
          </div>
        </div>
      </div>

      {/* Why Global Identity & Etymology Matter */}
      <div className="bg-gradient-to-r from-[#00288E] to-[#1E40AF] text-white rounded-2xl p-8 md:p-10 shadow-xl">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full text-blue-100">
            CULTURAL SOVEREIGNTY & ETYMOLOGY
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold mt-4 mb-3">
            Why Cultural Context & Phonetics Matter
          </h2>
          <p className="text-sm sm:text-base text-blue-100 leading-relaxed mb-6">
            A name is the first gift of identity and a living bridge to ancestral history. Whether choosing a name for a newborn, a literary character, or a brand, understanding root etymology prevents cultural misrepresentation and celebrates global diversity.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-medium text-blue-100">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-300 shrink-0" />
              <span>Verified Etymology Roots</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-blue-300 shrink-0" />
              <span>Respectful Cultural Etiquette</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-300 shrink-0" />
              <span>IPA Phonetic Audio Guides</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-300 shrink-0" />
              <span>Smart AI Customization</span>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-[#E2E8F0] dark:border-slate-700 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#EAEDFF] dark:border-slate-700">
          <HelpCircle className="w-6 h-6 text-[#00288E] dark:text-blue-400" />
          <h2 className="text-2xl font-extrabold text-[#131B2E] dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-[#EAEDFF] dark:border-slate-700 rounded-xl overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full text-left p-4 bg-[#FAF8FF] dark:bg-slate-900/60 hover:bg-[#EAEDFF]/50 flex items-center justify-between gap-4 font-bold text-sm text-[#131B2E] dark:text-white cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#00288E] dark:text-blue-400 transition-transform ${
                    openFaqIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === idx && (
                <div className="p-4 bg-white dark:bg-slate-800 text-xs text-[#444653] dark:text-slate-300 leading-relaxed border-t border-[#EAEDFF] dark:border-slate-700">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
