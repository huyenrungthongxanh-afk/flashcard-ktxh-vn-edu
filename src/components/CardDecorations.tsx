import React, { useState, useEffect } from 'react';

export const CARD_BRAND_LABEL = 'TRÍ ĐỊA - BỘ THẺ HỌC TẬP ĐỊA LÍ THÔNG MINH';

/**
 * Subtle warm amber/ochre SVG watermark for card FRONT:
 * - Topographic contour lines
 * - Stylized S-shaped Vietnam silhouette on the right
 * - Minimalist Dong Son bronze drum sunburst motif
 */
export const FrontWatermarkSVG: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 420 580"
    preserveAspectRatio="xMidYMid slice"
    className="pointer-events-none absolute inset-0 h-full w-full select-none"
  >
    {/* Topographic contour lines */}
    <g fill="none" stroke="#B45309" strokeOpacity="0.075" strokeWidth="1.2">
      <path d="M-30 95 C45 65, 110 130, 195 102 C275 76, 330 35, 445 68" />
      <path d="M-30 122 C55 92, 120 156, 205 128 C288 100, 342 62, 445 96" />
      <path d="M-25 415 C60 385, 130 448, 225 422 C315 398, 365 442, 445 418" />
      <path d="M-25 445 C68 418, 138 476, 232 452 C320 428, 372 470, 445 448" />
      <path d="M-25 478 C72 452, 146 504, 240 482 C326 462, 378 498, 445 476" />
    </g>

    {/* Minimalist Dong Son bronze drum concentric sunburst (bottom-left) */}
    <g transform="translate(56, 488)" fill="none" stroke="#92400E" strokeOpacity="0.065">
      <circle r="112" strokeWidth="1.2" strokeDasharray="3 5" />
      <circle r="92" strokeWidth="1.4" />
      <circle r="68" strokeWidth="1" strokeDasharray="2 4" />
      <circle r="44" strokeWidth="1.2" />
      <circle r="18" fill="#B45309" fillOpacity="0.06" strokeWidth="1.2" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = Math.cos(angle) * 20;
        const y1 = Math.sin(angle) * 20;
        const x2 = Math.cos(angle) * 42;
        const y2 = Math.sin(angle) * 42;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1.5" />;
      })}
    </g>

    {/* Stylized S-shaped Vietnam silhouette on the right edge */}
    <g transform="translate(278, 92) scale(0.92)" fill="#D97706" fillOpacity="0.085" stroke="#B45309" strokeOpacity="0.11" strokeWidth="1.2">
      <path d="M52 12 C68 18, 86 24, 96 42 C104 58, 92 78, 76 92 C60 106, 52 126, 62 154 C72 184, 96 208, 108 242 C120 278, 114 318, 92 348 C76 370, 56 384, 42 406 C32 422, 22 414, 24 396 C26 376, 46 356, 60 332 C76 306, 80 272, 68 242 C56 212, 34 186, 26 154 C18 122, 24 94, 34 72 C42 54, 28 36, 36 22 C40 14, 46 10, 52 12 Z" />
      {/* Subtle island dots representing Hoang Sa & Truong Sa */}
      <circle cx="122" cy="196" r="2.2" />
      <circle cx="129" cy="202" r="1.6" />
      <circle cx="124" cy="208" r="1.5" />
      <circle cx="132" cy="316" r="2.2" />
      <circle cx="139" cy="324" r="1.7" />
      <circle cx="130" cy="331" r="1.6" />
    </g>
  </svg>
);

/**
 * Subtle warm amber/orange SVG watermark for card BACK:
 * - Latitude/longitude graticule lines
 * - Stylized Lac bird silhouette
 * - Gentle sea waves along bottom
 * - Minimalist diamond & 4-point star accents
 */
export const BackWatermarkSVG: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 420 580"
    preserveAspectRatio="xMidYMid slice"
    className="pointer-events-none absolute inset-0 h-full w-full select-none"
  >
    {/* Latitude & longitude graticule lines */}
    <g fill="none" stroke="#B45309" strokeOpacity="0.08" strokeWidth="0.9">
      <line x1="0" y1="90" x2="420" y2="90" strokeDasharray="4 5" />
      <line x1="0" y1="190" x2="420" y2="190" strokeDasharray="4 5" />
      <line x1="0" y1="290" x2="420" y2="290" strokeDasharray="4 5" />
      <line x1="0" y1="390" x2="420" y2="390" strokeDasharray="4 5" />
      <line x1="0" y1="490" x2="420" y2="490" strokeDasharray="4 5" />
      <path d="M84 0 Q64 290 84 580" />
      <path d="M168 0 Q156 290 168 580" />
      <path d="M252 0 Q264 290 252 580" />
      <path d="M336 0 Q356 290 336 580" />
    </g>

    {/* Stylized Lac bird (canh chim Lac) silhouette */}
    <g transform="translate(20, 68)" fill="#C2410C" fillOpacity="0.08">
      <path d="M36 42 C68 24, 118 22, 162 46 C188 32, 224 18, 266 20 C236 34, 212 48, 198 62 C232 62, 266 72, 294 86 C250 82, 214 82, 180 76 C142 70, 108 58, 72 62 C52 64, 34 72, 18 76 C24 62, 28 48, 36 42 Z" />
      <path d="M138 36 C154 14, 184 4, 212 6 C186 16, 168 28, 156 42 Z" />
    </g>

    {/* Sea waves at bottom */}
    <g fill="none" stroke="#C2410C" strokeOpacity="0.1" strokeWidth="1.5">
      <path d="M-20 518 Q20 504 60 518 T140 518 T220 518 T300 518 T380 518 T460 518" />
      <path d="M-20 536 Q20 522 60 536 T140 536 T220 536 T300 536 T380 536 T460 536" />
      <path d="M-20 554 Q20 540 60 554 T140 554 T220 554 T300 554 T380 554 T460 554" />
    </g>

    {/* Small diamond / 4-point star accents */}
    <g fill="#D97706" fillOpacity="0.14">
      <path d="M56 138 L60 146 L68 150 L60 154 L56 162 L52 154 L44 150 L52 146 Z" />
      <path d="M366 132 L369 138 L375 141 L369 144 L366 150 L363 144 L357 141 L363 138 Z" />
      <path d="M352 448 L356 456 L364 460 L356 464 L352 472 L348 464 L340 460 L348 456 Z" />
      <polygon points="74,432 79,438 74,444 69,438" />
      <polygon points="348,258 352,263 348,268 344,263" />
    </g>
  </svg>
);

