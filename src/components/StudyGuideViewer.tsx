import React, { useState } from 'react';
import { 
  Download, 
  Printer, 
  Search, 
  BookOpen, 
  FileText, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { EXACT_STUDY_GUIDE_TEXT, STRUCTURED_GUIDE_SECTIONS } from '../data/rulesText';
import { generateDrivingRulesPDF } from '../utils/pdfGenerator';
import { Language } from '../types';

interface StudyGuideViewerProps {
  language: Language;
}

export const StudyGuideViewer: React.FC<StudyGuideViewerProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState<'structured' | 'raw_text'>('structured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    '1': true,
    '2': true,
    '4 & 5': true,
    '15': true,
    '20': true,
    '33': true,
  });

  const toggleSection = (sectionNum: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionNum]: !prev[sectionNum],
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const filteredSections = STRUCTURED_GUIDE_SECTIONS.filter((sec) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      sec.titleMizo.toLowerCase().includes(query) ||
      sec.titleEn.toLowerCase().includes(query) ||
      sec.contentMizo.toLowerCase().includes(query) ||
      sec.contentEn.toLowerCase().includes(query) ||
      sec.number.toLowerCase().includes(query) ||
      sec.category.toLowerCase().includes(query)
    );
  });

  return (
    <div id="pdf-study-guide-viewer" className="bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 border-b border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>OFFICIAL UNLOCKED MATERIAL • ₹199 VERIFIED</span>
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-3">
              <span>Lirthei Khalhtute Hriattur Study Guide</span>
            </h3>
            
            <p className="text-slate-300 text-xs sm:text-sm mt-1.5 max-w-2xl leading-relaxed">
              Rules of the Road Regulations, 1989 &amp; Motor Vehicles Act, 1988 Study Handbook. Complete official statutory text.
            </p>
          </div>

          {/* Action Buttons: Download PDF & Print */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              id="btn-download-pdf"
              type="button"
              onClick={generateDrivingRulesPDF}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition-transform hover:scale-103 cursor-pointer border border-blue-400/30"
            >
              <Download className="w-4 h-4 text-white" />
              <span>{language === 'mizo' ? 'Download PDF Guide' : 'Download PDF Guide'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs sm:text-sm flex items-center gap-2 border border-slate-700 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{language === 'mizo' ? 'Print Guide' : 'Print'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Subheader: Tabs & Search Filter */}
      <div className="border-b border-slate-800 bg-slate-950 p-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Viewer Mode Tabs */}
        <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 shadow-inner w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setActiveTab('structured')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'structured'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{language === 'mizo' ? 'Section Explorer' : 'Structured Sections'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('raw_text')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'raw_text'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{language === 'mizo' ? 'Original Mizo Text' : 'Complete Text (Verbatim)'}</span>
          </button>
        </div>

        {/* Search Filter for Sections */}
        {activeTab === 'structured' && (
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'mizo' ? 'Section / Dan zawnna...' : 'Search regulations or keywords...'}
              className="w-full pl-9 pr-4 py-2 bg-slate-900 rounded-xl border border-slate-700 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-hidden"
            />
          </div>
        )}

      </div>

      {/* Guide Content Body */}
      <div className="p-6 sm:p-8">
        
        {/* Mode 1: Structured Section-by-Section Explorer */}
        {activeTab === 'structured' && (
          <div className="space-y-4">
            {filteredSections.map((sec) => {
              const isExpanded = expandedSections[sec.number];

              return (
                <div
                  key={sec.number}
                  className="rounded-2xl border border-slate-800 bg-slate-950/60 hover:border-slate-700 shadow-md transition-all overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleSection(sec.number)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between text-left bg-slate-900/80 hover:bg-slate-900 transition-colors cursor-pointer gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-black text-xs flex items-center justify-center shrink-0 border border-blue-400/30">
                        {sec.number}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm sm:text-base font-bold text-white">
                            {language === 'mizo' ? sec.titleMizo : sec.titleEn}
                          </h4>
                          <span className="text-[10px] font-bold uppercase bg-blue-950 text-blue-300 border border-blue-800/40 px-2 py-0.5 rounded-md hidden sm:inline">
                            {sec.category}
                          </span>
                        </div>
                        <span className="text-xs text-slate-400 font-medium">
                          {language === 'mizo' ? sec.titleEn : sec.titleMizo}
                        </span>
                      </div>
                    </div>

                    <div className="text-slate-400">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5 text-blue-400" />}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="p-5 sm:p-6 border-t border-slate-800 bg-slate-950 grid md:grid-cols-2 gap-6 text-xs sm:text-sm leading-relaxed">
                      
                      {/* Mizo Version */}
                      <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-blue-400 flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                            <span>Mizo Version:</span>
                          </span>
                        </div>
                        <div className="text-slate-200 whitespace-pre-line font-normal leading-relaxed">
                          {sec.contentMizo}
                        </div>
                      </div>

                      {/* English Translation */}
                      <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-indigo-400 flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                            <span>English Synopsis:</span>
                          </span>
                        </div>
                        <div className="text-slate-200 whitespace-pre-line font-normal leading-relaxed">
                          {sec.contentEn}
                        </div>
                      </div>

                    </div>
                  )}
                </div>
              );
            })}

            {filteredSections.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <FileText className="w-10 h-10 mx-auto mb-2 text-slate-600" />
                <p>No sections match your search query "{searchQuery}".</p>
              </div>
            )}
          </div>
        )}

        {/* Mode 2: Full Original Verbatim Text */}
        {activeTab === 'raw_text' && (
          <div className="bg-slate-950 text-slate-200 p-6 sm:p-8 rounded-2xl font-mono text-xs sm:text-sm leading-relaxed border border-slate-800 shadow-inner overflow-x-auto">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800 text-slate-400">
              <span>DOCUMENT SOURCE: RULES OF THE ROAD REGULATIONS, 1989 (MIZO TRANSCRIPTION)</span>
              <span className="text-emerald-400 font-bold">100% UNEDITED STATUTORY TEXT</span>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-slate-200 selection:bg-blue-600 selection:text-white leading-relaxed">
              {EXACT_STUDY_GUIDE_TEXT}
            </pre>
          </div>
        )}

      </div>

      {/* Footer Info inside Viewer */}
      <div className="bg-slate-950 border-t border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
        <span>© Orix Plus Educational Series • Driving License Test Companion</span>
        <button
          type="button"
          onClick={generateDrivingRulesPDF}
          className="text-blue-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Save PDF to device</span>
        </button>
      </div>

    </div>
  );
};
