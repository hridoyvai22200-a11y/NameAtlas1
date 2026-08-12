import React from 'react';
import { Compass, Heart, Globe, Shield } from 'lucide-react';
import { ActiveTab } from '../types';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="mt-20 bg-[#131B2E] text-slate-300 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#1E40AF] text-white flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                NameAtlas
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Global Identity & Name Discovery Engine. Grounded in authentic etymology, cultural heritage, and AI precision.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Tools & Features
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => setActiveTab('generator')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  AI Name Generator
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('lookup')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Etymology Lookup
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('explorer')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Cultural Regions
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('compare')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Side-by-Side Compare
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('favorites')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Saved Shortlist
                </button>
              </li>
            </ul>
          </div>

          {/* Cultural Origins */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Popular Heritage Roots
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>Nordic & Old Norse Etymology</li>
              <li>Sanskrit & Indian Cultural Names</li>
              <li>Gaelic & Irish Clan Heritage</li>
              <li>Yoruba, Igbo & African Origins</li>
              <li>Arabic, Persian & Hebrew Roots</li>
              <li>Japanese Kanji & Polynesian Titles</li>
            </ul>
          </div>

          {/* SEO & Legal */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Site & Indexing
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  XML Sitemap
                </a>
              </li>
              <li>
                <a
                  href="/robots.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Robots.txt
                </a>
              </li>
              <li className="pt-2 text-[11px] text-slate-500">
                Grounded in scholarly etymology research and global linguistic conventions.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} NameAtlas. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>AdSense Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
