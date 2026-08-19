import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { Language } from '../types';

interface DisclaimerBannerProps {
  language: Language;
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({ language }) => {
  return (
    <div id="disclaimer-banner" className="bg-[#02435b] border-y border-cyan-300/30 text-cyan-100 px-4 py-2.5 sm:px-6">
      <div className="max-w-6xl mx-auto flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-300 mt-0.5 shrink-0" />
        <div className="text-xs sm:text-sm leading-relaxed">
          <span className="font-bold text-amber-300">
            {language === 'mizo' ? 'HRIATTIRNA PAWIMAWH (DISCLAIMER): ' : 'IMPORTANT DISCLAIMER: '}
          </span>
          {language === 'mizo' ? (
            <span>
              He website hi sorkar department emaw thuneitu engmah nena inzawmna nei lova, <strong className="text-white font-semibold">educational purposes</strong> (zirtirna leh inbuatsaihna) tana mimal siam a ni. Mizo mipuite leh driving license dil duhte tana driving rules & regulations awlsam zawka zir theih nana buatsaih a ni.
            </span>
          ) : (
            <span>
              This website is created independently for <strong className="text-white font-semibold">educational purposes</strong> to help the public learn driving rules and prepare for license tests. It is <strong className="text-white font-semibold">NOT affiliated</strong> with, endorsed by, or connected to any government department, agency, or official authority.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