/**
 * 4 minimalist corner vector icons positioned outside the QR code quiet zone:
 * - Top-Left: Community / People group (Dân cư & Lao động)
 * - Top-Right: Rice stalk (Nông – Lâm nghiệp)
 * - Bottom-Left: Factory / Gear (Công nghiệp & Đô thị)
 * - Bottom-Right: Ship / Anchor (Dịch vụ & Kinh tế biển đảo)
 */
export const QRCornerIcons: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const sizeClass = compact ? 'h-7 w-7' : 'h-8 w-8';
  const iconClass = compact ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const offsetClass = compact ? '-inset-3.5' : '-inset-4';

  return (
    <div className={`pointer-events-none absolute ${offsetClass}`}>
      {/* Top-Left: Community / People */}
      <div
        title="Dân cư & Lao động"
        className={`absolute left-0 top-0 flex ${sizeClass} items-center justify-center rounded-full border border-amber-300 bg-white text-amber-700 shadow-xs`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="3.5" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.5a3.5 3.5 0 0 1 0 6.8" />
        </svg>
      </div>

      {/* Top-Right: Rice Stalk */}
      <div
        title="Nông – Lâm nghiệp"
        className={`absolute right-0 top-0 flex ${sizeClass} items-center justify-center rounded-full border border-amber-300 bg-white text-amber-700 shadow-xs`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
          <path d="M12 21V6" />
          <path d="M12 16c-3.5 0-6-2.2-6-5.5 3.3 0 6 2 6 5.5Z" />
          <path d="M12 13c3.5 0 6-2.2 6-5.5-3.3 0-6 2-6 5.5Z" />
          <path d="M12 10c-2.6 0-4.5-1.7-4.5-4.2 2.5 0 4.5 1.5 4.5 4.2Z" />
          <path d="M12 7.5c2.4 0 4.2-1.5 4.2-3.8-2.3 0-4.2 1.3-4.2 3.8Z" />
        </svg>
      </div>

      {/* Bottom-Left: Factory / Gear */}
      <div
        title="Công nghiệp & Đô thị"
        className={`absolute bottom-0 left-0 flex ${sizeClass} items-center justify-center rounded-full border border-amber-300 bg-white text-orange-700 shadow-xs`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
          <path d="M2 20h20" />
          <path d="M4 20V9l5 3V9l5 3V6h6v14" />
          <path d="M8 16h.01" />
          <path d="M12 16h.01" />
          <path d="M17 12h.01" />
          <path d="M17 16h.01" />
        </svg>
      </div>

      {/* Bottom-Right: Ship / Anchor */}
      <div
        title="Dịch vụ & Kinh tế biển đảo"
        className={`absolute bottom-0 right-0 flex ${sizeClass} items-center justify-center rounded-full border border-amber-300 bg-white text-orange-700 shadow-xs`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
          <circle cx="12" cy="5" r="2.2" />
          <path d="M12 7.2V21" />
          <path d="M8.5 10.5h7" />
          <path d="M5 14a7 7 0 0 0 14 0" />
          <path d="M3.5 14h2.5" />
          <path d="M18 14h2.5" />
        </svg>
      </div>
    </div>
  );
};

interface CardMediaImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export const CardMediaImage: React.FC<CardMediaImageProps> = ({ src, alt, title, className = '' }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-amber-100 via-orange-100 to-amber-200 text-amber-900 ${className}`}
      >
        <svg viewBox="0 0 120 72" className="h-14 w-24 opacity-45" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 58 L38 26 L62 46 L82 30 L112 58 Z" fill="currentColor" fillOpacity="0.14" />
          <circle cx="90" cy="18" r="8" fill="currentColor" fillOpacity="0.2" />
        </svg>
        <span className="mt-1 max-w-[85%] truncate text-xs font-medium text-amber-900/80">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
};
