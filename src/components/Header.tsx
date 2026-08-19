import React from 'react';
import { Home, Compass, BookOpen, Youtube, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Language, QuizResult } from '../types';
import { PolicyTab } from './LegalPoliciesModal';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  testResult: QuizResult | null;
  onNavigateToSection: (sectionId: string) => void;
  activeSection: string;
  onReturnHome: () => void;
  onOpenPolicy?: (tab: PolicyTab) => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  setLanguage,
  testResult,
  onNavigateToSection,
  activeSection,
  onReturnHome,
  onOpenPolicy,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#037299]/95 backdrop-blur-md border-b border-cyan-400/30 shadow-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          
          {/* Brand Logo & Name (Clicking returns to Home) */}
          <div 
            id="brand-logo"
            onClick={onReturnHome} 
            className="flex items-center gap-3 cursor-pointer group select-none"
            title="Return to Home"
          >
            {/* Custom O+ Logo Badge */}
            <div className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#024e69] via-[#036487] to-[#0492C2] shadow-md text-white font-black tracking-tighter text-xl group-hover:scale-105 transition-transform duration-150 border border-white/40">
              <span className="text-white">O</span>
              <span className="text-amber-300 text-sm -mt-2 ml-0.5 font-extrabold">+</span>
              <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
              </span>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white group-hover:text-cyan-200 transition-colors">
                  Orix Plus
                </span>
                <span className="bg-[#024a63] text-cyan-100 border border-cyan-300/40 text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wider">
                  Mizo
                </span>
              </div>
              <span className="text-[11px] sm:text-xs text-cyan-100 font-medium hidden sm:inline">
                {language === 'mizo' ? 'Driving License Mock Test & Study Portal' : 'Driving Rules & License Prep Portal'}
              </span>
            </div>
          </div>

          {/* Clean Navigation Bar with Single High-Contrast Home Button */}
          <nav className="hidden md:flex items-center gap-1.5 text-sm font-medium text-cyan-50">
            {/* Single Clean Home Button */}
            <button
              id="nav-home-btn"
              type="button"
              onClick={onReturnHome}
              className="px-3.5 py-1.5 rounded-xl bg-[#024a63] hover:bg-[#025675] text-white border border-cyan-300/40 transition-colors cursor-pointer flex items-center gap-1.5 font-bold shadow-xs"
              title="Return to Home"
            >
              <Home className="w-4 h-4 text-cyan-200" />
              <span>{language === 'mizo' ? 'Home' : 'Home'}</span>
            </button>

            <button
              id="nav-mock-test"
              type="button"
              onClick={() => onNavigateToSection('mock-test-section')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer font-semibold ${
                activeSection === 'mock-test'
                  ? 'bg-white text-[#036487] shadow-sm font-bold'
                  : 'hover:bg-[#025675] text-white'
              }`}
            >
              {language === 'mizo' ? 'Mock Test' : 'Mock Test'}
            </button>

            {/* Road Signs Guide Nav Tab */}
            <button
              id="nav-road-signs"
              type="button"
              onClick={() => onNavigateToSection('road-signs-section')}
              className="px-3 py-1.5 rounded-xl hover:bg-[#025675] text-white transition-all cursor-pointer flex items-center gap-1.5 font-semibold"
            >
              <Compass className="w-4 h-4 text-amber-300" />
              <span>{language === 'mizo' ? 'Road Signs Guide' : 'Road Signs Guide'}</span>
            </button>

            <button
              id="nav-quick-rules"
              type="button"
              onClick={() => onNavigateToSection('key-rules-section')}
              className="px-3 py-1.5 rounded-xl hover:bg-[#025675] text-white transition-all cursor-pointer font-semibold"
            >
              {language === 'mizo' ? 'Dan Pawimawh' : 'Key Regulations'}
            </button>

            {/* Legal & Policies Link */}
            {onOpenPolicy && (
              <button
                id="nav-legal-policies"
                type="button"
                onClick={() => onOpenPolicy('terms')}
                className="px-3 py-1.5 rounded-xl hover:bg-[#025675] text-cyan-100 hover:text-white transition-all cursor-pointer font-semibold flex items-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{language === 'mizo' ? 'Policies' : 'Policies'}</span>
              </button>
            )}

            <button
              id="nav-contact"
              type="button"
              onClick={() => onNavigateToSection('contact-section')}
              className="px-3 py-1.5 rounded-xl hover:bg-[#025675] text-white transition-all cursor-pointer font-semibold"
            >
              {language === 'mizo' ? 'Contact' : 'Contact'}
            </button>
          </nav>

          {/* Right Actions: Mobile Home Button, Language Switcher & YouTube */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Single Clean Mobile Home Button */}
            <button
              id="mobile-home-btn"
              type="button"
              onClick={onReturnHome}
              className="md:hidden px-2.5 py-1.5 bg-[#024a63] hover:bg-[#025675] text-white rounded-xl border border-cyan-300/40 transition-colors flex items-center gap-1.5 text-xs font-bold shadow-xs"
              title="Return to Home"
            >
              <Home className="w-3.5 h-3.5 text-cyan-200" />
              <span>Home</span>
            </button>

            {/* Test Score Badge */}
            {testResult && (
              <div className="hidden lg:flex items-center gap-1.5 bg-[#024a63] border border-emerald-400 text-emerald-200 text-xs px-2.5 py-1.5 rounded-xl font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Score: {testResult.scorePercentage}%</span>
              </div>
            )}

            {/* Language Switcher */}
            <div id="language-switcher" className="flex items-center bg-[#024a63] p-1 rounded-xl border border-cyan-300/30">
              <button
                id="lang-btn-mizo"
                type="button"
                onClick={() => setLanguage('mizo')}
                className={`px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  language === 'mizo'
                    ? 'bg-white text-[#036487] shadow-sm'
                    : 'text-cyan-100 hover:text-white'
                }`}
              >
                Mizo
              </button>
              <button
                id="lang-btn-english"
                type="button"
                onClick={() => setLanguage('english')}
                className={`px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  language === 'english'
                    ? 'bg-white text-[#036487] shadow-sm'
                    : 'text-cyan-100 hover:text-white'
                }`}
              >
                English
              </button>
            </div>

            {/* YouTube Link */}
            <a
              id="header-yt-link"
              href="https://youtube.com/@orixplus-mizo?si=1-sbRW139sPhN3JF"
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 text-rose-300 hover:bg-[#025675] hover:text-rose-200 rounded-xl transition-colors shrink-0"
              title="Orix Plus Mizo YouTube Channel"
              aria-label="YouTube Channel"
            >
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
