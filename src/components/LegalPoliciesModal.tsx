import React, { useState, useEffect } from 'react';
import { 
  X, 
  ShieldCheck, 
  FileText, 
  RotateCcw, 
  Truck, 
  Mail, 
  AlertCircle, 
  CheckCircle2, 
  ExternalLink,
  Lock,
  Building2,
  Phone,
  Clock
} from 'lucide-react';
import { Language } from '../types';

export type PolicyTab = 'terms' | 'privacy' | 'refund' | 'delivery' | 'contact';

interface LegalPoliciesModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: PolicyTab;
  language: Language;
}

export const LegalPoliciesModal: React.FC<LegalPoliciesModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'terms',
  language,
}) => {
  const [activeTab, setActiveTab] = useState<PolicyTab>(initialTab);

  useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#023345] border-2 border-white/40 text-white rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-6 bg-[#012634] border-b border-cyan-400/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#024e69] via-[#036487] to-[#0492C2] flex items-center justify-center text-white font-black text-base shadow-md border border-white/40">
              O<span className="text-amber-300 text-xs -mt-1 ml-0.5 font-extrabold">+</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-black text-white">
                  Orix Plus Legal &amp; Compliance Center
                </h3>
                <span className="bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-2 py-0.5 rounded-md hidden sm:inline-block">
                  Verified Merchant
                </span>
              </div>
              <p className="text-xs text-cyan-200">
                {language === 'mizo' 
                  ? 'Dan, Privacy leh Refund kalpui dan kimchang' 
                  : 'Official Terms, Privacy, Refund & Compliance Documentation'}
              </p>
            </div>
          </div>

          <button
            id="btn-close-legal-modal"
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-200 hover:text-white transition-colors cursor-pointer border border-cyan-300/30 shrink-0"
            aria-label="Close policies dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#012f40] px-3 sm:px-6 py-2.5 border-b border-cyan-400/20 flex items-center gap-1.5 overflow-x-auto scrollbar-none text-xs sm:text-sm">
          <button
            type="button"
            onClick={() => setActiveTab('terms')}
            className={`px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'terms'
                ? 'bg-white text-[#023345] shadow-md font-black'
                : 'text-cyan-100 hover:text-white hover:bg-[#024e69]'
            }`}
          >
            <FileText className="w-4 h-4 text-amber-400" />
            <span>Terms &amp; Conditions</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            className={`px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'privacy'
                ? 'bg-white text-[#023345] shadow-md font-black'
                : 'text-cyan-100 hover:text-white hover:bg-[#024e69]'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Privacy Policy</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('refund')}
            className={`px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'refund'
                ? 'bg-white text-[#023345] shadow-md font-black'
                : 'text-cyan-100 hover:text-white hover:bg-[#024e69]'
            }`}
          >
            <RotateCcw className="w-4 h-4 text-rose-400" />
            <span>Refund &amp; Cancellation</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('delivery')}
            className={`px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'delivery'
                ? 'bg-white text-[#023345] shadow-md font-black'
                : 'text-cyan-100 hover:text-white hover:bg-[#024e69]'
            }`}
          >
            <Truck className="w-4 h-4 text-cyan-300" />
            <span>Shipping / Delivery</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('contact')}
            className={`px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'contact'
                ? 'bg-white text-[#023345] shadow-md font-black'
                : 'text-cyan-100 hover:text-white hover:bg-[#024e69]'
            }`}
          >
            <Mail className="w-4 h-4 text-amber-300" />
            <span>Contact &amp; Support</span>
          </button>
        </div>

        {/* Modal Body / Policy Content with Smooth Scrolling */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-6 text-cyan-50 text-xs sm:text-sm leading-relaxed max-h-[68vh]">
          
          {/* ========================================================================= */}
          {/* TAB 1: TERMS & CONDITIONS */}
          {/* ========================================================================= */}
          {activeTab === 'terms' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="border-b border-cyan-400/20 pb-4">
                <div className="inline-flex items-center gap-1.5 bg-[#012634] text-amber-300 border border-cyan-300/30 text-[11px] font-bold px-2.5 py-0.5 rounded-md mb-2">
                  <FileText className="w-3.5 h-3.5" />
                  <span>LAST UPDATED: AUGUST 2026</span>
                </div>
                <h4 className="text-xl sm:text-2xl font-black text-white">
                  Terms and Conditions of Service
                </h4>
                <p className="text-xs text-cyan-200 mt-1">
                  Please read these Terms and Conditions carefully before accessing or using the Orix Plus educational website.
                </p>
              </div>

              {/* 1. Government Independence Disclaimer */}
              <div className="bg-[#012634] p-4 sm:p-5 rounded-2xl border-2 border-amber-400/60 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <strong className="text-white text-sm block font-black">
                      1. CRITICAL NOTICE: NON-GOVERNMENT INDEPENDENT EDUCATIONAL PLATFORM
                    </strong>
                    <p className="text-cyan-100 leading-relaxed font-normal">
                      <strong>Orix Plus</strong> (<span className="text-cyan-300">orixplusin@gmail.com</span>) is an independently created educational portal developed exclusively for learning, civic awareness, and self-study preparation. 
                      <strong> Orix Plus is NOT an official government entity, is NOT affiliated with, authorized by, sponsored by, or endorsed by the Ministry of Road Transport and Highways (MoRTH), State Transport Departments, Regional Transport Offices (RTOs), or any government body.</strong>
                    </p>
                    <p className="text-cyan-100 leading-relaxed font-normal pt-1">
                      Our mock tests, guides, and study materials are compiled from publicly statutory acts (such as the <em>Rules of the Road Regulations 1989</em> and the <em>Motor Vehicles Act 1988</em>) solely for educational reference. Passing our practice test does NOT grant an official driving license.
                    </p>
                  </div>
                </div>
              </div>

              {/* 2. Acceptance of Terms */}
              <div className="space-y-2">
                <h5 className="text-base font-bold text-white">2. Acceptance of Agreement</h5>
                <p>
                  By accessing, browsing, taking mock tests, or purchasing the digital study handbook on Orix Plus, you confirm that you are at least 18 years old (or have parental/guardian consent) and agree to be bound by these Terms and Conditions and our Privacy Policy.
                </p>
              </div>

              {/* 3. Description of Digital Service & Pricing */}
              <div className="space-y-2">
                <h5 className="text-base font-bold text-white">3. Services &amp; Digital Study Products</h5>
                <p>
                  Orix Plus provides online interactive driving rule mock tests with immediate visual feedback, bilingual road signs directory, and an optional downloadable digital eBook handbook: <strong>"Rules of the Road Regulations 1989 Official Handbook"</strong>.
                </p>
                <div className="bg-[#012634] p-3.5 rounded-xl border border-cyan-300/30 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">Product: Comprehensive Driving Rules PDF Guide</span>
                    <span className="font-black text-emerald-300 text-sm">₹199.00 (INR)</span>
                  </div>
                  <p className="text-cyan-200">
                    One-time payment. Instant on-screen download. All applicable taxes included.
                  </p>
                </div>
              </div>

              {/* 4. User Conduct & Intellectual Property */}
              <div className="space-y-2">
                <h5 className="text-base font-bold text-white">4. Intellectual Property &amp; Permitted Use</h5>
                <p>
                  All custom user interface designs, logos, software algorithms, graphics, and curated Mizo-English translations created by Orix Plus are protected by applicable intellectual property rights. Users are granted a personal, non-exclusive, non-transferable license to download and read the purchased PDF study handbook for individual educational study only. Resale, unauthorized commercial distribution, or automated scraping is strictly prohibited.
                </p>
              </div>

              {/* 5. Limitation of Liability */}
              <div className="space-y-2">
                <h5 className="text-base font-bold text-white">5. Limitation of Liability &amp; Disclaimer of Warranties</h5>
                <p>
                  While we strive for accuracy based on statutory provisions, all content and mock questions are provided on an "as is" and "as available" basis without warranties of any kind. Orix Plus shall not be held liable for any driving test outcomes, road incidents, penalties, or damages arising from the interpretation or use of the study materials.
                </p>
              </div>

              {/* 6. Governing Law & Jurisdiction */}
              <div className="space-y-2">
                <h5 className="text-base font-bold text-white">6. Governing Law &amp; Jurisdiction</h5>
                <p>
                  These Terms and Conditions shall be governed by and construed in accordance with the laws of the Republic of India. Any disputes arising in connection with these terms shall be subject to the exclusive jurisdiction of the competent courts in Aizawl, Mizoram, India.
                </p>
              </div>

            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 2: PRIVACY POLICY */}
          {/* ========================================================================= */}
          {activeTab === 'privacy' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="border-b border-cyan-400/20 pb-4">
                <div className="inline-flex items-center gap-1.5 bg-[#012634] text-emerald-300 border border-emerald-500/40 text-[11px] font-bold px-2.5 py-0.5 rounded-md mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>PRIVACY COMPLIANT &amp; SECURE</span>
                </div>
                <h4 className="text-xl sm:text-2xl font-black text-white">
                  Privacy Policy &amp; Data Protection
                </h4>
                <p className="text-xs text-cyan-200 mt-1">
                  We value your trust and are committed to safeguarding your personal data in accordance with the Information Technology Act, 2000 and applicable data protection norms.
                </p>
              </div>

              {/* Data We Collect */}
              <div className="space-y-3">
                <h5 className="text-base font-bold text-white">1. Information We Collect</h5>
                <p>
                  Orix Plus collects only minimal, necessary information required to facilitate secure transactions and smooth test-taking experiences:
                </p>
                <ul className="list-disc list-inside space-y-1.5 text-cyan-100 pl-2">
                  <li><strong>Customer Contact Details:</strong> Name, Email address (<span className="text-white font-mono">e.g. for sending receipts or payment confirmation</span>), and phone number (if required by the payment gateway during UPI/Card checkout).</li>
                  <li><strong>Transaction Reference Data:</strong> Payment Order ID, Transaction ID (UTR), Date &amp; Time, and Payment Status (Success/Failure) provided by the payment gateway.</li>
                  <li><strong>Local Browser Session State:</strong> Mock test answers, flagged questions, and active scores stored locally in your browser (<span className="text-cyan-300">localStorage</span>) so you don't lose test progress during active sessions.</li>
                </ul>
              </div>

              {/* No Storing Card / Sensitive Data */}
              <div className="bg-[#012634] p-4 rounded-2xl border border-emerald-400/40 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                  <Lock className="w-4 h-4" />
                  <span>No Financial / Card Data is Ever Stored on Our Servers</span>
                </div>
                <p className="text-xs text-cyan-100 leading-relaxed font-normal">
                  All monetary payments are processed directly through bank-grade, PCI-DSS certified payment gateway infrastructure and official UPI networks. <strong>Orix Plus NEVER collects, views, or stores your credit/debit card numbers, CVVs, bank account passwords, or UPI PINs.</strong>
                </p>
              </div>

              {/* How We Use Data */}
              <div className="space-y-2">
                <h5 className="text-base font-bold text-white">2. How We Use Collected Information</h5>
                <p>We use your information strictly for:</p>
                <ul className="list-disc list-inside space-y-1 text-cyan-100 pl-2">
                  <li>Authenticating one-time digital purchase of the ₹199 study guide.</li>
                  <li>Unlocking and delivering the PDF handbook download immediately.</li>
                  <li>Providing customer support, answering queries, and processing legitimate refund requests.</li>
                  <li>Preventing fraudulent payments and verifying transaction legitimacy.</li>
                </ul>
              </div>

              {/* Data Sharing & No-Sale Pledge */}
              <div className="space-y-2">
                <h5 className="text-base font-bold text-white">3. Zero Data Sharing / No-Sale Guarantee</h5>
                <p>
                  <strong>We do NOT sell, rent, trade, or monetize your personal information to third parties, advertisers, or telemarketers.</strong> Data is shared strictly with authorized payment gateway providers (e.g. UPI/banking partners) solely for transaction clearance.
                </p>
              </div>

              {/* Cookies & Storage */}
              <div className="space-y-2">
                <h5 className="text-base font-bold text-white">4. Cookies and Local Storage</h5>
                <p>
                  Orix Plus uses minimal client-side browser storage strictly for essential user preferences (such as your chosen language: Mizo or English, and your test answer state). We do not use intrusive tracking cookies.
                </p>
              </div>

              {/* Grievance Officer */}
              <div className="space-y-2">
                <h5 className="text-base font-bold text-white">5. Grievance Officer &amp; Inquiries</h5>
                <p>
                  If you have questions regarding your data privacy or wish to request data deletion, please write to our designated grievance contact at:
                </p>
                <div className="bg-[#012634] p-3 rounded-xl border border-cyan-300/30 inline-block text-xs">
                  <span className="block font-bold text-white">Grievance &amp; Privacy Officer: Orix Plus Support</span>
                  <span className="block text-cyan-200">Email: <a href="mailto:orixplusin@gmail.com" className="text-white underline font-bold">orixplusin@gmail.com</a></span>
                  <span className="block text-cyan-200">Response Turnaround: 24 to 48 hours</span>
                </div>
              </div>

            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 3: REFUND & CANCELLATION POLICY */}
          {/* ========================================================================= */}
          {activeTab === 'refund' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="border-b border-cyan-400/20 pb-4">
                <div className="inline-flex items-center gap-1.5 bg-[#012634] text-rose-300 border border-rose-500/40 text-[11px] font-bold px-2.5 py-0.5 rounded-md mb-2">
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>TRANSPARENT REFUND TERMS</span>
                </div>
                <h4 className="text-xl sm:text-2xl font-black text-white">
                  Refund and Cancellation Policy
                </h4>
                <p className="text-xs text-cyan-200 mt-1">
                  Clear, customer-friendly policies regarding our ₹199 educational study guide handbook purchase.
                </p>
              </div>

              {/* Overview */}
              <div className="space-y-2">
                <h5 className="text-base font-bold text-white">1. Nature of the Product (Digital Download)</h5>
                <p>
                  Orix Plus offers a one-time paid digital educational resource: the <strong>"Rules of the Road Regulations 1989 &amp; Motor Vehicles Act Study Handbook"</strong> (PDF format) priced at <strong>₹199 (INR)</strong>. Upon successful payment verification, the download is made available on-screen immediately.
                </p>
              </div>

              {/* Cancellation Policy */}
              <div className="space-y-2">
                <h5 className="text-base font-bold text-white">2. Cancellation Policy</h5>
                <p>
                  Because this is an instantly accessible digital download, conventional order cancellations prior to delivery do not apply once the file is unlocked and downloaded. However, if you initiated a payment mistakenly or experienced a system interruption, please contact our support team immediately.
                </p>
              </div>

              {/* Refund Eligibility */}
              <div className="space-y-3">
                <h5 className="text-base font-bold text-white">3. Refund Eligibility Criteria</h5>
                <p>A full 100% refund of ₹199 will be approved in the following cases:</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="bg-[#012634] p-3.5 rounded-xl border border-rose-400/30">
                    <strong className="text-rose-200 block text-xs font-bold mb-1">A. Duplicate / Multiple Debits</strong>
                    <p className="text-xs text-cyan-100">
                      If your bank account or UPI was charged multiple times for a single purchase due to a network glitch.
                    </p>
                  </div>
                  <div className="bg-[#012634] p-3.5 rounded-xl border border-rose-400/30">
                    <strong className="text-rose-200 block text-xs font-bold mb-1">B. Technical Delivery Failure</strong>
                    <p className="text-xs text-cyan-100">
                      If payment was deducted successfully from your account, but the PDF download failed to unlock and our support team could not provide you the file within 24 hours of notification.
                    </p>
                  </div>
                </div>
              </div>

              {/* Refund Processing Timeline */}
              <div className="space-y-2 bg-[#012634] p-4 sm:p-5 rounded-2xl border border-cyan-300/30">
                <h5 className="text-base font-bold text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-300" />
                  <span>4. Refund Processing Timeline &amp; Method</span>
                </h5>
                <p className="text-xs sm:text-sm text-cyan-100">
                  Once your refund request is verified and approved:
                </p>
                <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-cyan-100 pl-2">
                  <li>Refunds are processed within <strong>5 to 7 business days</strong>.</li>
                  <li>The amount will be credited back automatically to your <strong>original source of payment</strong> (e.g. original UPI ID, debit card, or bank account).</li>
                </ul>
              </div>

              {/* How to request a refund */}
              <div className="space-y-2">
                <h5 className="text-base font-bold text-white">5. How to Initiate a Refund Request</h5>
                <p>
                  To request a refund, please send an email to <a href="mailto:orixplusin@gmail.com" className="text-cyan-300 font-bold underline">orixplusin@gmail.com</a> with the subject line <em>"Refund Request - [Your Name / Order ID]"</em> and include:
                </p>
                <ol className="list-decimal list-inside space-y-1 text-xs text-cyan-100 pl-2">
                  <li>Your Transaction UTR / Bank Reference Number.</li>
                  <li>Date and Approximate Time of Payment.</li>
                  <li>Screenshot of the payment debit confirmation.</li>
                  <li>Reason for the refund request.</li>
                </ol>
                <p className="text-xs text-cyan-200 pt-1">
                  Our support team reviews and responds to all refund inquiries within 24 hours.
                </p>
              </div>

            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 4: SHIPPING & DELIVERY POLICY */}
          {/* ========================================================================= */}
          {activeTab === 'delivery' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="border-b border-cyan-400/20 pb-4">
                <div className="inline-flex items-center gap-1.5 bg-[#012634] text-cyan-300 border border-cyan-300/40 text-[11px] font-bold px-2.5 py-0.5 rounded-md mb-2">
                  <Truck className="w-3.5 h-3.5" />
                  <span>DIGITAL DELIVERY POLICY</span>
                </div>
                <h4 className="text-xl sm:text-2xl font-black text-white">
                  Shipping and Digital Delivery Policy
                </h4>
                <p className="text-xs text-cyan-200 mt-1">
                  Details regarding how your purchased study guide handbook is delivered.
                </p>
              </div>

              {/* Delivery Details */}
              <div className="space-y-3">
                <h5 className="text-base font-bold text-white">1. Nature of Delivery: 100% Digital Download</h5>
                <p>
                  Orix Plus specializes in educational digital content. We do <strong>NOT</strong> sell, ship, or deliver physical hardcopy books, parcels, or merchandise to postal addresses.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-[#012634] p-4 rounded-xl border border-cyan-300/30">
                  <span className="text-[10px] font-bold uppercase text-cyan-300 block mb-1">Delivery Timeframe</span>
                  <strong className="text-sm font-bold text-white block">Instant (Within 10 Seconds)</strong>
                  <p className="text-cyan-100 mt-1">
                    Immediately upon successful completion and verification of the ₹199 fee, the PDF handbook download button is unlocked on your screen.
                  </p>
                </div>

                <div className="bg-[#012634] p-4 rounded-xl border border-cyan-300/30">
                  <span className="text-[10px] font-bold uppercase text-emerald-300 block mb-1">Shipping &amp; Handling Fees</span>
                  <strong className="text-sm font-bold text-emerald-300 block">₹0.00 (Zero Delivery Charges)</strong>
                  <p className="text-cyan-100 mt-1">
                    No hidden packaging, postal, or courier fees apply. The displayed price of ₹199 is the all-inclusive total price.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h5 className="text-base font-bold text-white">2. Accessing Your Purchased File</h5>
                <p>
                  Upon payment confirmation:
                </p>
                <ol className="list-decimal list-inside space-y-1 text-xs text-cyan-100 pl-2">
                  <li>The in-panel mock test results screen displays the green <em>"Download PDF Guide"</em> button.</li>
                  <li>Clicking this button saves the standard high-resolution PDF document directly to your mobile phone or computer's downloads folder.</li>
                  <li>If you encounter browser download blockages (e.g. pop-up blockers), contact us at <a href="mailto:orixplusin@gmail.com" className="text-cyan-300 underline font-bold">orixplusin@gmail.com</a> and we will dispatch a direct copy to your email address within 2 hours.</li>
                </ol>
              </div>

            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 5: CONTACT & OPERATIONAL DETAILS */}
          {/* ========================================================================= */}
          {activeTab === 'contact' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="border-b border-cyan-400/20 pb-4">
                <div className="inline-flex items-center gap-1.5 bg-[#012634] text-amber-300 border border-cyan-300/30 text-[11px] font-bold px-2.5 py-0.5 rounded-md mb-2">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>OFFICIAL MERCHANT INFORMATION</span>
                </div>
                <h4 className="text-xl sm:text-2xl font-black text-white">
                  Contact Us &amp; Merchant Details
                </h4>
                <p className="text-xs text-cyan-200 mt-1">
                  Official operating address and support channels for customer inquiries, payment assistance, and compliance audits.
                </p>
              </div>

              {/* Merchant Details Card */}
              <div className="bg-[#012634] p-5 sm:p-6 rounded-2xl border-2 border-cyan-300/40 space-y-4">
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-cyan-300 block">Brand / Business Name</span>
                    <strong className="text-base text-white block mt-0.5">Orix Plus</strong>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-cyan-300 block">Nature of Business</span>
                    <strong className="text-sm text-cyan-100 block mt-0.5">Online Educational &amp; Driving Study Portal</strong>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-cyan-400/20">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-cyan-300 block">Official Support Email</span>
                    <a href="mailto:orixplusin@gmail.com" className="text-sm text-white font-bold hover:underline block mt-0.5">
                      orixplusin@gmail.com
                    </a>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-cyan-300 block">Official YouTube Channel</span>
                    <a 
                      href="https://youtube.com/@orixplus-mizo?si=1-sbRW139sPhN3JF" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-sm text-rose-300 font-bold hover:underline inline-flex items-center gap-1 mt-0.5"
                    >
                      <span>@orixplus-mizo</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="pt-2 border-t border-cyan-400/20">
                  <span className="text-[10px] uppercase font-bold text-cyan-300 block">Operating Location / Registered Area</span>
                  <p className="text-xs sm:text-sm text-white font-medium mt-0.5">
                    Aizawl, Mizoram, PIN: 796001, Republic of India
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-cyan-400/20 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-cyan-300 block">Customer Support Hours</span>
                    <span className="text-cyan-100 block mt-0.5">Monday to Saturday: 9:00 AM – 6:00 PM (IST)</span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-cyan-300 block">Query Response Time</span>
                    <span className="text-cyan-100 block mt-0.5">Within 24 to 48 business hours</span>
                  </div>
                </div>

              </div>

              {/* Inquiry Note */}
              <div className="bg-[#012f40] p-4 rounded-xl border border-cyan-300/30 text-xs text-cyan-100">
                <p>
                  For any billing questions, technical assistance, or verification of transaction status, please email us directly with your payment screenshot or UPI reference ID.
                </p>
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer with Quick Links and Close Button */}
        <div className="p-4 bg-[#012634] border-t border-cyan-400/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-cyan-200">
            <button 
              type="button" 
              onClick={() => setActiveTab('terms')}
              className={`hover:underline cursor-pointer ${activeTab === 'terms' ? 'text-amber-300 font-bold' : ''}`}
            >
              Terms
            </button>
            <span>•</span>
            <button 
              type="button" 
              onClick={() => setActiveTab('privacy')}
              className={`hover:underline cursor-pointer ${activeTab === 'privacy' ? 'text-emerald-300 font-bold' : ''}`}
            >
              Privacy
            </button>
            <span>•</span>
            <button 
              type="button" 
              onClick={() => setActiveTab('refund')}
              className={`hover:underline cursor-pointer ${activeTab === 'refund' ? 'text-rose-300 font-bold' : ''}`}
            >
              Refund Policy
            </button>
            <span>•</span>
            <button 
              type="button" 
              onClick={() => setActiveTab('delivery')}
              className={`hover:underline cursor-pointer ${activeTab === 'delivery' ? 'text-cyan-300 font-bold' : ''}`}
            >
              Delivery
            </button>
            <span>•</span>
            <button 
              type="button" 
              onClick={() => setActiveTab('contact')}
              className={`hover:underline cursor-pointer ${activeTab === 'contact' ? 'text-white font-bold' : ''}`}
            >
              Contact
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl border border-white/30 transition-colors cursor-pointer"
          >
            {language === 'mizo' ? 'Khar Rawh (Close)' : 'Close'}
          </button>
        </div>

      </div>
    </div>
  );
};
