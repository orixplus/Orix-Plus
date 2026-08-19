import React, { useState } from 'react';
import { 
  Lock, 
  Unlock, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  BookOpen, 
  ArrowRight, 
  AlertCircle,
  QrCode,
  CreditCard,
  Download
} from 'lucide-react';
import { Language, PaymentState, QuizResult } from '../types';
import { StudyGuideViewer } from './StudyGuideViewer';
import { PaymentModal } from './PaymentModal';

interface StudyGuideSectionProps {
  language: Language;
  testResult: QuizResult | null;
  paymentState: PaymentState;
  onPaymentSuccess: (paymentDetails: PaymentState) => void;
  onScrollToMockTest: () => void;
}

export const StudyGuideSection: React.FC<StudyGuideSectionProps> = ({
  language,
  testResult,
  paymentState,
  onPaymentSuccess,
  onScrollToMockTest,
}) => {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState<boolean>(false);

  const isTestCompleted = testResult !== null;
  const isPaid = paymentState.isPaid;
  const isFullyUnlocked = isTestCompleted && isPaid;

  return (
    <section 
      id="study-guide-section" 
      className="py-12 sm:py-16 bg-gradient-to-b from-slate-950 via-[#0b1329] to-slate-950 text-white relative overflow-hidden border-b border-slate-800"
    >
      {/* Background Decorative Accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-amber-950/70 border border-amber-500/40 text-amber-300 text-xs font-bold px-4 py-1.5 rounded-full mb-3 shadow-inner">
            <BookOpen className="w-3.5 h-3.5" />
            <span>PAID STUDY MATERIAL • ₹199 FIXED FEE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            {language === 'mizo'
              ? 'Lirthei Khalhtute Hriattur PDF Study Guide'
              : 'Rules of the Road Regulations, 1989 Official PDF Guide'}
          </h2>

          <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
            {language === 'mizo'
              ? 'Mock test i zawh hnuah Cheng ₹199 pein he official driving rules study guide hi a hnuaiah hian i unlock thei ang.'
              : 'Unlock the complete 33-section driving regulations handbook for ₹199 after completing the mock exam.'}
          </p>
        </div>

        {/* 2-Step Strict Requirement Progress Box */}
        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-10">
          
          {/* Step 1: Mock Test Completed Requirement */}
          <div className={`p-4 rounded-2xl border transition-all flex items-center gap-3.5 ${
            isTestCompleted 
              ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-100 shadow-md shadow-emerald-950/40' 
              : 'bg-slate-900/80 border-slate-800 text-slate-400'
          }`}>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
              isTestCompleted ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}>
              {isTestCompleted ? <CheckCircle2 className="w-5 h-5" /> : '1'}
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-bold uppercase tracking-wider block text-blue-400">
                Step 1: Mock Test
              </span>
              <span className="text-xs sm:text-sm font-semibold truncate block text-slate-200">
                {isTestCompleted 
                  ? (language === 'mizo' ? `Mock Test I Zo Tawh (${testResult?.scorePercentage}%)` : `Mock Test Completed (${testResult?.scorePercentage}%)`) 
                  : (language === 'mizo' ? 'Mock Test ti hmasa phawt rawh' : 'Must complete Mock Test first')}
              </span>
            </div>
          </div>

          {/* Step 2: ₹199 Payment Requirement */}
          <div className={`p-4 rounded-2xl border transition-all flex items-center gap-3.5 ${
            isPaid 
              ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-100 shadow-md shadow-emerald-950/40' 
              : 'bg-slate-900/80 border-slate-800 text-slate-400'
          }`}>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
              isPaid ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}>
              {isPaid ? <CheckCircle2 className="w-5 h-5" /> : '2'}
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-bold uppercase tracking-wider block text-amber-400">
                Step 2: ₹199 Payment
              </span>
              <span className="text-xs sm:text-sm font-semibold truncate block text-slate-200">
                {isPaid 
                  ? (language === 'mizo' ? 'Cheng ₹199 Pek Fel A Ni' : 'Payment Verified (₹199 Paid)') 
                  : (language === 'mizo' ? 'Cheng ₹199 pein unlock rawh' : 'Pay ₹199 to Unlock PDF')}
              </span>
            </div>
          </div>

        </div>

        {/* State A: UNLOCKED STATE (Both Test is Completed AND Payment is Done) */}
        {isFullyUnlocked ? (
          <div>
            <div className="bg-emerald-950/60 border border-emerald-500/50 rounded-2xl p-4 mb-6 flex items-center justify-between gap-4 text-emerald-100 text-xs sm:text-sm shadow-xl">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
                <div>
                  <span className="font-bold block text-white text-sm">
                    {language === 'mizo' ? 'PDF Study Guide Unlock A Ni Tawh E!' : 'Study Guide Successfully Unlocked!'}
                  </span>
                  <span className="text-emerald-300">
                    Txn ID: {paymentState.transactionId || 'OP-VERIFIED'} • {language === 'mizo' ? 'A hnuaiah hian chhiarin i download thei e.' : 'You can view the full guide and download your PDF below.'}
                  </span>
                </div>
              </div>
            </div>

            {/* The Fully Styled Dark Theme PDF Guide Viewer & Downloader */}
            <StudyGuideViewer language={language} />
          </div>
        ) : (
          /* State B: LOCKED STATE (Clear benefits, prominent ₹199 price, button to pay or finish test) */
          <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-2xl border border-slate-800 relative overflow-hidden">
            
            {/* Header Badge */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-black text-2xl flex items-center justify-center shadow-md border border-blue-400/30">
                  O+
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    Orix Plus • Rules of the Road 1989 Guide
                  </h3>
                  <span className="text-xs font-semibold text-blue-400">
                    {language === 'mizo' ? 'Lirthei Dan & Hrai Handbook Kimchang' : 'Complete Statutory Study Handbook'}
                  </span>
                </div>
              </div>

              {/* Ultra Prominent Price Tag Badge */}
              <div className="bg-gradient-to-r from-amber-950/80 to-slate-900 border-2 border-amber-500/80 px-6 py-3 rounded-2xl text-right shadow-lg">
                <span className="text-[11px] text-amber-400 font-black block uppercase tracking-wider">
                  {language === 'mizo' ? 'Man (One-time Fee)' : 'One-time Fee'}
                </span>
                <span className="text-3xl sm:text-4xl font-black text-amber-300">₹199</span>
              </div>
            </div>

            {/* Feature Highlights Grid */}
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              
              <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold">Rules of the Road Regulations, 1989</strong>
                    <span>Section 1 atanga 33 thleng Mizo tawnga lehlin leh hrilhfiahna kimchang.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold">Lirthei Park Lohna Tur Hmun 11 Te</strong>
                    <span>Danina khap tlat hmun 11 te chipchiar taka tarlan vek a ni.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold">Inhnuh (Towing) Dan & Speed Limit</strong>
                    <span>Tow rope meter 5, plate 75mm, speed limit 24 kmph dan te.</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold">Motor Vehicles Act 1988 Sections & Fines</strong>
                    <span>Section 185 (Zu ruih hremna), Section 194 (Overloading), Section 134 (Accident duty) etc.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold">Document 5 Engtik Laia Pai Tur</strong>
                    <span>Driving Licence, RC, Tax token, Insurance, PUC certificate dan.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold">Printable PDF & Multi-Device Access</strong>
                    <span>Phone, Tablet, Laptop atanga chhiar theih leh print chhuah theih.</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Strict Restriction Lock & Action Area */}
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-inner">
              
              <div className="flex items-start gap-3.5">
                <div className="p-3 bg-blue-950 text-blue-400 rounded-xl shrink-0 mt-1 border border-blue-800/40">
                  <Lock className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm sm:text-base">
                    {language === 'mizo' ? 'PDF Guide Unlock Dan (₹199):' : 'How to Unlock PDF Guide (₹199):'}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {!isTestCompleted 
                      ? (language === 'mizo' ? '1. Mock Test i la zo lo. A chunga Mock test hi chhang zo hmasa rawh le.' : '1. You have not finished the Mock Test yet. Please complete the test above first.')
                      : (language === 'mizo' ? '1. Mock test i zo tawh e! Step 2-ah Cheng ₹199 pein guide hi unlock rawh.' : '1. Mock Test Completed! Now pay ₹199 to unlock and download your PDF handbook.')
                    }
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-3">
                {!isTestCompleted ? (
                  <button
                    type="button"
                    onClick={onScrollToMockTest}
                    className="w-full sm:w-auto px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer border border-slate-700"
                  >
                    <span>{language === 'mizo' ? 'Mock Test Chhang Hmasa Rawh' : 'Take Mock Test First'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    id="btn-unlock-pdf-pay"
                    type="button"
                    onClick={() => setIsPaymentModalOpen(true)}
                    className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg transition-transform hover:scale-103 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    <span>{language === 'mizo' ? 'Cheng ₹199 Pein Unlock Rawh' : 'Pay ₹199 & Unlock PDF'}</span>
                  </button>
                )}
              </div>

            </div>

          </div>
        )}

      </div>

      {/* Payment Gateway Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onPaymentSuccess={onPaymentSuccess}
        language={language}
      />
    </section>
  );
};
