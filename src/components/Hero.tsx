import React from 'react';
import { 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  Compass, 
  Sparkles, 
  Shield, 
  BookCheck,
  Zap
} from 'lucide-react';
import { Language } from '../types';

interface HeroProps {
  language: Language;
  onStartTest: () => void;
  onViewSigns?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  language,
  onStartTest,
  onViewSigns,
}) => {
  const handleScrollToSigns = () => {
    const el = document.getElementById('road-signs-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero-section" className="bg-gradient-to-b from-[#0492C2] via-[#0381ab] to-[#037299] pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-cyan-400/20 relative overflow-hidden text-white">
      
      {/* Background soft glow accent */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-white/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 bg-[#024e69]/85 text-cyan-100 border border-white/30 px-4 py-1.5 rounded-full text-xs font-bold mb-6 shadow-md">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-200 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span>{language === 'mizo' ? 'ORIX PLUS MIZO DRIVING PORTAL' : 'ORIX PLUS OFFICIAL REVISION PORTAL'}</span>
          </div>

          {/* Main Display Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight sm:leading-tight mb-5 drop-shadow-sm">
            {language === 'mizo' ? (
              <>
                Mizo Driving License <span className="text-amber-300">Mock Test &amp; Signs</span> Portal
              </>
            ) : (
              <>
                Comprehensive <span className="text-amber-300">Driving Rules &amp; Signs</span> Portal
              </>
            )}
          </h1>

          {/* Subtitle */}
          <p className="text-cyan-50 text-sm sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto font-medium">
            {language === 'mizo'
              ? 'Rules of the Road Regulations, 1989 dan kimchang, Road Signs Guide (Mandatory, Cautionary & Informatory) leh Mock Test MCQ te awlsam takin zir rawh.'
              : 'Master statutory road regulations, mandatory & cautionary traffic signs, 11 prohibited parking spots, and legal penalties with instant visual feedback.'}
          </p>

          {/* Clean Primary & Secondary CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
            <button
              id="hero-cta-start-test"
              type="button"
              onClick={onStartTest}
              className="w-full sm:w-auto px-7 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm sm:text-base rounded-2xl shadow-xl transition-all hover:scale-103 flex items-center justify-center gap-2.5 cursor-pointer border border-cyan-300/30"
            >
              <Award className="w-5 h-5 text-amber-300" />
              <span>{language === 'mizo' ? 'Mock Test Tan Rawh (MCQ)' : 'Start Mock Test (MCQ)'}</span>
              <ArrowRight className="w-4 h-4 text-cyan-300" />
            </button>

            <button
              id="hero-cta-view-signs"
              type="button"
              onClick={onViewSigns || handleScrollToSigns}
              className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-cyan-50 text-[#025675] hover:text-[#013f56] font-extrabold text-sm sm:text-base rounded-2xl border border-white/60 transition-all hover:scale-103 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <Compass className="w-5 h-5 text-[#037299]" />
              <span>{language === 'mizo' ? 'Road Signs Guide En Rawh' : 'Explore Road Signs Guide'}</span>
            </button>
          </div>

          {/* Feature Highlights Bar in Cerulean Harmonized Slate */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            <div className="bg-[#024e69]/85 p-4 rounded-2xl border border-white/20 shadow-md">
              <span className="text-[10px] font-bold uppercase text-cyan-200 block mb-0.5">Syllabus</span>
              <strong className="text-xs sm:text-sm text-white font-bold block">1989 Regulations</strong>
              <span className="text-[11px] text-cyan-100">All 33 Sections</span>
            </div>

            <div className="bg-[#024e69]/85 p-4 rounded-2xl border border-white/20 shadow-md">
              <span className="text-[10px] font-bold uppercase text-cyan-200 block mb-0.5">Traffic Signs</span>
              <strong className="text-xs sm:text-sm text-white font-bold block">Mandatory &amp; Caution</strong>
              <span className="text-[11px] text-cyan-100">Mizo &amp; English</span>
            </div>

            <div className="bg-[#024e69]/85 p-4 rounded-2xl border border-white/20 shadow-md">
              <span className="text-[10px] font-bold uppercase text-cyan-200 block mb-0.5">Feedback</span>
              <strong className="text-xs sm:text-sm text-white font-bold block">Visual ✓ &amp; ✗</strong>
              <span className="text-[11px] text-cyan-100">Instant Tick / Cross</span>
            </div>

            <div className="bg-[#024e69]/85 p-4 rounded-2xl border border-white/20 shadow-md">
              <span className="text-[10px] font-bold uppercase text-cyan-200 block mb-0.5">Mock Exam</span>
              <strong className="text-xs sm:text-sm text-white font-bold block">35 MCQs</strong>
              <span className="text-[11px] text-cyan-100">Complete Coverage</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
