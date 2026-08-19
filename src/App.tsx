import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { DisclaimerBanner } from './components/DisclaimerBanner';
import { Hero } from './components/Hero';
import { MockTest } from './components/MockTest';
import { RoadSignsGuide } from './components/RoadSignsGuide';
import { KeyRegulationsSummary } from './components/KeyRegulationsSummary';
import { Footer } from './components/Footer';
import { LegalPoliciesModal, PolicyTab } from './components/LegalPoliciesModal';
import { Language, QuizResult } from './types';

export default function App() {
  const [language, setLanguage] = useState<Language>('mizo');
  const [activeSection, setActiveSection] = useState<string>('mock-test');
  
  // Performance optimization: Road signs hidden by default until button click
  const [isRoadSignsOpen, setIsRoadSignsOpen] = useState<boolean>(false);

  // Payment Gateway Compliance Policies Modal
  const [isLegalModalOpen, setIsLegalModalOpen] = useState<boolean>(false);
  const [activePolicyTab, setActivePolicyTab] = useState<PolicyTab>('terms');

  // Persistent session state for test results (loaded safely once)
  const [testResult, setTestResult] = useState<QuizResult | null>(() => {
    try {
      const saved = localStorage.getItem('orixplus_quiz_result');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleTestComplete = useCallback((result: QuizResult) => {
    setTestResult(result);
    try {
      localStorage.setItem('orixplus_quiz_result', JSON.stringify(result));
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Reset session after one-time download & redirect
  const handleResetSession = useCallback(() => {
    setTestResult(null);
    try {
      localStorage.removeItem('orixplus_quiz_result');
      localStorage.removeItem('orixplus_payment_state');
    } catch (e) {
      console.error(e);
    }
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'road-signs-section') {
      setIsRoadSignsOpen(true);
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // Single clean global Home navigation handler
  const handleReturnHome = useCallback(() => {
    setIsRoadSignsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleRoadSigns = useCallback((open: boolean) => {
    setIsRoadSignsOpen(open);
    if (open) {
      setTimeout(() => {
        const el = document.getElementById('road-signs-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    }
  }, []);

  // Open policy dialog at specific tab
  const handleOpenPolicy = useCallback((tab: PolicyTab) => {
    setActivePolicyTab(tab);
    setIsLegalModalOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#0492C2] text-white flex flex-col font-sans antialiased selection:bg-slate-900 selection:text-white">
      {/* Header with single, prominent Home button & brand navigation */}
      <Header
        language={language}
        setLanguage={setLanguage}
        testResult={testResult}
        onNavigateToSection={scrollToSection}
        activeSection={activeSection}
        onReturnHome={handleReturnHome}
        onOpenPolicy={handleOpenPolicy}
      />

      {/* Prominent Educational Disclaimer Banner */}
      <DisclaimerBanner language={language} />

      {/* Main Content Area in Cerulean Theme */}
      <main className="flex-1">
        {/* Clean Hero Section */}
        <Hero
          language={language}
          onStartTest={() => scrollToSection('mock-test-section')}
          onViewSigns={() => handleToggleRoadSigns(true)}
        />

        {/* 1. Comprehensive Mock Test Section with Exit / Quit Option */}
        <MockTest
          language={language}
          onTestComplete={handleTestComplete}
          onResetSession={handleResetSession}
          onExitToHome={handleReturnHome}
          onOpenPolicy={handleOpenPolicy}
        />

        {/* 2. DEDICATED BUTTON-TRIGGERED ROAD SIGNS GUIDE (Hidden by default for instant performance, opens on click) */}
        <RoadSignsGuide
          language={language}
          isOpen={isRoadSignsOpen}
          onToggle={handleToggleRoadSigns}
        />

        {/* 3. Key Regulations Summary Cards */}
        <KeyRegulationsSummary language={language} />
      </main>

      {/* Footer with Compliance Policies, Contact info and YouTube Channel */}
      <Footer 
        language={language} 
        onNavigateToSection={scrollToSection}
        onOpenPolicy={handleOpenPolicy}
      />

      {/* Payment Gateway Compliance & Legal Policies Modal */}
      <LegalPoliciesModal
        isOpen={isLegalModalOpen}
        onClose={() => setIsLegalModalOpen(false)}
        initialTab={activePolicyTab}
        language={language}
      />
    </div>
  );
}
