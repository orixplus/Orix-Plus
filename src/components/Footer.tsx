import React from 'react';
import { 
  Mail, 
  Youtube, 
  ExternalLink, 
  AlertCircle, 
  ShieldCheck, 
  FileText, 
  RotateCcw, 
  Truck, 
  Lock,
  Building2
} from 'lucide-react';
import { Language } from '../types';
import { PolicyTab } from './LegalPoliciesModal';

interface FooterProps {
  language: Language;
  onNavigateToSection: (sectionId: string) => void;
  onOpenPolicy?: (tab: PolicyTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  language, 
  onNavigateToSection,
  onOpenPolicy 
}) => {
  return (
    <footer id="contact-section" className="bg-[#023345] text-cyan-100 border-t border-cyan-400/30">
      
      {/* Upper Footer: Contact, Socials, Navigation & Legal Links */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand & Identity */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#024e69] via-[#036487] to-[#0492C2] flex items-center justify-center text-white font-black text-lg shadow-md border border-white/40">
                O<span className="text-amber-300 text-xs -mt-1 ml-0.5 font-extrabold">+</span>
              </div>
              <span className="text-2xl font-black text-white tracking-tight">Orix Plus</span>
            </div>

            <p className="text-xs sm:text-sm text-cyan-100 leading-relaxed">
              {language === 'mizo'
                ? 'Mizo mipuite leh driving license diltute tana Rules of the Road Regulations 1989 leh Motor Vehicles Act dante awlsam taka zir theih nana buatsaih educational portal a ni.'
                : 'Independent educational portal dedicated to helping driver license applicants master statutory traffic regulations through practice tests, road signs guides, and study materials.'}
            </p>

            {/* Official Contacts */}
            <div className="pt-1 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-cyan-100">
                <Mail className="w-4 h-4 text-cyan-300 shrink-0" />
                <span className="text-cyan-200">Email:</span>
                <a 
                  href="mailto:orixplusin@gmail.com" 
                  className="text-white font-bold hover:underline"
                >
                  orixplusin@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-2 text-cyan-100">
                <Building2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="text-cyan-200">Location:</span>
                <span className="text-white font-medium">Aizawl, Mizoram, India</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {language === 'mizo' ? 'KAIKHAWMNA' : 'QUICK NAVIGATION'}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-cyan-100">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateToSection('mock-test-section')}
                  className="hover:text-white transition-colors cursor-pointer text-left font-medium"
                >
                  {language === 'mizo' ? 'Mock Test (35 Zawhna)' : 'Comprehensive Mock Test'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateToSection('road-signs-section')}
                  className="hover:text-white transition-colors cursor-pointer text-left text-amber-300 font-semibold"
                >
                  {language === 'mizo' ? 'Road Signs Guide' : 'Road Signs Guide'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateToSection('key-rules-section')}
                  className="hover:text-white transition-colors cursor-pointer text-left font-medium"
                >
                  {language === 'mizo' ? 'Park Lohna Hmun 11 Te' : '11 No Parking Spots'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateToSection('key-rules-section')}
                  className="hover:text-white transition-colors cursor-pointer text-left font-medium"
                >
                  {language === 'mizo' ? 'Fines & Penalties (Sec 185)' : 'Section 185 Penalties'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Payment Gateway Compliance & Legal Policies */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{language === 'mizo' ? 'DAN LEH POLICIES' : 'LEGAL & POLICIES'}</span>
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  id="footer-link-terms"
                  type="button"
                  onClick={() => onOpenPolicy?.('terms')}
                  className="text-cyan-100 hover:text-white hover:underline transition-colors cursor-pointer text-left flex items-center gap-2 font-medium"
                >
                  <FileText className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Terms &amp; Conditions</span>
                </button>
              </li>
              <li>
                <button
                  id="footer-link-privacy"
                  type="button"
                  onClick={() => onOpenPolicy?.('privacy')}
                  className="text-cyan-100 hover:text-white hover:underline transition-colors cursor-pointer text-left flex items-center gap-2 font-medium"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Privacy Policy</span>
                </button>
              </li>
              <li>
                <button
                  id="footer-link-refund"
                  type="button"
                  onClick={() => onOpenPolicy?.('refund')}
                  className="text-cyan-100 hover:text-white hover:underline transition-colors cursor-pointer text-left flex items-center gap-2 font-medium"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>Refund &amp; Cancellation Policy</span>
                </button>
              </li>
              <li>
                <button
                  id="footer-link-delivery"
                  type="button"
                  onClick={() => onOpenPolicy?.('delivery')}
                  className="text-cyan-100 hover:text-white hover:underline transition-colors cursor-pointer text-left flex items-center gap-2 font-medium"
                >
                  <Truck className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                  <span>Shipping &amp; Delivery Policy</span>
                </button>
              </li>
              <li>
                <button
                  id="footer-link-contact"
                  type="button"
                  onClick={() => onOpenPolicy?.('contact')}
                  className="text-cyan-100 hover:text-white hover:underline transition-colors cursor-pointer text-left flex items-center gap-2 font-medium"
                >
                  <Mail className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>Contact &amp; Grievance Redressal</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Official YouTube & Trust Badge */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {language === 'mizo' ? 'YOUTUBE CHANNEL' : 'OFFICIAL CHANNEL'}
            </h4>
            <div className="bg-[#012634] border border-cyan-400/30 p-4 rounded-2xl shadow-md space-y-3">
              <div className="flex items-center gap-2">
                <Youtube className="w-5 h-5 text-rose-400 shrink-0" />
                <span className="text-xs font-bold text-white">Orix Plus Mizo</span>
              </div>
              <p className="text-[11px] text-cyan-100 leading-relaxed">
                {language === 'mizo' 
                  ? 'Driving tips, traffic rules leh hrilhfiahna video te kan YouTube channel-ah en thin rawh.' 
                  : 'Watch video tutorials, road signs guides, and driving lessons on our official channel.'}
              </p>
              <a
                id="footer-yt-subscribe-btn"
                href="https://youtube.com/@orixplus-mizo?si=1-sbRW139sPhN3JF"
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full py-2 px-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-colors"
              >
                <span>{language === 'mizo' ? 'Channel En Rawh' : 'Visit YouTube Channel'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="mt-3 flex items-center gap-2 text-[11px] text-emerald-300 bg-emerald-950/60 p-2.5 rounded-xl border border-emerald-500/30">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>100% Secure 256-Bit SSL Encrypted Checkout</span>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer Box in Footer */}
        <div className="mt-10 pt-6 border-t border-cyan-400/20 text-[11px] text-cyan-100 leading-relaxed">
          <div className="flex items-start gap-2.5 bg-[#012634]/90 p-4 rounded-2xl border border-cyan-400/30">
            <AlertCircle className="w-4 h-4 text-amber-300 mt-0.5 shrink-0" />
            <div className="space-y-1">
              <strong className="text-white text-xs block">
                COMPLIANCE &amp; NON-GOVERNMENT INDEPENDENT DISCLAIMER:
              </strong>
              <p>
                {language === 'mizo'
                  ? 'He website hi educational purpose (inzirtirna leh inbuatsaihna) tana mimal siam a ni a, sawrkar department (MoRTH, State Transport/RTO) emaw thuneitu engmah nena inzawmna a nei lo. Sorkar hming official engmah hman a ni lo.'
                  : 'Orix Plus is an independent educational training portal created strictly for test preparation and public road safety learning. It is NOT affiliated with, sponsored by, or officially endorsed by the Ministry of Road Transport and Highways (MoRTH), State Transport Departments, Regional Transport Offices (RTOs), or any government body.'}
              </p>
            </div>
          </div>
        </div>

        {/* Policy Badges & Copyright */}
        <div className="mt-6 pt-4 border-t border-cyan-400/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cyan-200">
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px]">
            <button 
              type="button" 
              onClick={() => onOpenPolicy?.('terms')} 
              className="hover:text-white hover:underline cursor-pointer"
            >
              Terms of Service
            </button>
            <span>•</span>
            <button 
              type="button" 
              onClick={() => onOpenPolicy?.('privacy')} 
              className="hover:text-white hover:underline cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button 
              type="button" 
              onClick={() => onOpenPolicy?.('refund')} 
              className="hover:text-white hover:underline cursor-pointer"
            >
              Refund Policy
            </button>
            <span>•</span>
            <button 
              type="button" 
              onClick={() => onOpenPolicy?.('delivery')} 
              className="hover:text-white hover:underline cursor-pointer"
            >
              Shipping Policy
            </button>
            <span>•</span>
            <button 
              type="button" 
              onClick={() => onOpenPolicy?.('contact')} 
              className="hover:text-white hover:underline cursor-pointer"
            >
              Contact Us
            </button>
          </div>

          <div className="text-[11px] text-center sm:text-right">
            <span>© {new Date().getFullYear()} Orix Plus. All rights reserved.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
