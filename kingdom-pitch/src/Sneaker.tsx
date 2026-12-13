import React from 'react';

/**
 * Flat, premium side-profile sneaker (toe pointing right).
 * viewBox 0 0 820 380. Colors come from the pitcher config.
 */
export const Sneaker: React.FC<{upper: [string, string]; gold: string}> = ({upper, gold}) => {
  // Eyelet positions along the instep, heel side → toe side
  const eyelets = Array.from({length: 6}, (_, i) => {
    const f = i / 5;
    return {x: 350 + f * 190, y: 66 + f * 88 + Math.sin(f * Math.PI) * 4};
  });

  return (
    <svg viewBox="0 0 820 380" width="100%" height="100%" style={{overflow: 'visible'}}>
      <defs>
        <linearGradient id="upperGrad" x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0" stopColor={upper[0]} />
          <stop offset="1" stopColor={upper[1]} />
        </linearGradient>
        <linearGradient id="toeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="heelGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a5f60" stopOpacity="0.55" />
          <stop offset="1" stopColor="#063f40" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="goldGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={gold} />
          <stop offset="0.55" stopColor="#E9CC7A" />
          <stop offset="1" stopColor={gold} />
        </linearGradient>
        <linearGradient id="midGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#E7ECEA" />
        </linearGradient>
        <linearGradient id="airGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D9F4F1" />
          <stop offset="1" stopColor="#9FDCD6" />
        </linearGradient>
        <linearGradient id="soleGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2F5655" />
          <stop offset="1" stopColor="#1F3D3D" />
        </linearGradient>
        <clipPath id="upperClip">
          <path d={UPPER} />
        </clipPath>
      </defs>

      {/* Outsole */}
      <path
        d="M78 296 L760 288 C786 290 792 312 770 322 C760 327 748 328 736 328 L104 334 C80 334 66 318 78 296 Z"
        fill="url(#soleGrad)"
      />
      {/* Tread notches */}
      {Array.from({length: 15}, (_, i) => (
        <rect key={i} x={120 + i * 42} y={322} width={18} height={7} rx={3} fill="#173131" opacity={0.7} />
      ))}

      {/* Midsole */}
      <path
        d="M62 236 L784 236 C800 248 798 284 768 292 L92 300 C58 300 46 270 62 236 Z"
        fill="url(#midGrad)"
      />
      <path d="M70 290 L770 284" stroke="#D3DBD8" strokeWidth="2" />

      {/* Air window at the heel */}
      <rect x="104" y="252" width="168" height="34" rx="17" fill="url(#airGrad)" />
      <rect x="104" y="252" width="168" height="34" rx="17" fill="none" stroke="#7FC9C2" strokeWidth="2" />
      <path d="M152 256 L152 282 M200 256 L200 282" stroke="#7FC9C2" strokeWidth="2" />
      <path d="M118 260 C150 256 220 256 258 260" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.85" />

      {/* Upper */}
      <path d={UPPER} fill="url(#upperGrad)" />

      <g clipPath="url(#upperClip)">
        {/* Heel counter */}
        <path d="M40 120 C120 150 175 190 205 250 L40 250 Z" fill="url(#heelGrad)" />
        {/* Toe cap overlay */}
        <path d="M590 164 C680 168 770 182 800 250 L556 250 C562 214 570 180 590 164 Z" fill="url(#toeGrad)" />
        {/* Soft sheen across the upper */}
        <path d="M110 104 C260 90 420 130 640 182 L640 194 C420 148 260 108 110 118 Z" fill="#ffffff" opacity="0.12" />
        {/* Gold sweep stripe */}
        <path
          d="M128 236 C250 236 420 204 630 100 C560 176 430 234 300 250 L128 250 Z"
          fill="url(#goldGrad)"
        />
        <path d="M150 232 C270 230 420 200 590 124" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>

      {/* Stitching */}
      <path d="M590 176 C672 178 752 192 780 238" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="7 7" fill="none" />
      <path d="M52 220 C70 170 110 140 186 132" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="7 7" fill="none" />

      {/* Collar opening + padding */}
      <path d="M98 80 C126 62 170 68 205 90 C240 112 280 106 308 76" stroke="#0B4D4E" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M98 80 C126 62 170 68 205 90 C240 112 280 106 308 76" stroke={upper[0]} strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.9" />

      {/* Tongue */}
      <path d="M298 82 L328 24 C338 8 370 10 378 28 L360 86 Z" fill={upper[0]} />
      <path d="M310 76 L334 30 C342 20 362 20 368 32" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Pull tab */}
      <path d="M80 100 C62 76 66 48 90 44 C106 44 112 60 106 86" fill="none" stroke={gold} strokeWidth="10" strokeLinecap="round" />

      {/* Laces: crossing white bands between eyelets */}
      {eyelets.slice(0, -1).map((e, i) => {
        const n = eyelets[i + 1];
        return (
          <g key={i}>
            <path d={`M${e.x - 18} ${e.y + 10} L${n.x + 12} ${n.y - 14}`} stroke="#E6ECEA" strokeWidth="11" strokeLinecap="round" />
            <path d={`M${e.x + 12} ${e.y - 14} L${n.x - 18} ${n.y + 10}`} stroke="#ffffff" strokeWidth="11" strokeLinecap="round" />
          </g>
        );
      })}
      {eyelets.map((e, i) => (
        <g key={i}>
          <circle cx={e.x - 18} cy={e.y + 10} r={5.5} fill="#0B4D4E" />
          <circle cx={e.x + 12} cy={e.y - 14} r={5.5} fill="#0B4D4E" />
        </g>
      ))}
      {/* Bow */}
      <path d="M348 62 C326 36 296 42 302 62 C308 76 332 72 348 62 Z" fill="none" stroke="#ffffff" strokeWidth="8" strokeLinejoin="round" />
      <path d="M348 62 C360 34 388 30 388 50 C388 68 364 70 348 62 Z" fill="none" stroke="#ffffff" strokeWidth="8" strokeLinejoin="round" />
      <path d="M346 64 C336 86 322 104 308 118 M350 64 C356 88 358 108 354 128" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" fill="none" />
      <circle cx="348" cy="63" r="8" fill="#F2F6F5" />
    </svg>
  );
};

const UPPER =
  'M66 244 C46 190 48 120 90 84 C120 64 170 70 205 92 C240 114 280 108 306 78 ' +
  'L330 34 C342 18 372 20 380 38 C410 96 470 136 560 158 ' +
  'C650 166 740 172 776 204 C792 218 796 234 790 246 L66 250 Z';
