import React, { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { 
  Check, 
  X, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft, 
  Award, 
  Clock, 
  Flag, 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Download, 
  BookCheck, 
  ShieldCheck, 
  Zap, 
  Sparkles, 
  Home, 
  CheckCircle,
  LogOut,
  AlertTriangle
} from 'lucide-react';
import { Question, QuizResult, Language, PaymentState } from '../types';
import { COMPREHENSIVE_QUESTIONS } from '../data/questions';
import { generateDrivingRulesPDF } from '../utils/pdfGenerator';
import { PaymentModal } from './PaymentModal';
import { PolicyTab } from './LegalPoliciesModal';

interface MockTestProps {
  language: Language;
  onTestComplete: (result: QuizResult) => void;
  onResetSession: () => void;
  onExitToHome?: () => void;
  onOpenPolicy?: (tab: PolicyTab) => void;
}

export const MockTest: React.FC<MockTestProps> = ({
  language,
  onTestComplete,
  onResetSession,
  onExitToHome,
  onOpenPolicy,
}) => {
  // Test configuration
  const [testMode, setTestMode] = useState<'full' | 'quick'>('full');
  const [activeQuestions, setActiveQuestions] = useState<Question[]>(COMPREHENSIVE_QUESTIONS);
  const [isTestStarted, setIsTestStarted] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [showExitConfirm, setShowExitConfirm] = useState<boolean>(false);

  // Active quiz states
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<number, boolean>>({});
  const [timeSpent, setTimeSpent] = useState<number>(0);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'correct'>('all');

  // In-panel Payment & Download State
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState<boolean>(false);
  const [paymentState, setPaymentState] = useState<PaymentState>({ isPaid: false });
  const [downloadSuccessRedirect, setDownloadSuccessRedirect] = useState<boolean>(false);
  const [redirectCountdown, setRedirectCountdown] = useState<number>(3);

  // Timer Ref
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const redirectTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize Questions based on mode
  useEffect(() => {
    if (testMode === 'full') {
      setActiveQuestions(COMPREHENSIVE_QUESTIONS);
    } else {
      setActiveQuestions(COMPREHENSIVE_QUESTIONS.slice(0, 15));
    }
  }, [testMode]);

  // Timer effect
  useEffect(() => {
    if (isTestStarted && !isSubmitted) {
      timerRef.current = setInterval(() => {
        setTimeSpent((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTestStarted, isSubmitted]);

  // Handle option select - Instant Visual Checkmark/Cross (Visual Only, no text)
  const handleSelectOption = useCallback((questionId: number, optionIndex: number) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  }, [isSubmitted]);

  // Toggle Flag
  const toggleFlag = useCallback((questionId: number) => {
    setFlaggedQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  }, []);

  // Start Test
  const handleStartTest = (mode: 'full' | 'quick') => {
    setTestMode(mode);
    const questions = mode === 'full' ? COMPREHENSIVE_QUESTIONS : COMPREHENSIVE_QUESTIONS.slice(0, 15);
    setActiveQuestions(questions);
    setUserAnswers({});
    setFlaggedQuestions({});
    setCurrentIndex(0);
    setTimeSpent(0);
    setIsSubmitted(false);
    setShowExitConfirm(false);
    setIsTestStarted(true);
    setPaymentState({ isPaid: false });
    setDownloadSuccessRedirect(false);
  };

  // Safe Exit Confirmation Handler
  const handleConfirmExit = () => {
    setShowExitConfirm(false);
    setIsTestStarted(false);
    setIsSubmitted(false);
    setUserAnswers({});
    setFlaggedQuestions({});
    if (timerRef.current) clearInterval(timerRef.current);
    if (onExitToHome) {
      onExitToHome();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Calculate Score
  const calculateResult = (): QuizResult => {
    let correctCount = 0;
    activeQuestions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswerIndex) {
        correctCount++;
      }
    });

    const scorePercentage = Math.round((correctCount / activeQuestions.length) * 100);
    const passed = scorePercentage >= 60;

    return {
      totalQuestions: activeQuestions.length,
      correctAnswers: correctCount,
      scorePercentage,
      passed,
      timeSpentSeconds: timeSpent,
      completedAt: new Date().toISOString(),
      userAnswers,
    };
  };

  // Submit Test
  const handleSubmitTest = () => {
    const result = calculateResult();
    setIsSubmitted(true);
    onTestComplete(result);

    if (result.passed) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }

    const resultsElem = document.getElementById('quiz-results-container');
    if (resultsElem) {
      resultsElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle Payment Success inside mock test
  const handlePaymentSuccess = (paymentDetails: PaymentState) => {
    setPaymentState(paymentDetails);
    setIsPaymentModalOpen(false);
  };

  // Handle Download PDF and Auto-Redirect to Home
  const handleDownloadAndRedirect = () => {
    generateDrivingRulesPDF();

    setDownloadSuccessRedirect(true);
    setRedirectCountdown(3);

    let count = 3;
    redirectTimerRef.current = setInterval(() => {
      count -= 1;
      setRedirectCountdown(count);
      if (count <= 0) {
        if (redirectTimerRef.current) clearInterval(redirectTimerRef.current);
        executeRedirectToHome();
      }
    }, 1000);
  };

  const executeRedirectToHome = () => {
    if (redirectTimerRef.current) clearInterval(redirectTimerRef.current);
    setIsSubmitted(false);
    setIsTestStarted(false);
    setUserAnswers({});
    setPaymentState({ isPaid: false });
    setDownloadSuccessRedirect(false);
    onResetSession();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Format Time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQ = activeQuestions[currentIndex];
  const answeredCount = Object.keys(userAnswers).length;
  const progressPercent = Math.round((answeredCount / activeQuestions.length) * 100);
  const result = isSubmitted ? calculateResult() : null;

  return (
    <section id="mock-test-section" className="py-10 sm:py-16 bg-[#0492C2] text-white border-b border-cyan-400/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-[#024e69] text-cyan-100 border border-white/30 text-xs font-bold px-3.5 py-1.5 rounded-full mb-3 shadow-md">
            <Award className="w-3.5 h-3.5 text-amber-300" />
            <span>{language === 'mizo' ? 'MIZO DRIVING LICENSE MOCK TEST' : 'OFFICIAL SYLLABUS MOCK TEST'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            {language === 'mizo'
              ? 'Lirthei Dan & Hrai Zirna Mock Test'
              : 'Rules of the Road Mock Examination'}
          </h2>
          <p className="text-cyan-50 text-xs sm:text-base mt-2 font-medium">
            {language === 'mizo'
              ? 'Chhan dik leh dik loh chu option i hmeh rualin visual tick (✓) leh cross (✗) hmangin a lang nghal ang.'
              : 'Instant visual feedback (✓ & ✗) appears immediately upon selecting each answer.'}
          </p>
        </div>

        {/* 1. Pre-Test Mode Selection Screen */}
        {!isTestStarted && !isSubmitted && (
          <div className="bg-[#023d52] rounded-3xl border-2 border-white/40 p-6 sm:p-10 shadow-2xl backdrop-blur-xs">
            <div className="grid md:grid-cols-2 gap-6">
              
              {/* Full Exam Card */}
              <div className="border-2 border-cyan-300 rounded-2xl p-6 bg-[#012f40] relative flex flex-col justify-between hover:border-white transition-all shadow-xl">
                <div className="absolute top-4 right-4 bg-amber-400 text-slate-950 text-[11px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider shadow-sm">
                  {language === 'mizo' ? 'Chawhchhuak Kim' : 'Recommended'}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-slate-900 text-amber-300 shadow-md border border-cyan-300/30">
                      <BookCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {language === 'mizo' ? 'Exam Kimchang (35 Questions)' : 'Full Comprehensive Exam (35 MCQs)'}
                      </h3>
                      <span className="text-xs text-cyan-200 font-semibold">
                        {language === 'mizo' ? 'Dan section 1 atanga 33 zawng zawng' : 'Covers all 33 Sections + Act Clauses'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-cyan-100 mb-4 leading-relaxed font-normal">
                    {language === 'mizo'
                      ? 'Lirthei inpelh, park lohna hmun 11, Inhnuh dan, Speed limits, Zu/Drugs rui hremna (Sec 185) leh Document pai tur zawng zawng test-na kimchang a ni.'
                      : 'Comprehensive test across all statutory regulations: overtaking, 11 parking bans, towing rules, speed limits, Section 185 penalties, and mandatory papers.'}
                  </p>
                </div>
                <button
                  id="btn-start-full-test"
                  onClick={() => handleStartTest('full')}
                  className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white font-black py-3.5 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 group cursor-pointer border border-cyan-300/40"
                >
                  <Award className="w-4 h-4 text-amber-300" />
                  <span>{language === 'mizo' ? 'Test Tan Rawh (35 Questions)' : 'Start Full Mock Test (35 MCQs)'}</span>
                  <ArrowRight className="w-4 h-4 text-cyan-300 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Quick Practice Card */}
              <div className="border border-cyan-300/40 rounded-2xl p-6 bg-[#012f40] flex flex-col justify-between hover:border-white transition-all shadow-lg">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-slate-900 text-cyan-200 border border-cyan-300/30">
                      <Zap className="w-6 h-6 text-amber-300" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {language === 'mizo' ? 'Quick Practice (15 Questions)' : 'Quick Practice Mode (15 MCQs)'}
                      </h3>
                      <span className="text-xs text-cyan-200 font-medium">
                        {language === 'mizo' ? 'Hun tlemte neite tan' : 'Rapid revision module'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-cyan-100 mb-4 leading-relaxed font-normal">
                    {language === 'mizo'
                      ? 'Zawhna pawimawh zual 15 hmanga mahni inen fiah zung zung duhte tana ruahman a ni.'
                      : 'A high-impact 15-question practice set selected to quickly refresh fundamental driving rules and road safety habits.'}
                  </p>
                </div>
                <button
                  id="btn-start-quick-test"
                  onClick={() => handleStartTest('quick')}
                  className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer border border-cyan-300/40"
                >
                  <span>{language === 'mizo' ? 'Quick Test Tan Rawh (15 Qs)' : 'Start Quick Practice (15 Qs)'}</span>
                  <ChevronRight className="w-4 h-4 text-cyan-300" />
                </button>
              </div>

            </div>

            {/* Test Instructions */}
            <div className="mt-8 pt-6 border-t border-cyan-400/30">
              <h4 className="text-xs font-bold text-cyan-200 uppercase tracking-wider mb-3">
                {language === 'mizo' ? 'MOCK TEST HRIATZAUNA LEH CRITERIA:' : 'TEST GUIDELINES & PASSING CRITERIA:'}
              </h4>
              <div className="grid sm:grid-cols-3 gap-3 text-xs text-cyan-50">
                <div className="flex items-center gap-2 bg-[#012f40] p-3 rounded-xl border border-cyan-300/30">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{language === 'mizo' ? 'Passing Mark: 60% or higher' : 'Passing Mark: 60% or higher'}</span>
                </div>
                <div className="flex items-center gap-2 bg-[#012f40] p-3 rounded-xl border border-cyan-300/30">
                  <Clock className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>{language === 'mizo' ? 'Duration: Self-paced' : 'Duration: Self-paced, no rush'}</span>
                </div>
                <div className="flex items-center gap-2 bg-[#012f40] p-3 rounded-xl border border-cyan-300/30">
                  <ShieldCheck className="w-4 h-4 text-cyan-300 shrink-0" />
                  <span>{language === 'mizo' ? 'Feedback: Visual ✓ & ✗ instantly' : 'Visual Feedback: Instant ✓ & ✗'}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. Active Quiz State (with Visual Only ✓ and ✗ and dedicated Exit Button) */}
        {isTestStarted && !isSubmitted && currentQ && (
          <div className="bg-[#023d52] rounded-3xl border-2 border-white/40 shadow-2xl overflow-hidden relative">
            
            {/* Top Status Bar: Progress, Timer, and Dedicated Exit Button */}
            <div className="bg-[#012f40] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm border-b border-cyan-400/30">
              <div className="flex items-center gap-3">
                <span className="font-bold bg-slate-900 text-white px-3 py-1 rounded-lg text-xs border border-cyan-300/40">
                  {language === 'mizo' ? `Zawhna ${currentIndex + 1} / ${activeQuestions.length}` : `Question ${currentIndex + 1} of ${activeQuestions.length}`}
                </span>
                <span className="text-cyan-100 hidden sm:inline font-medium">
                  {answeredCount} {language === 'mizo' ? 'chhan tawh' : 'answered'} ({progressPercent}%)
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                {/* Timer */}
                <div className="flex items-center gap-1.5 font-mono text-amber-300 bg-slate-900 border border-cyan-300/40 px-3 py-1 rounded-lg">
                  <Clock className="w-3.5 h-3.5 text-amber-300" />
                  <span>{formatTime(timeSpent)}</span>
                </div>

                {/* Dedicated Exit Button inside the Active Test Panel */}
                <button
                  id="btn-exit-active-test"
                  type="button"
                  onClick={() => setShowExitConfirm(true)}
                  className="px-3 py-1.5 bg-rose-950/90 hover:bg-rose-900 text-rose-200 hover:text-white rounded-lg border border-rose-500/50 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
                  title="Quit Mock Test"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-400" />
                  <span>{language === 'mizo' ? 'Chhuak Rawh (Exit)' : 'Quit Test'}</span>
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-[#012634] h-2">
              <div 
                className="bg-amber-400 h-2 transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / activeQuestions.length) * 100}%` }}
              />
            </div>

            {/* Main Question Body */}
            <div className="p-5 sm:p-8">
              
              {/* Category & Section Reference Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <span className="bg-[#012f40] text-cyan-200 border border-cyan-300/40 text-xs font-bold px-3 py-1 rounded-lg">
                    {currentQ.sectionRef}
                  </span>
                  <span className="text-xs text-cyan-100 font-semibold uppercase tracking-wider">
                    {currentQ.category.replace('_', ' ')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleFlag(currentQ.id)}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg border transition-colors cursor-pointer ${
                    flaggedQuestions[currentQ.id]
                      ? 'bg-amber-950/80 text-amber-300 border-amber-500'
                      : 'text-cyan-100 border-cyan-300/40 hover:bg-[#012f40]'
                  }`}
                >
                  <Flag className={`w-3.5 h-3.5 ${flaggedQuestions[currentQ.id] ? 'fill-amber-400 text-amber-400' : ''}`} />
                  <span>{flaggedQuestions[currentQ.id] ? (language === 'mizo' ? 'Chhinchhiah tawh' : 'Flagged') : (language === 'mizo' ? 'Chhinchhiah' : 'Flag')}</span>
                </button>
              </div>

              {/* Question Text */}
              <h3 className="text-lg sm:text-xl font-black text-white leading-snug mb-6">
                {language === 'mizo' ? currentQ.questionMizo : currentQ.questionEn}
              </h3>

              {/* Options List with VISUAL ONLY (✓ and ✗) Instant Feedback */}
              <div className="space-y-3 mb-6">
                {(language === 'mizo' ? currentQ.optionsMizo : currentQ.optionsEn).map((option, optIdx) => {
                  const hasAnswered = userAnswers[currentQ.id] !== undefined;
                  const isSelected = userAnswers[currentQ.id] === optIdx;
                  const isCorrectAnswer = optIdx === currentQ.correctAnswerIndex;
                  const optionLetters = ['A', 'B', 'C', 'D'];

                  // Visual Only styling logic
                  let cardStyle = 'border-cyan-300/40 bg-[#012f40] text-cyan-50 hover:border-white hover:bg-[#02435b]';
                  let letterBadge = 'bg-slate-900 text-cyan-200 border border-cyan-300/30';
                  let visualIcon = null;

                  if (hasAnswered) {
                    if (isCorrectAnswer) {
                      cardStyle = 'border-emerald-400 bg-emerald-950/80 text-emerald-100 shadow-md shadow-emerald-950/50';
                      letterBadge = 'bg-emerald-600 text-white font-black';
                      visualIcon = (
                        <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                          <Check className="w-5 h-5 stroke-[3.5]" />
                        </div>
                      );
                    } else if (isSelected && !isCorrectAnswer) {
                      cardStyle = 'border-rose-400 bg-rose-950/80 text-rose-100 shadow-md shadow-rose-950/50';
                      letterBadge = 'bg-rose-600 text-white font-black';
                      visualIcon = (
                        <div className="w-7 h-7 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                          <X className="w-5 h-5 stroke-[3.5]" />
                        </div>
                      );
                    } else {
                      cardStyle = 'border-cyan-400/20 bg-[#012634]/50 text-cyan-200/50 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      id={`question-${currentQ.id}-option-${optIdx}`}
                      type="button"
                      onClick={() => handleSelectOption(currentQ.id, optIdx)}
                      className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3.5 cursor-pointer ${cardStyle}`}
                    >
                      <div className="flex items-start gap-3.5 flex-1 min-w-0">
                        <span className={`flex items-center justify-center w-7 h-7 rounded-xl text-xs font-black shrink-0 ${letterBadge}`}>
                          {optionLetters[optIdx]}
                        </span>
                        <span className="text-sm sm:text-base font-semibold pt-0.5 leading-relaxed">
                          {option}
                        </span>
                      </div>

                      {visualIcon && (
                        <div className="shrink-0 ml-2 animate-in zoom-in-50 duration-150">
                          {visualIcon}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Action Buttons: Prev, Next, Submit */}
              <div className="flex items-center justify-between pt-4 border-t border-cyan-400/30 gap-3">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 border transition-all ${
                    currentIndex === 0
                      ? 'opacity-30 cursor-not-allowed border-cyan-400/20 text-cyan-200/50'
                      : 'border-cyan-300/40 text-white bg-[#012f40] hover:bg-slate-900 cursor-pointer'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{language === 'mizo' ? 'Hmasa' : 'Previous'}</span>
                </button>

                <div className="flex items-center gap-2">
                  {currentIndex < activeQuestions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentIndex((prev) => Math.min(activeQuestions.length - 1, prev + 1))}
                      className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-md transition-all cursor-pointer border border-cyan-300/40"
                    >
                      <span>{language === 'mizo' ? 'A dawt' : 'Next'}</span>
                      <ChevronRight className="w-4 h-4 text-cyan-300" />
                    </button>
                  ) : (
                    <button
                      id="btn-submit-exam"
                      type="button"
                      onClick={handleSubmitTest}
                      className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-lg transition-all cursor-pointer border border-emerald-400/40"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{language === 'mizo' ? 'Test Thehlut Rawh' : 'Submit Mock Exam'}</span>
                    </button>
                  )}
                </div>
              </div>

            </div>

            {/* Question Navigation Palette */}
            <div className="bg-[#012f40] border-t border-cyan-400/30 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3 text-xs text-cyan-200">
                <span className="font-bold text-white">
                  {language === 'mizo' ? 'Zawhna Zawng Zawng (Palette):' : 'Question Palette:'}
                </span>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-white"></span>
                    <span>{language === 'mizo' ? 'Chhan tawh' : 'Answered'}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                    <span>{language === 'mizo' ? 'Flagged' : 'Flagged'}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#012634] border border-cyan-400/40"></span>
                    <span>{language === 'mizo' ? 'Chhan loh' : 'Unanswered'}</span>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-12 gap-1.5">
                {activeQuestions.map((q, idx) => {
                  const isAns = userAnswers[q.id] !== undefined;
                  const isFlag = flaggedQuestions[q.id];
                  const isCurr = currentIndex === idx;

                  let btnBg = 'bg-[#012634] text-cyan-200 border-cyan-400/30 hover:border-white';
                  if (isAns) btnBg = 'bg-slate-900 text-white border-white font-bold';
                  if (isFlag) btnBg = 'bg-amber-400 text-slate-950 border-amber-300 font-black';
                  if (isCurr) btnBg += ' ring-2 ring-cyan-200 ring-offset-2 ring-offset-[#012f40] font-black';

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-8 rounded-lg text-xs font-bold border transition-all cursor-pointer flex items-center justify-center ${btnBg}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between pt-3 border-t border-cyan-400/20">
                <span className="text-xs text-cyan-200">
                  {activeQuestions.length - answeredCount} {language === 'mizo' ? 'zawhna chhan loh a la awm' : 'unanswered questions remaining'}
                </span>
                <button
                  type="button"
                  onClick={handleSubmitTest}
                  className="text-xs font-bold text-amber-300 hover:text-white underline cursor-pointer"
                >
                  {language === 'mizo' ? 'Result en nghal rawh' : 'Finish and see results now'}
                </button>
              </div>
            </div>

            {/* Quick Confirmation Dialog for Exiting/Abandoning Test */}
            {showExitConfirm && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-150">
                <div className="bg-[#023d52] border-2 border-white/40 text-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl space-y-5 animate-in zoom-in-95 duration-150 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-rose-950 border border-rose-500/50 text-rose-300 flex items-center justify-center mx-auto shadow-md">
                    <AlertTriangle className="w-6 h-6 text-rose-400" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-white">
                      {language === 'mizo' ? 'Test hi chhuahsan i duh tak tak em?' : 'Quit the Mock Test?'}
                    </h3>
                    <p className="text-xs sm:text-sm text-cyan-100 mt-2 leading-relaxed">
                      {language === 'mizo'
                        ? 'I chhuah chuan i zawhna chhan tawh te hi a bo vek ang a, home page-ah let a ni ang.'
                        : 'If you exit now, your current exam progress will be lost and you will be returned to the home page.'}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowExitConfirm(false)}
                      className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm rounded-xl border border-cyan-300/40 cursor-pointer transition-colors"
                    >
                      {language === 'mizo' ? 'Zomzel Rawh' : 'Continue Test'}
                    </button>
                    <button
                      id="btn-confirm-quit-test"
                      type="button"
                      onClick={handleConfirmExit}
                      className="px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs sm:text-sm rounded-xl shadow-lg border border-rose-400/50 cursor-pointer transition-colors"
                    >
                      {language === 'mizo' ? 'Aw, Chhuak Rawh' : 'Yes, Quit Test'}
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {/* 3. Results Screen with Strict Payment / One-Time Download inside this panel */}
        {isSubmitted && result && (
          <div id="quiz-results-container" className="space-y-8">
            
            {/* Score Banner Card */}
            <div className={`rounded-3xl border-2 p-6 sm:p-10 text-center shadow-2xl relative overflow-hidden backdrop-blur-xs ${
              result.passed 
                ? 'bg-gradient-to-b from-emerald-950/90 via-[#023d52] to-[#012f40] border-emerald-400' 
                : 'bg-gradient-to-b from-amber-950/90 via-[#023d52] to-[#012f40] border-amber-400'
            }`}>
              {result.passed ? (
                <div className="inline-flex items-center gap-1.5 bg-emerald-600 text-white text-xs font-black px-3.5 py-1.5 rounded-full mb-3 shadow-md">
                  <Award className="w-4 h-4" />
                  <span>{language === 'mizo' ? 'I PASS E! CONGRATULATIONS' : 'PASSED! CONGRATULATIONS'}</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 text-xs font-black px-3.5 py-1.5 rounded-full mb-3 shadow-md">
                  <Award className="w-4 h-4" />
                  <span>{language === 'mizo' ? 'ZIRNAWN LEH RAWH (PRACTICE NEEDED)' : 'PRACTICE NEEDED'}</span>
                </div>
              )}

              <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-2">
                {result.scorePercentage}% {language === 'mizo' ? 'Score I Hmu' : 'Final Score'}
              </h3>
              
              <p className="text-sm sm:text-base text-cyan-50 max-w-lg mx-auto mb-6 leading-relaxed font-medium">
                {result.passed ? (
                  language === 'mizo'
                    ? `Thiam hle mai! Zawhna ${result.totalQuestions} zinga ${result.correctAnswers} i chhang dik a, passing criteria (60%) i khum e.`
                    : `Well done! You correctly answered ${result.correctAnswers} out of ${result.totalQuestions} questions and passed.`
                ) : (
                  language === 'mizo'
                    ? `Zawhna ${result.totalQuestions} zinga ${result.correctAnswers} chauh i chhang dik rih. Dan leh hrai te zir nawn lehin mock test hi ti leh rawh le.`
                    : `You answered ${result.correctAnswers} out of ${result.totalQuestions} correctly. Passing mark is 60%.`
                )}
              </p>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mb-8">
                <div className="bg-[#012f40] p-4 rounded-2xl border border-cyan-300/30 shadow-md">
                  <span className="text-xs text-cyan-200 block mb-1 font-medium">{language === 'mizo' ? 'Chhan Dik' : 'Correct'}</span>
                  <span className="text-2xl font-black text-emerald-400">{result.correctAnswers}</span>
                </div>
                <div className="bg-[#012f40] p-4 rounded-2xl border border-cyan-300/30 shadow-md">
                  <span className="text-xs text-cyan-200 block mb-1 font-medium">{language === 'mizo' ? 'Chhan Dik Lo' : 'Incorrect'}</span>
                  <span className="text-2xl font-black text-rose-400">{result.totalQuestions - result.correctAnswers}</span>
                </div>
                <div className="bg-[#012f40] p-4 rounded-2xl border border-cyan-300/30 shadow-md">
                  <span className="text-xs text-cyan-200 block mb-1 font-medium">{language === 'mizo' ? 'Hun Hman Zat' : 'Time Spent'}</span>
                  <span className="text-xl font-bold text-white">{formatTime(result.timeSpentSeconds)}</span>
                </div>
                <div className="bg-[#012f40] p-4 rounded-2xl border border-cyan-300/30 shadow-md">
                  <span className="text-xs text-cyan-200 block mb-1 font-medium">{language === 'mizo' ? 'Status' : 'Status'}</span>
                  <span className={`text-base font-black uppercase ${result.passed ? 'text-emerald-400' : 'text-amber-300'}`}>
                    {result.passed ? (language === 'mizo' ? 'Passed' : 'Passed') : (language === 'mizo' ? 'Failed' : 'Failed')}
                  </span>
                </div>
              </div>

              {/* Retake Button & Home Button */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleStartTest(testMode)}
                  className="px-6 py-3.5 rounded-xl border border-white/40 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors"
                >
                  <RotateCcw className="w-4 h-4 text-amber-300" />
                  <span>{language === 'mizo' ? 'Test Ti Nawn Leh Rawh' : 'Retake Mock Test'}</span>
                </button>
              </div>

              {/* STRICT IN-PANEL PAYMENT & PDF DOWNLOAD OPTION (Only placed here, nowhere else) */}
              <div className="mt-8 pt-8 border-t border-cyan-400/30 max-w-2xl mx-auto">
                
                {/* Case 1: Download redirect in progress */}
                {downloadSuccessRedirect ? (
                  <div className="bg-emerald-950/90 border-2 border-emerald-400 rounded-2xl p-6 text-center animate-in zoom-in-95 duration-200 shadow-2xl">
                    <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3 border border-emerald-400/40">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-black text-white mb-1">
                      {language === 'mizo' ? 'PDF Download Fel A Ni E!' : 'PDF Downloaded Successfully!'}
                    </h4>
                    <p className="text-xs sm:text-sm text-emerald-200 mb-4">
                      {language === 'mizo' 
                        ? `Home page-ah reiloteah let leh a ni ang (${redirectCountdown}s)...` 
                        : `Returning to home page in ${redirectCountdown} seconds...`}
                    </p>
                    <button
                      type="button"
                      onClick={executeRedirectToHome}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer transition-colors inline-flex items-center gap-2"
                    >
                      <Home className="w-4 h-4" />
                      <span>{language === 'mizo' ? 'Home-ah Let Nghal Rawh' : 'Return to Home Now'}</span>
                    </button>
                  </div>
                ) : paymentState.isPaid ? (
                  /* Case 2: Payment Completed -> Download PDF button ready */
                  <div className="bg-[#012f40] rounded-2xl p-6 border-2 border-emerald-400 text-left shadow-xl">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div>
                        <span className="text-xs font-black uppercase text-emerald-400 tracking-wider flex items-center gap-1.5 mb-1">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>PDF STUDY GUIDE UNLOCKED (PAID ₹199)</span>
                        </span>
                        <h4 className="text-base sm:text-lg font-bold text-white mb-1">
                          Rules of the Road Regulations 1989 Official Handbook
                        </h4>
                        <p className="text-xs text-cyan-100">
                          {language === 'mizo'
                            ? 'Download hnuah home page-ah let a ni ang.'
                            : 'Clicking download will save the PDF and automatically return to home.'}
                        </p>
                      </div>

                      <button
                        id="btn-download-pdf-after-payment"
                        type="button"
                        onClick={handleDownloadAndRedirect}
                        className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl transition-transform hover:scale-103 cursor-pointer shrink-0 border border-emerald-400/40"
                      >
                        <Download className="w-4 h-4" />
                        <span>{language === 'mizo' ? 'Download PDF Guide' : 'Download PDF Guide'}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Case 3: Test Finished -> Option to Pay ₹199 to unlock PDF Study Guide */
                  <div className="bg-[#012f40] rounded-2xl p-6 border-2 border-cyan-300 text-left shadow-xl">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div>
                        <div className="inline-flex items-center gap-1.5 bg-slate-900 border border-cyan-300/40 text-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded-md mb-2">
                          <Sparkles className="w-3 h-3" />
                          <span>OFFICIAL STUDY HANDBOOK</span>
                        </div>
                        <h4 className="text-base sm:text-lg font-bold text-white mb-1">
                          {language === 'mizo' ? 'Lirthei Dan Bu Kimchang (PDF Guide)' : 'Complete Road Regulations PDF Guide'}
                        </h4>
                        <p className="text-xs text-cyan-100 max-w-md leading-relaxed">
                          {language === 'mizo'
                            ? 'Rules of the Road Regulations 1989 (Section 1-33), Fines, leh Safety Dan zawng zawng buatsaihna bu.'
                            : 'All 33 statutory regulations, 11 prohibited parking spots, Section 185 penalties, and driver safety duties.'}
                        </p>
                      </div>

                      <div className="w-full sm:w-auto flex flex-col items-center sm:items-end gap-2 shrink-0">
                        <button
                          id="btn-open-payment-modal"
                          type="button"
                          onClick={() => setIsPaymentModalOpen(true)}
                          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl transition-transform hover:scale-103 cursor-pointer border border-cyan-300/40"
                        >
                          <Lock className="w-4 h-4 text-amber-300" />
                          <span>{language === 'mizo' ? 'Cheng ₹199 Pein Unlock Rawh' : 'Pay ₹199 & Unlock PDF'}</span>
                        </button>
                        <span className="text-[11px] text-cyan-200 font-medium">One-time fee • Instant download</span>
                      </div>
                    </div>
                  </div>
                )}

              </div>

            </div>

            {/* Answer Review Section */}
            <div className="bg-[#023d52] rounded-3xl border-2 border-white/40 p-6 sm:p-8 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-cyan-400/30">
                <div>
                  <h4 className="text-lg font-bold text-white">
                    {language === 'mizo' ? 'Zawhna Chhan Review & Hrilhfiahna' : 'Answer Review & Detailed Rule Explanations'}
                  </h4>
                  <p className="text-xs text-cyan-100">
                    {language === 'mizo' ? 'Section tina dan tarlan te a hnuaiah hian uluk takin en nawn rawh' : 'Review every question against the statutory Rules of the Road Regulations 1989'}
                  </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-1 bg-[#012f40] p-1 rounded-xl text-xs font-bold border border-cyan-300/30">
                  <button
                    type="button"
                    onClick={() => setReviewFilter('all')}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      reviewFilter === 'all' ? 'bg-slate-900 text-white shadow-xs border border-white' : 'text-cyan-200 hover:text-white'
                    }`}
                  >
                    {language === 'mizo' ? `Zawng Zawng (${activeQuestions.length})` : `All (${activeQuestions.length})`}
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewFilter('incorrect')}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      reviewFilter === 'incorrect' ? 'bg-rose-600 text-white shadow-xs' : 'text-cyan-200 hover:text-white'
                    }`}
                  >
                    {language === 'mizo' ? `Dik Lo (${activeQuestions.length - result.correctAnswers})` : `Incorrect (${activeQuestions.length - result.correctAnswers})`}
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewFilter('correct')}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      reviewFilter === 'correct' ? 'bg-emerald-600 text-white shadow-xs' : 'text-cyan-200 hover:text-white'
                    }`}
                  >
                    {language === 'mizo' ? `Dik (${result.correctAnswers})` : `Correct (${result.correctAnswers})`}
                  </button>
                </div>
              </div>

              {/* Questions Review List */}
              <div className="space-y-5">
                {activeQuestions
                  .filter((q) => {
                    const isCorrect = userAnswers[q.id] === q.correctAnswerIndex;
                    if (reviewFilter === 'incorrect') return !isCorrect;
                    if (reviewFilter === 'correct') return isCorrect;
                    return true;
                  })
                  .map((q) => {
                    const selectedOpt = userAnswers[q.id];
                    const isCorrect = selectedOpt === q.correctAnswerIndex;
                    const options = language === 'mizo' ? q.optionsMizo : q.optionsEn;

                    return (
                      <div
                        key={q.id}
                        className={`rounded-2xl border-2 p-5 transition-all ${
                          isCorrect ? 'bg-emerald-950/40 border-emerald-500/60' : 'bg-rose-950/40 border-rose-500/60'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex items-center gap-2">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black text-white ${
                              isCorrect ? 'bg-emerald-600' : 'bg-rose-600'
                            }`}>
                              {q.id}
                            </span>
                            <span className="text-xs font-bold bg-[#012f40] text-cyan-200 px-2.5 py-0.5 rounded-md border border-cyan-300/30">
                              {q.sectionRef}
                            </span>
                          </div>

                          <span className={`text-xs font-bold flex items-center gap-1 ${
                            isCorrect ? 'text-emerald-300' : 'text-rose-300'
                          }`}>
                            {isCorrect ? <Check className="w-4 h-4 stroke-[3]" /> : <X className="w-4 h-4 stroke-[3]" />}
                            <span>{isCorrect ? (language === 'mizo' ? 'Chhan Dik' : 'Correct') : (language === 'mizo' ? 'Chhan Dik Lo' : 'Incorrect')}</span>
                          </span>
                        </div>

                        {/* Question Text */}
                        <p className="font-bold text-white text-sm sm:text-base mb-4">
                          {language === 'mizo' ? q.questionMizo : q.questionEn}
                        </p>

                        {/* Options */}
                        <div className="grid sm:grid-cols-2 gap-2 mb-4">
                          {options.map((opt, oIdx) => {
                            const isThisCorrect = oIdx === q.correctAnswerIndex;
                            const isThisUserSelection = oIdx === selectedOpt;

                            let optClass = 'bg-[#012f40] border-cyan-300/30 text-cyan-100';
                            if (isThisCorrect) {
                              optClass = 'bg-emerald-950 border-emerald-400 text-emerald-200 font-bold';
                            } else if (isThisUserSelection && !isThisCorrect) {
                              optClass = 'bg-rose-950 border-rose-400 text-rose-200 font-bold';
                            }

                            return (
                              <div
                                key={oIdx}
                                className={`text-xs sm:text-sm p-3 rounded-xl border flex items-center justify-between gap-2 ${optClass}`}
                              >
                                <span>{String.fromCharCode(65 + oIdx)}. {opt}</span>
                                {isThisCorrect && <span className="text-[10px] bg-emerald-400 text-slate-950 font-black px-1.5 py-0.5 rounded-sm">Correct</span>}
                                {isThisUserSelection && !isThisCorrect && <span className="text-[10px] bg-rose-500 text-white font-black px-1.5 py-0.5 rounded-sm">Your pick</span>}
                              </div>
                            );
                          })}
                        </div>

                        {/* Rule Explanation */}
                        <div className="bg-[#012f40] p-3.5 rounded-xl border border-cyan-300/30 text-xs text-cyan-50 leading-relaxed">
                          <span className="font-bold text-amber-300 block mb-1">
                            {language === 'mizo' ? 'Dan Hrilhfiahna:' : 'Statutory Explanation:'}
                          </span>
                          {language === 'mizo' ? q.explanationMizo : q.explanationEn}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

          </div>
        )}

      </div>

      {/* Strict In-Panel Payment Gateway Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onPaymentSuccess={handlePaymentSuccess}
        language={language}
        onOpenPolicy={onOpenPolicy}
      />
    </section>
  );
};
