import React, { useState, useMemo, memo } from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  Info, 
  Search, 
  Compass, 
  Eye, 
  X, 
  Layers, 
  ChevronUp, 
  BookOpen, 
  ArrowRight
} from 'lucide-react';
import { Language } from '../types';
import { ROAD_SIGNS_DATA, RoadSign, RoadSignCategory } from '../data/roadSigns';
import { TrafficSignGraphic } from './TrafficSignGraphic';

interface RoadSignsGuideProps {
  language: Language;
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

// Memoized individual sign card to ensure maximum rendering speed
const SignCard = memo(({ 
  sign, 
  language, 
  onSelect 
}: { 
  sign: RoadSign; 
  language: Language; 
  onSelect: (sign: RoadSign) => void; 
}) => {
  const isMandatory = sign.category === 'mandatory';
  const isCautionary = sign.category === 'cautionary';

  let badgeStyle = 'bg-rose-950/90 text-rose-200 border-rose-600/40';
  if (isCautionary) badgeStyle = 'bg-amber-950/90 text-amber-200 border-amber-500/40';
  else if (!isMandatory) badgeStyle = 'bg-[#024e69] text-cyan-200 border-cyan-400/40';

  return (
    <div
      onClick={() => onSelect(sign)}
      className="bg-[#023d52] hover:bg-[#024e69] border border-cyan-300/30 hover:border-cyan-200 rounded-2xl p-4 transition-colors duration-150 shadow-lg flex flex-col justify-between cursor-pointer group"
    >
      {/* Top Badge & Category */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md border ${badgeStyle}`}>
          {sign.category}
        </span>
        <span className="text-[10px] text-cyan-200 group-hover:text-white transition-colors flex items-center gap-1 font-semibold">
          <Eye className="w-3 h-3 text-amber-300" />
          <span>{language === 'mizo' ? 'En chianna' : 'Inspect'}</span>
        </span>
      </div>

      {/* Vector Visual Graphic Centered */}
      <div className="flex items-center justify-center py-2.5 bg-[#012f40] rounded-xl border border-cyan-300/20 mb-3 shadow-inner">
        <TrafficSignGraphic iconType={sign.iconType} shape={sign.shape} size={76} />
      </div>

      {/* Dual-Language Side-by-Side Labels */}
      <div className="space-y-1.5">
        <div className="border-b border-cyan-400/20 pb-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-200 block">English</span>
          <h4 className="text-sm font-bold text-white leading-snug">
            {sign.nameEn}
          </h4>
        </div>

        <div className="pt-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 block">Mizo Tawng</span>
          <h5 className="text-xs sm:text-sm font-semibold text-emerald-200 leading-snug">
            {sign.nameMizo}
          </h5>
        </div>
      </div>

      {/* Short Description */}
      <div className="mt-3 pt-2 border-t border-cyan-400/20 text-[11px] text-cyan-100 leading-relaxed">
        <p className="line-clamp-2">
          {language === 'mizo' ? sign.descriptionMizo : sign.descriptionEn}
        </p>
      </div>
    </div>
  );
});

SignCard.displayName = 'SignCard';

export const RoadSignsGuide: React.FC<RoadSignsGuideProps> = ({ 
  language, 
  isOpen, 
  onToggle,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<RoadSignCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSign, setSelectedSign] = useState<RoadSign | null>(null);

  // Filtered list based on tab and search
  const filteredSigns = useMemo(() => {
    if (!isOpen) return [];
    const query = searchQuery.toLowerCase().trim();
    return ROAD_SIGNS_DATA.filter((sign) => {
      const matchesCategory = selectedCategory === 'all' || sign.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        sign.nameEn.toLowerCase().includes(query) ||
        sign.nameMizo.toLowerCase().includes(query) ||
        sign.descriptionEn.toLowerCase().includes(query) ||
        sign.descriptionMizo.toLowerCase().includes(query)
      );
    });
  }, [isOpen, selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    return {
      all: ROAD_SIGNS_DATA.length,
      mandatory: ROAD_SIGNS_DATA.filter(s => s.category === 'mandatory').length,
      cautionary: ROAD_SIGNS_DATA.filter(s => s.category === 'cautionary').length,
      informatory: ROAD_SIGNS_DATA.filter(s => s.category === 'informatory').length,
    };
  }, []);

  return (
    <section id="road-signs-section" className="py-8 sm:py-12 bg-[#0492C2] text-white border-b border-cyan-400/30 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* CLOSED STATE: Lightweight Homepage Banner / Launcher Card */}
        {!isOpen && (
          <div className="bg-[#023d52] border-2 border-white/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              
              <div className="space-y-2 text-center md:text-left">
                <div className="inline-flex items-center gap-2 bg-[#012f40] text-cyan-200 border border-cyan-300/40 text-xs font-bold px-3 py-1 rounded-full shadow-inner">
                  <Compass className="w-3.5 h-3.5 text-amber-300" />
                  <span>{language === 'mizo' ? 'KAWTTHLER HRIATNA CHIN' : 'TRAFFIC SIGNS DIRECTORY'}</span>
                </div>

                <h3 className="text-xl sm:text-3xl font-black text-white tracking-tight">
                  {language === 'mizo' 
                    ? 'Road Signs Guide (Dan & Fimkhurna Chhinchhiahna)' 
                    : 'Road Signs & Traffic Symbols Guide'}
                </h3>
                
                <p className="text-xs sm:text-sm text-cyan-100 max-w-xl leading-relaxed">
                  {language === 'mizo'
                    ? 'Mandatory (Thupui), Cautionary (Fimkhurna) leh Informatory (Hriattirna) road sign zawng zawng Mizo leh English-a zir theihna. En turin a hnuaia button hi hmet rawh.'
                    : 'Master all official mandatory, cautionary, and informatory road signs with side-by-side bilingual translations. Click below to view the guide.'}
                </p>

                {/* Category preview pills */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#012f40] text-rose-200 border border-rose-500/40">
                    🛑 Mandatory ({categoryCounts.mandatory})
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#012f40] text-amber-200 border border-amber-500/40">
                    ⚠️ Cautionary ({categoryCounts.cautionary})
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#012f40] text-cyan-200 border border-cyan-400/40">
                    ℹ️ Informatory ({categoryCounts.informatory})
                  </span>
                </div>
              </div>

              {/* Prominent Toggle Open Button */}
              <button
                id="btn-open-road-signs"
                type="button"
                onClick={() => onToggle(true)}
                className="w-full md:w-auto px-7 py-4 bg-slate-900 hover:bg-slate-800 text-white font-black text-sm sm:text-base rounded-2xl shadow-xl transition-all hover:scale-102 flex items-center justify-center gap-3 cursor-pointer shrink-0 border border-cyan-300/40"
              >
                <BookOpen className="w-5 h-5 text-amber-300" />
                <span>{language === 'mizo' ? 'Road Signs Guide En Rawh' : 'Open Road Signs Guide'}</span>
                <ArrowRight className="w-4 h-4 text-cyan-300" />
              </button>

            </div>
          </div>
        )}

        {/* OPENED STATE: Full Interactive Road Signs Study Panel */}
        {isOpen && (
          <div className="space-y-6">
            
            {/* Top Control Bar with Close Button */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#023d52] p-5 sm:p-6 rounded-3xl border border-white/30 shadow-xl">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#012f40] text-cyan-200 border border-cyan-300/40 text-xs font-bold px-3 py-1 rounded-full mb-2">
                  <Compass className="w-3.5 h-3.5 text-amber-300" />
                  <span>{language === 'mizo' ? 'KAWTTHLER HRIATNA CHIN' : 'TRAFFIC SIGNS DIRECTORY'}</span>
                </div>
                <h3 className="text-xl sm:text-3xl font-black text-white">
                  {language === 'mizo' ? 'Road Signs Guide (Mizo & English)' : 'Road Signs Directory'}
                </h3>
                <p className="text-xs sm:text-sm text-cyan-100 mt-0.5">
                  {language === 'mizo'
                    ? 'Mandatory, Cautionary leh Informatory signs te Mizo leh English-a tarlan a ni.'
                    : 'Bilingual study directory of official traffic and road regulations.'}
                </p>
              </div>

              {/* Clean Close Button */}
              <button
                id="btn-close-road-signs-top"
                type="button"
                onClick={() => onToggle(false)}
                className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm rounded-xl border border-white/30 transition-colors flex items-center gap-2 cursor-pointer shrink-0 shadow-sm"
              >
                <X className="w-4 h-4 text-rose-300" />
                <span>{language === 'mizo' ? 'Guide Khar Rawh' : 'Close Guide'}</span>
              </button>
            </div>

            {/* Category Explanation Banner */}
            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-[#023d52] p-3.5 rounded-2xl border border-rose-400/30 flex items-start gap-2.5">
                <div className="p-1.5 rounded-lg bg-rose-950 text-rose-300 border border-rose-600/40 shrink-0">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-rose-200 text-xs font-bold block">
                    1. Mandatory Signs (Thupui)
                  </strong>
                  <p className="text-cyan-100 leading-snug font-normal text-[11px] mt-0.5">
                    {language === 'mizo'
                      ? 'Dan zawm ngei ngei tur, bawhchhiatin hremna leh fine awm theite (Circle).'
                      : 'Compulsory regulatory signs with strict penalties.'}
                  </p>
                </div>
              </div>

              <div className="bg-[#023d52] p-3.5 rounded-2xl border border-amber-400/30 flex items-start gap-2.5">
                <div className="p-1.5 rounded-lg bg-amber-950 text-amber-300 border border-amber-500/40 shrink-0">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-amber-200 text-xs font-bold block">
                    2. Cautionary Signs (Fimkhurna)
                  </strong>
                  <p className="text-cyan-100 leading-snug font-normal text-[11px] mt-0.5">
                    {language === 'mizo'
                      ? 'Hma lama kawng hlauhawm leh kawi chhipchhuan hriattirna (Triangle).'
                      : 'Warning triangles alerting drivers of hazards.'}
                  </p>
                </div>
              </div>

              <div className="bg-[#023d52] p-3.5 rounded-2xl border border-cyan-300/30 flex items-start gap-2.5">
                <div className="p-1.5 rounded-lg bg-[#012f40] text-cyan-300 border border-cyan-400/40 shrink-0">
                  <Info className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-cyan-200 text-xs font-bold block">
                    3. Informatory Signs (Hriattirna)
                  </strong>
                  <p className="text-cyan-100 leading-snug font-normal text-[11px] mt-0.5">
                    {language === 'mizo'
                      ? 'Damdawi in, Petrol pump, Parking awmna hriattirna (Rectangle).'
                      : 'Guidance signs for fuel, hospitals, and parking.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Filter Tabs & Search */}
            <div className="bg-[#023d52] p-4 rounded-2xl border border-white/20 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg">
              
              {/* Category Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                    selectedCategory === 'all'
                      ? 'bg-white text-[#024e69] shadow-md font-black'
                      : 'bg-[#012f40] text-cyan-100 hover:text-white border border-cyan-300/30'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{language === 'mizo' ? 'Zawng Zawng' : 'All Signs'} ({categoryCounts.all})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedCategory('mandatory')}
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                    selectedCategory === 'mandatory'
                      ? 'bg-rose-600 text-white shadow-md'
                      : 'bg-[#012f40] text-cyan-100 hover:text-white border border-cyan-300/30'
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-300" />
                  <span>Mandatory ({categoryCounts.mandatory})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedCategory('cautionary')}
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                    selectedCategory === 'cautionary'
                      ? 'bg-amber-400 text-slate-950 font-black shadow-md'
                      : 'bg-[#012f40] text-cyan-100 hover:text-white border border-cyan-300/30'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
                  <span>Cautionary ({categoryCounts.cautionary})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedCategory('informatory')}
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                    selectedCategory === 'informatory'
                      ? 'bg-[#0492C2] text-white shadow-md border border-white'
                      : 'bg-[#012f40] text-cyan-100 hover:text-white border border-cyan-300/30'
                  }`}
                >
                  <Info className="w-3.5 h-3.5 text-cyan-200" />
                  <span>Informatory ({categoryCounts.informatory})</span>
                </button>
              </div>

              {/* Fast Search Input */}
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-cyan-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={language === 'mizo' ? 'Zawnna (Eg: Stop, U-turn)...' : 'Search sign name or rule...'}
                  className="w-full bg-[#012f40] border border-cyan-300/40 rounded-xl pl-9 pr-8 py-2 text-xs sm:text-sm text-white placeholder:text-cyan-200/60 focus:outline-hidden focus:border-white transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-cyan-300 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

            </div>

            {/* Grid of Signs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredSigns.map((sign) => (
                <SignCard
                  key={sign.id}
                  sign={sign}
                  language={language}
                  onSelect={setSelectedSign}
                />
              ))}
            </div>

            {/* Bottom Close Button */}
            <div className="text-center pt-4">
              <button
                id="btn-close-road-signs-bottom"
                type="button"
                onClick={() => {
                  onToggle(false);
                  const el = document.getElementById('road-signs-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm rounded-xl border border-white/30 transition-colors inline-flex items-center gap-2 cursor-pointer shadow-lg"
              >
                <ChevronUp className="w-4 h-4 text-amber-300" />
                <span>{language === 'mizo' ? 'Guide Kharna (Close)' : 'Close Road Signs Guide'}</span>
              </button>
            </div>

          </div>
        )}

      </div>

      {/* Lightbox Modal for Inspected Sign */}
      {selectedSign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="bg-[#023d52] border-2 border-white/40 text-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative">
            
            {/* Modal Top */}
            <div className="p-5 bg-[#012f40] border-b border-cyan-400/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-cyan-200 block mb-0.5">
                  {selectedSign.category.toUpperCase()} SIGN DETAILS
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white">
                  {selectedSign.nameEn}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSign(null)}
                className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-cyan-200 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 space-y-4">
              <div className="bg-[#012f40] rounded-2xl p-4 border border-cyan-300/30 flex items-center justify-center">
                <TrafficSignGraphic iconType={selectedSign.iconType} shape={selectedSign.shape} size={120} />
              </div>

              <div className="grid grid-cols-2 gap-3 bg-[#012f40] p-3.5 rounded-2xl border border-cyan-300/30">
                <div>
                  <span className="text-[10px] font-bold text-cyan-300 block uppercase">English Title</span>
                  <strong className="text-sm text-white block mt-0.5">{selectedSign.nameEn}</strong>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-emerald-300 block uppercase">Mizo Hming</span>
                  <strong className="text-sm text-emerald-200 block mt-0.5">{selectedSign.nameMizo}</strong>
                </div>
              </div>

              <div className="space-y-2.5 text-xs leading-relaxed">
                <div className="bg-[#012f40] p-3 rounded-xl border border-cyan-400/20">
                  <strong className="text-emerald-300 block mb-0.5 font-bold">Mizo Hrilhfiahna &amp; Dan:</strong>
                  <p className="text-cyan-50">{selectedSign.descriptionMizo}</p>
                </div>

                <div className="bg-[#012f40] p-3 rounded-xl border border-cyan-400/20">
                  <strong className="text-cyan-200 block mb-0.5 font-bold">English Regulation Note:</strong>
                  <p className="text-cyan-100">{selectedSign.descriptionEn}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSign(null)}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors cursor-pointer"
              >
                {language === 'mizo' ? 'Khar Rawh' : 'Close Details'}
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
