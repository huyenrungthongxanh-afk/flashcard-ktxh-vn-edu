import React from 'react';
import { FlashCard } from '../types/flashcard';
import {
  BackWatermarkSVG,
  CARD_BRAND_LABEL,
  CardMediaImage,
  FrontWatermarkSVG,
} from './CardDecorations';

interface PrintSheetProps {
  card: FlashCard;
  qrDataUrl: string;
  /** Render scaled preview vs exact A4 mm print dimensions */
  mode?: 'print' | 'preview' | 'pdf-capture';
}

/**
 * Pure hex/rgba styled A4 Landscape 2-sided folding flashcard sheet:
 * - Left half: Front face with warm amber/cream gradient + SVG watermarks
 * - Center: Dashed vertical cut/fold line with scissors icon
 * - Right half: Back face with warm amber/orange gradient + SVG watermarks + QR frame + 4 corner vector icons
 *
 * Uses explicit hex values so both browser print AND html2canvas PDF export render identically without oklch issues.
 */
export const PrintSheet: React.FC<PrintSheetProps> = ({
  card,
  qrDataUrl,
  mode = 'print',
}) => {
  const containerClass =
    mode === 'print'
      ? 'a4-print-page'
      : mode === 'pdf-capture'
      ? 'w-[1122px] h-[793px] p-[28px] bg-[#FFFFFF] box-border overflow-hidden'
      : 'w-full aspect-[297/210] p-3 sm:p-4 bg-[#FFFFFF] rounded-xl border border-[#FDE68A] shadow-sm overflow-hidden';

  const isPreview = mode === 'preview';

  return (
    <div
      className={containerClass}
      style={{
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
        backgroundColor: '#FFFFFF',
        color: '#2B1B0E',
      }}
    >
      <div className="relative flex h-full w-full items-stretch">
        {/* ==================== LEFT HALF: FRONT ==================== */}
        <div
          className="relative flex w-1/2 flex-col overflow-hidden rounded-l-2xl border border-[#F59E0B]/45"
          style={{
            background: 'linear-gradient(155deg, #FFFFFF 0%, #FFFBF0 54%, #FEF3C7 100%)',
            WebkitPrintColorAdjust: 'exact',
            printColorAdjust: 'exact',
          }}
        >
          <FrontWatermarkSVG />

          {/* Header Brand */}
          <div
            className={`relative z-10 flex items-center justify-between gap-2 border-b border-[#FCD34D]/80 bg-[#FFFFFF]/80 ${
              isPreview ? 'px-2.5 py-1.5' : 'px-5 py-3'
            }`}
          >
            <span
              className={`truncate font-bold tracking-wider text-[#78350F] ${
                isPreview ? 'text-[7px] sm:text-[8px]' : 'text-[11px]'
              }`}
            >
              {CARD_BRAND_LABEL}
            </span>
            <span
              className={`font-mono-num shrink-0 font-bold text-[#C2410C] ${
                isPreview ? 'text-[8px] sm:text-[10px]' : 'text-[14px]'
              }`}
            >
              #{card.id}
            </span>
          </div>

          {/* Image Banner */}
          <div
            className={`relative z-10 shrink-0 overflow-hidden rounded-xl border border-[#FCD34D]/70 ${
              isPreview ? 'mx-2.5 mt-1.5 h-[26%]' : 'mx-5 mt-3 h-[152px]'
            }`}
          >
            <CardMediaImage
              src={card.image}
              alt={card.title}
              title={card.title}
              cardId={card.id}
              className="h-full w-full"
            />
            <div
              className={`absolute inset-x-0 bottom-0 ${
                isPreview ? 'px-2 py-1' : 'px-4 py-2'
              }`}
              style={{
                background:
                  'linear-gradient(to top, rgba(28,25,23,0.78) 0%, rgba(28,25,23,0.28) 65%, rgba(28,25,23,0) 100%)',
              }}
            >
              <span
                className={`font-semibold text-[#FEF3C7] ${
                  isPreview ? 'text-[7px] sm:text-[8.5px]' : 'text-[11.5px]'
                }`}
              >
                {card.topic}
              </span>
            </div>
          </div>

          {/* Front Content */}
          <div
            className={`relative z-10 flex min-h-0 flex-1 flex-col justify-between ${
              isPreview ? 'px-2.5 pb-2 pt-1.5' : 'px-5 pb-3.5 pt-3'
            }`}
          >
            <div>
              <h3
                className={`font-display font-bold leading-tight text-[#2B1B0E] ${
                  isPreview ? 'text-[10.5px] sm:text-[13px]' : 'text-[22px]'
                }`}
              >
                {card.title}
              </h3>
              <p
                className={`mt-1 font-medium leading-snug text-[#9A3412] ${
                  isPreview ? 'text-[7.5px] sm:text-[9px] line-clamp-1' : 'text-[15px]'
                }`}
              >
                Phạm vi: {card.region}
              </p>
              <p
                className={`mt-1.5 text-[#4A321F] ${
                  isPreview ? 'text-[8.5px] sm:text-[10.5px] leading-snug line-clamp-4' : 'text-[18px] leading-[1.34]'
                }`}
              >
                {card.shortDesc}
              </p>
            </div>

            {/* Key Takeaway */}
            <div
              className={`rounded-lg border border-[#F59E0B]/70 border-l-4 border-l-[#EA580C] bg-[#FFFBEB] ${
                isPreview ? 'mt-1.5 px-2 py-1.5' : 'mt-2.5 px-3.5 py-2.5'
              }`}
            >
              <div
                className={`font-bold text-[#9A3412] ${
                  isPreview ? 'text-[7.5px] sm:text-[8.5px]' : 'text-[14px]'
                }`}
              >
                Ghi nhớ trọng tâm
              </div>
              <p
                className={`mt-0.5 font-medium text-[#3B2412] ${
                  isPreview ? 'text-[8.5px] sm:text-[10px] leading-snug line-clamp-3' : 'text-[18px] leading-[1.3]'
                }`}
              >
                {card.keyTakeaway}
              </p>
            </div>

            <div
              className={`flex items-center justify-between text-[#78350F]/80 ${
                isPreview ? 'mt-1 text-[6.5px] sm:text-[8px]' : 'mt-1.5 text-[12px]'
              }`}
            >
              <span>Mặt trước · Thẻ #{card.id}/30</span>
              <span>{card.topic}</span>
            </div>
          </div>
        </div>

        {/* ==================== CENTER FOLD / CUT GUIDE ==================== */}
        <div className="relative z-20 flex w-0 flex-col items-center justify-center">
          <div
            className="h-full border-l-2 border-dashed border-[#B45309]/55"
            aria-hidden="true"
          />
          {/* Scissors Icon Badge */}
          <div
            className={`absolute top-6 flex flex-col items-center rounded-full border border-[#F59E0B]/70 bg-[#FFFFFF] text-[#B45309] shadow-xs ${
              isPreview ? 'p-1' : 'p-2'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#B45309"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={isPreview ? 'h-3 w-3' : 'h-4 w-4'}
            >
              <circle cx="6" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <line x1="20" y1="4" x2="8.12" y2="15.88" />
              <line x1="14.47" y1="14.48" x2="20" y2="20" />
              <line x1="8.12" y1="8.12" x2="12" y2="12" />
            </svg>
          </div>
        </div>

        {/* ==================== RIGHT HALF: BACK (QR) ==================== */}
        <div
          className="relative flex w-1/2 flex-col overflow-hidden rounded-r-2xl border border-l-0 border-[#F59E0B]/55"
          style={{
            background: 'linear-gradient(155deg, #FFF7ED 0%, #FFEDD5 50%, #FDE68A 100%)',
            WebkitPrintColorAdjust: 'exact',
            printColorAdjust: 'exact',
          }}
        >
          <BackWatermarkSVG />

          {/* Header Brand */}
          <div
            className={`relative z-10 flex items-center justify-between gap-2 border-b border-[#F59E0B]/45 bg-[#FFFFFF]/70 ${
              isPreview ? 'px-2.5 py-1.5' : 'px-5 py-3'
            }`}
          >
            <span
              className={`truncate font-bold tracking-wider text-[#78350F] ${
                isPreview ? 'text-[7px] sm:text-[8px]' : 'text-[11px]'
              }`}
            >
              {CARD_BRAND_LABEL}
            </span>
            <span
              className={`font-mono-num shrink-0 font-bold text-[#C2410C] ${
                isPreview ? 'text-[8px] sm:text-[10px]' : 'text-[14px]'
              }`}
            >
              #{card.id}
            </span>
          </div>

          {/* Center QR with 4 Corner Vector Icons */}
          <div
            className={`relative z-10 flex flex-1 flex-col items-center justify-center text-center ${
              isPreview ? 'px-3 py-2' : 'px-6 py-4'
            }`}
          >
            <div
              className={`font-semibold text-[#92400E] ${
                isPreview ? 'text-[8px] sm:text-[10px]' : 'text-[15px]'
              }`}
            >
              {card.topic}
            </div>

            <div className={`relative ${isPreview ? 'my-2.5' : 'my-5'}`}>
              <div
                className={`rounded-2xl border-2 border-[#F59E0B] bg-[#FFFFFF] ${
                  isPreview ? 'p-2' : 'p-4'
                }`}
              >
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={`Mã QR thẻ #${card.id}`}
                    className={
                      isPreview
                        ? 'h-20 w-20 sm:h-28 sm:w-28 object-contain'
                        : 'h-[196px] w-[196px] object-contain'
                    }
                  />
                ) : (
                  <div
                    className={`flex items-center justify-center bg-[#FFFBEB] text-[#92400E] ${
                      isPreview ? 'h-20 w-20 text-[8px]' : 'h-[196px] w-[196px] text-xs'
                    }`}
                  >
                    QR #{card.id}
                  </div>
                )}
              </div>

              {/* 4 Corner Icons with explicit hex colors for html2canvas */}
              <div
                className={`pointer-events-none absolute ${
                  isPreview ? '-inset-2.5' : '-inset-4'
                }`}
              >
                {/* Top-Left: Community */}
                <div
                  className={`absolute left-0 top-0 flex items-center justify-center rounded-full border border-[#FCD34D] bg-[#FFFFFF] ${
                    isPreview ? 'h-5 w-5 sm:h-6 sm:w-6' : 'h-9 w-9'
                  }`}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="#B45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={isPreview ? 'h-3 w-3' : 'h-4 w-4'}>
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="3.5" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.5a3.5 3.5 0 0 1 0 6.8" />
                  </svg>
                </div>

                {/* Top-Right: Rice stalk */}
                <div
                  className={`absolute right-0 top-0 flex items-center justify-center rounded-full border border-[#FCD34D] bg-[#FFFFFF] ${
                    isPreview ? 'h-5 w-5 sm:h-6 sm:w-6' : 'h-9 w-9'
                  }`}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="#B45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={isPreview ? 'h-3 w-3' : 'h-4 w-4'}>
                    <path d="M12 21V6" />
                    <path d="M12 16c-3.5 0-6-2.2-6-5.5 3.3 0 6 2 6 5.5Z" />
                    <path d="M12 13c3.5 0 6-2.2 6-5.5-3.3 0-6 2-6 5.5Z" />
                    <path d="M12 10c-2.6 0-4.5-1.7-4.5-4.2 2.5 0 4.5 1.5 4.5 4.2Z" />
                  </svg>
                </div>

                {/* Bottom-Left: Factory */}
                <div
                  className={`absolute bottom-0 left-0 flex items-center justify-center rounded-full border border-[#FCD34D] bg-[#FFFFFF] ${
                    isPreview ? 'h-5 w-5 sm:h-6 sm:w-6' : 'h-9 w-9'
                  }`}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={isPreview ? 'h-3 w-3' : 'h-4 w-4'}>
                    <path d="M2 20h20" />
                    <path d="M4 20V9l5 3V9l5 3V6h6v14" />
                    <path d="M8 16h.01" />
                    <path d="M12 16h.01" />
                    <path d="M17 12h.01" />
                  </svg>
                </div>

                {/* Bottom-Right: Anchor */}
                <div
                  className={`absolute bottom-0 right-0 flex items-center justify-center rounded-full border border-[#FCD34D] bg-[#FFFFFF] ${
                    isPreview ? 'h-5 w-5 sm:h-6 sm:w-6' : 'h-9 w-9'
                  }`}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={isPreview ? 'h-3 w-3' : 'h-4 w-4'}>
                    <circle cx="12" cy="5" r="2.2" />
                    <path d="M12 7.2V21" />
                    <path d="M8.5 10.5h7" />
                    <path d="M5 14a7 7 0 0 0 14 0" />
                  </svg>
                </div>
              </div>
            </div>

            <h4
              className={`font-display max-w-[90%] font-bold leading-snug text-[#2B1B0E] ${
                isPreview ? 'text-[10.5px] sm:text-[13px]' : 'text-[22px]'
              }`}
            >
              {card.title}
            </h4>

            <p
              className={`mt-2 max-w-[88%] text-[#5C3D22] ${
                isPreview ? 'text-[8.5px] sm:text-[10.5px] leading-snug' : 'text-[18px] leading-[1.38]'
              }`}
            >
              Quét mã QR bằng điện thoại để xem kiến thức trọng tâm, video minh họa và làm trắc nghiệm tương tác.
            </p>
          </div>

          <div
            className={`relative z-10 flex items-center justify-between border-t border-[#F59E0B]/35 bg-[#FFFFFF]/55 text-[#78350F]/85 ${
              isPreview ? 'px-2.5 py-1 text-[6.5px] sm:text-[8px]' : 'px-6 py-3 text-[11px]'
            }`}
          >
            <span>Mặt sau · Cắt theo viền và gập đôi ở giữa</span>
            <span className="font-mono-num font-bold">#{card.id}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
