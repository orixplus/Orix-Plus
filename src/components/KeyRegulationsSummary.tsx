import React, { useState } from 'react';
import { 
  ShieldAlert, 
  ParkingSquare, 
  Ban, 
  Truck, 
  FileWarning, 
  HeartHandshake, 
  Sparkles,
  AlertTriangle
} from 'lucide-react';
import { Language } from '../types';

interface KeyRegulationsSummaryProps {
  language: Language;
}

export const KeyRegulationsSummary: React.FC<KeyRegulationsSummaryProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState<'parking' | 'penalties' | 'towing' | 'safety'>('parking');

  return (
    <section id="key-rules-section" className="py-12 sm:py-16 bg-[#0492C2] text-white border-b border-cyan-400/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 bg-[#024e69] text-cyan-100 border border-white/30 text-xs font-bold px-3.5 py-1.5 rounded-full mb-2 shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{language === 'mizo' ? 'DAN PAWIMAWH ZUAL TE' : 'KEY REGULATIONS REFERENCE'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {language === 'mizo' ? 'Lirthei Dan & Fines Enkawltu Quick Guide' : 'Statutory Road Rules & Penalties Breakdown'}
          </h2>
          <p className="text-cyan-50 text-xs sm:text-sm mt-1.5 font-medium">
            {language === 'mizo' 
              ? 'Motor Vehicles Act leh Rules of the Road Regulations 1989-a point pawimawh zual te.' 
              : 'Essential road regulations, mandatory fines, towing guidelines, and driver safety duties.'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 text-xs sm:text-sm font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('parking')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'parking'
                ? 'bg-slate-900 text-white shadow-lg border border-cyan-300/40'
                : 'bg-[#023d52] text-cyan-100 hover:text-white border border-cyan-300/30'
            }`}
          >
            <ParkingSquare className="w-4 h-4 text-amber-300" />
            <span>{language === 'mizo' ? 'Park Lohna Hmun 11' : '11 No-Parking Spots'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('penalties')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'penalties'
                ? 'bg-slate-900 text-white shadow-lg border border-cyan-300/40'
                : 'bg-[#023d52] text-cyan-100 hover:text-white border border-cyan-300/30'
            }`}
          >
            <FileWarning className="w-4 h-4 text-amber-300" />
            <span>{language === 'mizo' ? 'Fines & Hremna (Sec 185-207)' : 'Fines & Sections'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('towing')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'towing'
                ? 'bg-slate-900 text-white shadow-lg border border-cyan-300/40'
                : 'bg-[#023d52] text-cyan-100 hover:text-white border border-cyan-300/30'
            }`}
          >
            <Truck className="w-4 h-4 text-amber-300" />
            <span>{language === 'mizo' ? 'Inhnuh (Towing) Dan' : 'Towing Standards'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('safety')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'safety'
                ? 'bg-slate-900 text-white shadow-lg border border-cyan-300/40'
                : 'bg-[#023d52] text-cyan-100 hover:text-white border border-cyan-300/30'
            }`}
          >
            <HeartHandshake className="w-4 h-4 text-amber-300" />
            <span>{language === 'mizo' ? 'Safety Rules 10 Te' : '10 Safety Rules'}</span>
          </button>
        </div>

        {/* Tab 1: 11 Prohibited Parking Spots */}
        {activeTab === 'parking' && (
          <div className="bg-[#023d52] rounded-3xl border-2 border-white/40 p-6 sm:p-8 shadow-2xl">
            <h3 className="text-base sm:text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Ban className="w-5 h-5 text-rose-300" />
              <span>{language === 'mizo' ? 'Regulation 15: Lirthei Park Lohna Tur Hmun 11 Te' : 'Regulation 15: 11 Strictly Prohibited Parking Places'}</span>
            </h3>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs sm:text-sm">
              {[
                { no: 1, textMizo: "Kawng pengthuam, kawngkawi emaw kawngpawng bulah", textEn: "Near a road junction, bend or crest of a hill" },
                { no: 2, textMizo: "Kea kalte tana siam kawngah (Foot-path)", textEn: "On pedestrian footpaths" },
                { no: 3, textMizo: "Traffic light/signal hliahin emaw Zebra crossing dalin", textEn: "Obscuring traffic signs/signals or blocking pedestrian crossing" },
                { no: 4, textMizo: "Kawngpuiah emaw lirthei chak tak taka an tlanna hmunah", textEn: "On main carriageways or fast moving traffic lanes" },
                { no: 5, textMizo: "Kawng lehlamah lirthei park tawh sa awmin harsatna siam zawngin", textEn: "Opposite another parked vehicle causing narrowing of road" },
                { no: 6, textMizo: "Lirthei lo in-park tawh sa thlawp/thuah zawngin (Double parking)", textEn: "Double parking alongside another parked vehicle" },
                { no: 7, textMizo: "Kawngah line vara chhinchhiahna rin bulah", textEn: "Against or alongside continuous white road lines" },
                { no: 8, textMizo: "Bus stand, School, Hospital, Fire Hydrant, Compound gate luhna dalin", textEn: "Near bus stops, school/hospital gates, fire hydrants, or private driveways" },
                { no: 9, textMizo: "Mahni side lo lamah (Ding lam / Right side hawiin)", textEn: "Facing the wrong side / right side of the road" },
                { no: 10, textMizo: "Park phal lohna (No Parking) hmunah", textEn: "In areas marked with 'No Parking' signs" },
                { no: 11, textMizo: "Footpath hnaih lutuka park loh tur", textEn: "Unreasonably close to pedestrian pavements" },
              ].map((item) => (
                <div key={item.no} className="bg-[#012f40] p-3.5 rounded-2xl border border-cyan-300/30 flex items-start gap-2.5 shadow-md">
                  <span className="w-5 h-5 rounded-full bg-rose-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {item.no}
                  </span>
                  <span className="text-cyan-50 leading-snug">
                    {language === 'mizo' ? item.textMizo : item.textEn}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Fines and Legal Penalties */}
        {activeTab === 'penalties' && (
          <div className="bg-[#023d52] rounded-3xl border-2 border-white/40 p-6 sm:p-8 shadow-2xl">
            <h3 className="text-base sm:text-lg font-bold text-white mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-300" />
              <span>{language === 'mizo' ? 'Section 33: Motor Vehicles Act Sections & Hremna Dan' : 'Motor Vehicles Act Statutory Penalties'}</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm bg-[#012f40] rounded-2xl overflow-hidden border border-cyan-300/30">
                <thead className="bg-[#024e69] text-white font-bold text-xs uppercase">
                  <tr>
                    <th className="p-3.5">Section</th>
                    <th className="p-3.5">Offense / Dan Bawhchhiatna</th>
                    <th className="p-3.5">Penalties / Hremna Bituk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cyan-400/20 text-cyan-50">
                  <tr>
                    <td className="p-3.5 font-bold text-amber-300 whitespace-nowrap">Section 185</td>
                    <td className="p-3.5 font-semibold text-white">Zu emaw Drugs rui chunga khalh (Drunk Driving)</td>
                    <td className="p-3.5 text-cyan-100">
                      <strong className="text-amber-300">1st Offense:</strong> ₹2,000 fine &amp; up to 6 months jail<br />
                      <strong className="text-amber-300">2nd Offense (within 3 yrs):</strong> ₹3,000 fine &amp; up to 2 yrs jail
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-amber-300 whitespace-nowrap">Section 186</td>
                    <td className="p-3.5 font-semibold text-white">Taksa / Thluak lam harsatna nei chunga khalh</td>
                    <td className="p-3.5 text-cyan-100">₹200 to ₹500 fine</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-amber-300 whitespace-nowrap">Section 194</td>
                    <td className="p-3.5 font-semibold text-white">Phurh phal aia rit phurh (Overloading)</td>
                    <td className="p-3.5 text-cyan-100">
                      ₹2,000 + ₹1,000 per excess tonne + offloading cost.<br />
                      Refusing weighbridge: up to ₹3,000 fine.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-amber-300 whitespace-nowrap">Section 132</td>
                    <td className="p-3.5 font-semibold text-white">Police Sub-Inspector dintir thuneihna</td>
                    <td className="p-3.5 text-cyan-100">Can detain vehicle up to 24 hours for safety/accidents</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-amber-300 whitespace-nowrap">Section 134</td>
                    <td className="p-3.5 font-semibold text-white">Accident tawh huna driver mawhphurhna</td>
                    <td className="p-3.5 text-cyan-100">Medical aid to injured, report to police within 24 hours, notify insurer</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-amber-300 whitespace-nowrap">Section 207</td>
                    <td className="p-3.5 font-semibold text-white">Permit / RC fel lo hren theihna</td>
                    <td className="p-3.5 text-cyan-100">Vehicle seizure &amp; impoundment by authorized officers</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Towing Standards */}
        {activeTab === 'towing' && (
          <div className="bg-[#023d52] rounded-3xl border-2 border-white/40 p-6 sm:p-8 shadow-2xl">
            <h3 className="text-base sm:text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Truck className="w-5 h-5 text-amber-300" />
              <span>{language === 'mizo' ? 'Regulation 20: Lirthei Inhnuh (Towing) Dan 4 Te' : 'Regulation 20: 4 Key Towing Standards'}</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="bg-[#012f40] p-4 rounded-2xl border border-cyan-300/30">
                <strong className="text-amber-300 block mb-1 text-sm">1. Lirthei Chhia Chauh Hnuh Thiang</strong>
                <p className="text-cyan-50 leading-relaxed font-normal">
                  Lirthei tha pangngai hnuh phal a ni lo. DL nei ngei a thu tur a ni (recovery crane-in ke hmalam a khai kang a nih loh chuan).
                </p>
              </div>

              <div className="bg-[#012f40] p-4 rounded-2xl border border-cyan-300/30">
                <strong className="text-amber-300 block mb-1 text-sm">2. Tow Rope Hlat Zawng (Max 5m)</strong>
                <p className="text-cyan-50 leading-relaxed font-normal">
                  Inhnuh nana hman hrui chu hmuh awlsam tak a ni tur a ni a, a sei zawng meter 5 aiin a tam tur a ni lo.
                </p>
              </div>

              <div className="bg-[#012f40] p-4 rounded-2xl border border-cyan-300/30">
                <strong className="text-amber-300 block mb-1 text-sm">3. 'ON TOW' Plate (Min 75mm)</strong>
                <p className="text-cyan-50 leading-relaxed font-normal">
                  Plate varah dumin 'ON TOW' tih langsar tak motor hnungah tar tur a ni a, 75 mm aia hniam loah tar tur a ni.
                </p>
              </div>

              <div className="bg-[#012f40] p-4 rounded-2xl border border-cyan-300/30">
                <strong className="text-amber-300 block mb-1 text-sm">4. Speed Limit: Max 24 kmph</strong>
                <p className="text-cyan-50 leading-relaxed font-normal">
                  Inhnuk reng reng lirthei chu darkar khatah 24 kmph aia chakin a tlan tur a ni lo.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: 10 Golden Safety Rules */}
        {activeTab === 'safety' && (
          <div className="bg-[#023d52] rounded-3xl border-2 border-white/40 p-6 sm:p-8 shadow-2xl">
            <h3 className="text-base sm:text-lg font-bold text-white mb-4 flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-emerald-300" />
              <span>{language === 'mizo' ? 'Lirthei Khalh Laia Hriat Tur Pawimawh 10 Te' : '10 Golden Road Safety Rules'}</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              {[
                "Kawng pengthuam kan thlen dawnin muang leh fimkhur, din thut thei turin peng pan tur.",
                "Two wheeler khalhtuin Helmet (ISI mark chuang ngei) a khum thin tur a ni.",
                "Kawngpui hi midangte nena intawm kan ni tih hriain mi dangte ngaichang ran chungin lirthei khalh tur.",
                "Driving Licence leh Documents felfai tel lo chuan lirthei khalh tur a ni lo.",
                "Kum tling lo lirthei khalhtir hi dan bawhchhiatna a ni.",
                "Khalh chhuah dawnin Horn, Brake leh Light that leh that loh chian hmasa thin tur.",
                "Lirthei khalh hi infiamna a ni lo a, kea kalte leh driver dangte fiam mai mai loh tur.",
                "Sawrkarin Dan kengkawh tura a ruatte thu ngaichang thin tur a ni.",
                "Accident tawh palhin thuneitute rang takin hriattir vat tur a ni.",
                "Rilru fim lo leh taksa chak loh laiin lirthei khalh chhuak ngai suh."
              ].map((rule, idx) => (
                <div key={idx} className="bg-[#012f40] p-3.5 rounded-2xl border border-cyan-300/30 flex items-start gap-2.5 shadow-md">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-cyan-50 leading-relaxed font-normal">{rule}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
