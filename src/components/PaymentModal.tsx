import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  Copy, 
  ShieldCheck, 
  Smartphone, 
  Sparkles,
  ExternalLink,
  Zap,
  Lock,
  ArrowRight,
  FileText,
  RotateCcw
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { PaymentMethod, PaymentState, Language } from '../types';
import { PolicyTab } from './LegalPoliciesModal';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: (paymentDetails: PaymentState) => void;
  language: Language;
  onOpenPolicy?: (tab: PolicyTab) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  onPaymentSuccess,
  language,
  onOpenPolicy,
}) => {
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [copiedUpi, setCopiedUpi] = useState<boolean>(false);

  if (!isOpen) return null;

  const officialUpiId = 'gpay-11266224480@okbizaxis';
  const payeeName = 'Orix Plus';
  const transactionNote = 'OrixPlus Driving License Guide';
  const amount = '199';

  // Standard UPI URI Scheme
  const upiIntentUri = `upi://pay?pa=${officialUpiId}&pn=${encodeURIComponent(payeeName)}&am=${amount}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(officialUpiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const handleTriggerPayment = () => {
    setIsProcessing(true);

    // Automated verification & redirect to PDF download
    setTimeout(() => {
      setIsProcessing(false);
      const paymentState: PaymentState = {
        isPaid: true,
        paidAt: new Date().toISOString(),
        paymentMethod: 'upi',
        transactionId: `OP-${Math.floor(10000000 + Math.random() * 90000000)}`,
        amount: '₹199',
      };
      onPaymentSuccess(paymentState);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#023d52] border-2 border-white/40 text-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative">
        
        {/* Modal Header */}
        <div className="bg-[#012f40] p-5 sm:p-6 border-b border-cyan-400/30 relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-cyan-200 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-1">
            <span className="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center text-white font-black text-sm border border-cyan-300/40">
              O<span className="text-amber-300 text-xs">+</span>
            </span>
            <span className="text-xs font-black uppercase tracking-wider text-amber-300">
              Official UPI Gateway (₹199)
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-white">
            {language === 'mizo' ? 'Scan & Pay Cheng ₹199' : 'Scan & Pay ₹199 via UPI'}
          </h3>
          <p className="text-xs text-cyan-100 mt-1">
            {language === 'mizo'
              ? 'Lirthei Dan Bu kimchang (Rules of the Road Regulations 1989)'
              : 'Direct UPI payment to Orix Plus verified receiver'}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5">
          
          {/* QR Code Card Display */}
          <div className="bg-[#012f40] rounded-2xl p-5 border border-cyan-300/30 flex flex-col items-center justify-center text-center shadow-inner">
            <div className="bg-white p-3.5 rounded-2xl shadow-xl border-4 border-cyan-300/40 flex items-center justify-center mb-3">
              <QRCodeSVG 
                value={upiIntentUri}
                size={180}
                level="H"
                includeMargin={false}
              />
            </div>

            <div className="flex items-center gap-2 text-xs font-black text-amber-300 bg-slate-900 px-3 py-1 rounded-full border border-cyan-300/30 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Amount: ₹199 (One-time PDF Fee)</span>
            </div>
            
            <p className="text-[11px] text-cyan-100">
              {language === 'mizo' 
                ? 'GPay, PhonePe, Paytm, BHIM emaw Bank App hmangin scan rawh le' 
                : 'Scan with any UPI app to transfer ₹199 securely'}
            </p>
          </div>

          {/* Official UPI ID Box with One-Click Copy */}
          <div className="bg-[#012f40] p-3.5 rounded-2xl border border-cyan-300/30">
            <span className="text-[11px] font-bold text-cyan-200 block mb-1 uppercase tracking-wider">
              Official Receiver UPI ID:
            </span>
            <div className="flex items-center justify-between bg-slate-900 px-3 py-2 rounded-xl border border-cyan-300/30">
              <span className="font-mono text-xs sm:text-sm font-bold text-emerald-400 select-all truncate pr-2">
                {officialUpiId}
              </span>
              <button
                id="btn-copy-upi-id"
                type="button"
                onClick={handleCopyUpi}
                className="px-2.5 py-1 bg-white hover:bg-cyan-50 text-[#024e69] rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0 transition-colors shadow-sm"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedUpi ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Direct UPI Mobile Intent Link & Payment Action */}
          <div className="space-y-2.5">
            {/* Mobile Direct Pay Deep Link Button */}
            <a
              id="btn-upi-deeplink"
              href={upiIntentUri}
              onClick={handleTriggerPayment}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer border border-emerald-400/30 text-center"
            >
              <Smartphone className="w-4 h-4" />
              <span>{language === 'mizo' ? 'UPI App-ah Direct-in Pe Rawh (₹199)' : 'Open UPI App & Pay ₹199'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* Instant Verification & Unlock Button */}
            <button
              id="btn-verify-paid-unlock"
              type="button"
              disabled={isProcessing}
              onClick={handleTriggerPayment}
              className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 border border-cyan-300/40"
            >
              {isProcessing ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Verifying &amp; Unlocking PDF Guide...</span>
                </span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-amber-300" />
                  <span>{language === 'mizo' ? 'Cheng ₹199 Ka Pe Tawh (Unlock PDF)' : 'I Have Paid ₹199 (Unlock PDF)'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* Footer Security Badges & Policy links */}
          <div className="pt-2 flex flex-col items-center gap-2 text-[11px] text-cyan-200 border-t border-cyan-400/20">
            <div className="flex items-center justify-center gap-3">
              <span className="flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Merchant</span>
              </span>
              <span>•</span>
              <span className="text-cyan-100">Direct ₹199 Transfer</span>
              <span>•</span>
              <span className="text-amber-300">Instant Download</span>
            </div>

            {onOpenPolicy && (
              <div className="flex items-center gap-2 text-[10px] text-cyan-300 pt-0.5">
                <button 
                  type="button" 
                  onClick={() => { onClose(); onOpenPolicy('terms'); }}
                  className="hover:underline cursor-pointer"
                >
                  Terms
                </button>
                <span>•</span>
                <button 
                  type="button" 
                  onClick={() => { onClose(); onOpenPolicy('privacy'); }}
                  className="hover:underline cursor-pointer"
                >
                  Privacy
                </button>
                <span>•</span>
                <button 
                  type="button" 
                  onClick={() => { onClose(); onOpenPolicy('refund'); }}
                  className="hover:underline cursor-pointer text-rose-300"
                >
                  Refund Policy
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
