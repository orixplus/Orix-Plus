import React, { memo } from 'react';

interface TrafficSignGraphicProps {
  iconType: string;
  shape: string;
  size?: number;
}

const TrafficSignGraphicBase: React.FC<TrafficSignGraphicProps> = ({
  iconType,
  shape,
  size = 72,
}) => {
  // Render based on iconType
  switch (iconType) {
    // === MANDATORY ===
    case 'stop':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          {/* Red Octagon */}
          <polygon points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30" fill="#dc2626" stroke="#ffffff" strokeWidth="4" />
          <text x="50" y="58" fill="#ffffff" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
            STOP
          </text>
        </svg>
      );

    case 'give_way':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          {/* Inverted Triangle */}
          <polygon points="10,15 90,15 50,88" fill="#ffffff" stroke="#dc2626" strokeWidth="12" strokeLinejoin="round" />
        </svg>
      );

    case 'no_entry':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          {/* Red circle with straight arrow crossed */}
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          <path d="M50 72 L50 28 M42 38 L50 26 L58 38" fill="none" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="22" y1="22" x2="78" y2="78" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'one_way':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          {/* Up arrow allowed, down arrow crossed */}
          <path d="M40 70 L40 30 M33 38 L40 28 L47 38" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          <path d="M60 30 L60 70 M53 62 L60 72 L67 62" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'both_prohibited':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          <path d="M40 70 L40 30 M33 38 L40 28 L47 38" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          <path d="M60 30 L60 70 M53 62 L60 72 L67 62" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'motor_prohibited':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          <rect x="34" y="52" width="32" height="16" rx="4" fill="#1e293b" />
          <circle cx="42" cy="70" r="5" fill="#1e293b" />
          <circle cx="58" cy="70" r="5" fill="#1e293b" />
          <circle cx="50" cy="36" r="6" fill="#1e293b" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'truck_prohibited':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          <rect x="30" y="40" width="24" height="20" rx="2" fill="#1e293b" />
          <rect x="54" y="46" width="16" height="14" rx="2" fill="#1e293b" />
          <circle cx="38" cy="62" r="5" fill="#1e293b" />
          <circle cx="62" cy="62" r="5" fill="#1e293b" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'bullock_prohibited':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          <circle cx="42" cy="52" r="12" fill="none" stroke="#1e293b" strokeWidth="3" />
          <line x1="42" y1="52" x2="68" y2="52" stroke="#1e293b" strokeWidth="4" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'pedestrian_prohibited':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          <circle cx="50" cy="34" r="5" fill="#1e293b" />
          <path d="M50 40 L50 56 M50 46 L38 52 M50 46 L62 50 M50 56 L42 70 M50 56 L58 70" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'no_right_turn':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          <path d="M42 68 L42 45 Q42 36 52 36 L66 36 M58 28 L68 36 L58 44" fill="none" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'no_left_turn':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          <path d="M58 68 L58 45 Q58 36 48 36 L34 36 M42 28 L32 36 L42 44" fill="none" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'no_u_turn':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          <path d="M40 70 L40 46 Q40 32 52 32 Q64 32 64 46 L64 70 M32 62 L40 72 L48 62" fill="none" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'no_overtaking':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          <path d="M38 72 L38 32 M32 40 L38 30 L44 40" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          <path d="M60 72 Q60 52 48 44 Q56 36 56 28 M50 36 L56 26 L62 36" fill="none" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'no_horn':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          <path d="M36 44 L46 44 L60 34 L60 66 L46 56 L36 56 Z" fill="#1e293b" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'speed_50':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          <text x="50" y="60" fill="#1e293b" fontSize="28" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
            50
          </text>
        </svg>
      );

    case 'no_parking':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#2563eb" stroke="#dc2626" strokeWidth="10" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" strokeWidth="10" strokeLinecap="round" />
        </svg>
      );

    case 'no_stopping':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#2563eb" stroke="#dc2626" strokeWidth="10" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" strokeWidth="10" strokeLinecap="round" />
          <line x1="76" y1="24" x2="24" y2="76" stroke="#dc2626" strokeWidth="10" strokeLinecap="round" />
        </svg>
      );

    case 'compulsory_ahead':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="44" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
          <path d="M50 72 L50 28 M38 40 L50 26 L62 40" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'compulsory_keep_left':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="44" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
          <path d="M64 36 L38 64 M36 46 L36 66 L56 66" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'compulsory_turn_left':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="44" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
          <path d="M68 50 L32 50 M44 38 L30 50 L44 62" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'compulsory_turn_right':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="44" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
          <path d="M32 50 L68 50 M56 38 L70 50 L56 62" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'compulsory_horn':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="44" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
          <path d="M34 44 L44 44 L58 34 L58 66 L44 56 L34 56 Z" fill="#ffffff" />
          <path d="M64 42 Q68 50 64 58" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    // === CAUTIONARY (Red Triangles) ===
    case 'curve_right':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <path d="M42 72 L42 54 Q42 44 56 44 M50 36 L60 44 L50 52" fill="none" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'curve_left':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <path d="M58 72 L58 54 Q58 44 44 44 M50 36 L40 44 L50 52" fill="none" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'hairpin_right':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <path d="M40 74 L40 50 Q40 38 52 38 Q64 38 64 50 L64 74 M56 64 L64 76 L72 64" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'hairpin_left':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <path d="M60 74 L60 50 Q60 38 48 38 Q36 38 36 50 L36 74 M28 64 L36 76 L44 64" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'steep_ascent':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <polygon points="28,74 72,74 72,46" fill="#1e293b" />
          <rect x="42" y="50" width="14" height="8" rx="2" transform="rotate(-30 49 54)" fill="#dc2626" />
        </svg>
      );

    case 'steep_descent':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <polygon points="28,46 28,74 72,74" fill="#1e293b" />
          <rect x="44" y="52" width="14" height="8" rx="2" transform="rotate(30 51 56)" fill="#dc2626" />
        </svg>
      );

    case 'narrow_road':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <path d="M34 76 L44 48 L44 38 M66 76 L56 48 L56 38" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'narrow_bridge':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <path d="M34 74 L42 56 L42 42 L34 26 M66 74 L58 56 L58 42 L66 26" fill="none" stroke="#1e293b" strokeWidth="4.5" />
        </svg>
      );

    case 'slippery_road':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <rect x="42" y="44" width="16" height="10" rx="2" fill="#1e293b" />
          <path d="M38 68 Q44 60 48 68 Q52 76 58 68 Q64 60 68 68" fill="none" stroke="#1e293b" strokeWidth="3" />
        </svg>
      );

    case 'pedestrian_crossing':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <line x1="30" y1="74" x2="70" y2="74" stroke="#1e293b" strokeWidth="3" strokeDasharray="4 3" />
          <circle cx="50" cy="42" r="4" fill="#1e293b" />
          <path d="M50 46 L50 58 M50 50 L42 56 M50 50 L58 54 M50 58 L44 70 M50 58 L56 70" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'school_ahead':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <circle cx="44" cy="44" r="4" fill="#1e293b" />
          <path d="M44 48 L44 60 M44 52 L36 58 M44 52 L50 56 M44 60 L40 72 M44 60 L48 72" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          <circle cx="58" cy="48" r="3.5" fill="#1e293b" />
          <path d="M58 52 L58 64 M58 56 L54 60 M58 56 L62 60 M58 64 L56 72 M58 64 L62 72" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'men_at_work':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <circle cx="52" cy="42" r="4" fill="#1e293b" />
          <path d="M52 46 L46 60 L38 64 M46 60 L48 72 M46 54 L62 66" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          <line x1="60" y1="62" x2="68" y2="70" stroke="#1e293b" strokeWidth="4" />
        </svg>
      );

    case 'cross_road':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <path d="M50 36 L50 72 M32 54 L68 54" stroke="#1e293b" strokeWidth="6" strokeLinecap="square" />
        </svg>
      );

    case 'roundabout':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <circle cx="50" cy="56" r="14" fill="none" stroke="#1e293b" strokeWidth="4" strokeDasharray="18 6" />
        </svg>
      );

    case 'hump':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <path d="M30 68 L40 68 Q45 54 50 54 Q55 54 60 68 L70 68" fill="none" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'rail_unguarded':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <rect x="36" y="52" width="22" height="16" fill="#1e293b" />
          <circle cx="42" cy="68" r="4" fill="#1e293b" />
          <circle cx="52" cy="68" r="4" fill="#1e293b" />
          <rect x="58" y="44" width="10" height="24" fill="#1e293b" />
          <polygon points="34,68 34,58 38,58" fill="#1e293b" />
        </svg>
      );

    case 'rail_guarded':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <polygon points="50,10 92,86 8,86" fill="#ffffff" stroke="#dc2626" strokeWidth="9" strokeLinejoin="round" />
          <line x1="32" y1="52" x2="68" y2="52" stroke="#1e293b" strokeWidth="3" />
          <line x1="32" y1="64" x2="68" y2="64" stroke="#1e293b" strokeWidth="3" />
          <line x1="38" y1="46" x2="38" y2="70" stroke="#1e293b" strokeWidth="3" />
          <line x1="50" y1="46" x2="50" y2="70" stroke="#1e293b" strokeWidth="3" />
          <line x1="62" y1="46" x2="62" y2="70" stroke="#1e293b" strokeWidth="3" />
        </svg>
      );

    // === INFORMATORY (Blue Rectangles) ===
    case 'petrol':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <rect x="10" y="10" width="80" height="80" rx="8" fill="#0284c7" />
          <rect x="22" y="22" width="56" height="56" rx="4" fill="#ffffff" />
          <rect x="36" y="36" width="20" height="30" rx="2" fill="#0f172a" />
          <rect x="40" y="40" width="12" height="10" fill="#ffffff" />
          <path d="M56 44 L64 44 L64 62 L60 62" fill="none" stroke="#0f172a" strokeWidth="3" />
        </svg>
      );

    case 'hospital':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <rect x="10" y="10" width="80" height="80" rx="8" fill="#0284c7" />
          <rect x="22" y="22" width="56" height="56" rx="4" fill="#ffffff" />
          <rect x="34" y="54" width="32" height="6" rx="1" fill="#0f172a" />
          <line x1="34" y1="46" x2="34" y2="64" stroke="#0f172a" strokeWidth="4" />
          <line x1="66" y1="52" x2="66" y2="64" stroke="#0f172a" strokeWidth="4" />
          <path d="M46 32 L54 32 M50 28 L50 36" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="square" />
        </svg>
      );

    case 'first_aid':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <rect x="10" y="10" width="80" height="80" rx="8" fill="#0284c7" />
          <rect x="22" y="22" width="56" height="56" rx="4" fill="#ffffff" />
          <rect x="44" y="32" width="12" height="36" fill="#dc2626" />
          <rect x="32" y="44" width="36" height="12" fill="#dc2626" />
        </svg>
      );

    case 'restaurant':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <rect x="10" y="10" width="80" height="80" rx="8" fill="#0284c7" />
          <rect x="22" y="22" width="56" height="56" rx="4" fill="#ffffff" />
          <path d="M38 34 L38 46 L42 46 L42 66 M34 34 L34 42 M42 34 L42 42" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M58 34 Q64 42 60 50 L60 66" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'refreshment':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <rect x="10" y="10" width="80" height="80" rx="8" fill="#0284c7" />
          <rect x="22" y="22" width="56" height="56" rx="4" fill="#ffffff" />
          <path d="M36 44 L60 44 L56 60 L40 60 Z" fill="#0f172a" />
          <path d="M60 46 Q66 50 60 56" fill="none" stroke="#0f172a" strokeWidth="3" />
          <line x1="32" y1="64" x2="64" y2="64" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'resting':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <rect x="10" y="10" width="80" height="80" rx="8" fill="#0284c7" />
          <rect x="22" y="22" width="56" height="56" rx="4" fill="#ffffff" />
          <rect x="34" y="50" width="32" height="10" rx="2" fill="#0f172a" />
          <line x1="34" y1="42" x2="34" y2="64" stroke="#0f172a" strokeWidth="4" />
          <line x1="66" y1="48" x2="66" y2="64" stroke="#0f172a" strokeWidth="4" />
          <circle cx="42" cy="44" r="3.5" fill="#0f172a" />
        </svg>
      );

    case 'telephone':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <rect x="10" y="10" width="80" height="80" rx="8" fill="#0284c7" />
          <rect x="22" y="22" width="56" height="56" rx="4" fill="#ffffff" />
          <path d="M40 36 Q50 32 60 36 Q64 42 58 46 L54 44 Q48 52 56 58 L54 62 Q48 68 42 62 Q34 52 40 36 Z" fill="#0f172a" />
        </svg>
      );

    case 'parking_cars':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <rect x="10" y="10" width="80" height="80" rx="8" fill="#0284c7" />
          <rect x="22" y="18" width="56" height="42" rx="4" fill="#ffffff" />
          <text x="50" y="48" fill="#0284c7" fontSize="30" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
            P
          </text>
          <rect x="32" y="66" width="36" height="12" rx="2" fill="#ffffff" />
          <circle cx="40" cy="78" r="3" fill="#ffffff" />
          <circle cx="60" cy="78" r="3" fill="#ffffff" />
        </svg>
      );

    case 'parking_bikes':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <rect x="10" y="10" width="80" height="80" rx="8" fill="#0284c7" />
          <rect x="22" y="18" width="56" height="42" rx="4" fill="#ffffff" />
          <text x="50" y="48" fill="#0284c7" fontSize="30" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
            P
          </text>
          <circle cx="38" cy="72" r="5" fill="#ffffff" />
          <circle cx="62" cy="72" r="5" fill="#ffffff" />
          <line x1="38" y1="72" x2="50" y2="64" stroke="#ffffff" strokeWidth="2.5" />
          <line x1="50" y1="64" x2="62" y2="72" stroke="#ffffff" strokeWidth="2.5" />
        </svg>
      );

    case 'thorough_road':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <rect x="10" y="10" width="80" height="80" rx="8" fill="#0284c7" />
          <rect x="22" y="22" width="56" height="56" rx="4" fill="#ffffff" />
          <rect x="44" y="32" width="12" height="38" fill="#0f172a" />
          <rect x="30" y="32" width="40" height="10" fill="#dc2626" />
        </svg>
      );

    case 'thorough_side':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <rect x="10" y="10" width="80" height="80" rx="8" fill="#0284c7" />
          <rect x="22" y="22" width="56" height="56" rx="4" fill="#ffffff" />
          <rect x="44" y="32" width="12" height="38" fill="#0f172a" />
          <rect x="56" y="44" width="16" height="10" fill="#dc2626" />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0 drop-shadow-md">
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          <text x="50" y="58" fill="#dc2626" fontSize="24" fontWeight="bold" textAnchor="middle">
            ?
          </text>
        </svg>
      );
  }
};

export const TrafficSignGraphic = memo(TrafficSignGraphicBase);
