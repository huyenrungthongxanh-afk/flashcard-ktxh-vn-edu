import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, MapPin, RotateCw, Video } from 'lucide-react';
import { FlashCard } from '../types/flashcard';
import { DISPLAY_HOST, parseVideoUrl } from '../utils/urlState';
import {
  BackWatermarkSVG,
  CARD_BRAND_LABEL,
  CardMediaImage,
  FrontWatermarkSVG,
  QRCornerIcons,
} from './CardDecorations';

interface FlashCard3DProps {
  card: FlashCard;
  shareUrl: string;
  isFlipped: boolean;
  onToggleFlip: () => void;
}

export const FlashCard3D: React.FC<FlashCard3DProps> = ({
  card,
  shareUrl,
  isFlipped,
  onToggleFlip,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const hasVideo = Boolean(parseVideoUrl(card.videoUrl)?.embedUrl);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(shareUrl, {
      width: 260,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#2B1B0E',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [shareUrl]);

  const handleCopyLink = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div
        role="region"
        aria-label={`Thẻ học tập số ${card.id}: ${card.title}`}
        className="card-scene w-full max-w-[460px] h-[760px] sm:h-[725px]"
      >
        <div
          onClick={onToggleFlip}
          className={`card-flipper cursor-pointer ${isFlipped ? 'is-flipped' : ''}`}
        >
          {/* ================= FRONT FACE ================= */}
          <article className="card-face card-front-surface relative flex flex-col overflow-hidden rounded-2xl border border-amber-200/90 shadow-[0_14px_38px_-14px_rgba(146,64,14,0.22)]">
            <FrontWatermarkSVG />

            {/* Top Brand Strip */}
            <div className="relative z-10 flex shrink-0 items-center justify-between gap-2 border-b border-amber-200/75 bg-white/70 px-4 py-2.5 backdrop-blur-[2px]">
              <span className="truncate text-[11px] font-bold tracking-wider text-amber-900">
                {CARD_BRAND_LABEL}
              </span>
              <span className="font-mono-num shrink-0 text-sm font-bold text-orange-700">
                #{card.id}
              </span>
            </div>

            {/* Editorial Visual */}
            <div className="relative z-10 mx-4 mt-3 shrink-0 overflow-hidden rounded-xl border border-amber-200/70">
              <CardMediaImage
                src={card.image}
                alt={card.title}
                title={card.title}
                cardId={card.id}
                className="h-40 w-full sm:h-44"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/75 via-stone-950/25 to-transparent px-3.5 pb-2 pt-7">
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-amber-100">
                  <span className="truncate">{card.topic}</span>
                  {hasVideo && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-amber-200">
                      <Video className="h-3.5 w-3.5" />
                      Có video
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Main Card Body */}
            <div className="deck-scroll relative z-10 flex min-h-0 flex-1 flex-col justify-between overflow-y-auto px-5 pb-4 pt-3">
              <div>
                <h2 className="font-display text-[21px] sm:text-[22px] font-bold leading-snug text-[#2B1B0E] [text-wrap:balance]">
                  {card.title}
                </h2>

                <div className="mt-1.5 flex items-start gap-1.5 text-[15px] font-medium leading-snug text-amber-900/85">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                  <span>{card.region}</span>
                </div>

                <p className="mt-2.5 text-[18px] leading-[1.38] text-[#4A321F]">
                  {card.shortDesc}
                </p>
              </div>

              {/* Key Takeaway Box */}
              <div className="mt-3 rounded-lg border border-amber-300/80 border-l-4 border-l-orange-500 bg-amber-50/95 px-3.5 py-2.5">
                <div className="text-[14px] font-bold tracking-wide text-orange-800">
                  Ghi nhớ trọng tâm
                </div>
                <p className="mt-1 text-[18px] font-medium leading-[1.35] text-[#3B2412]">
                  {card.keyTakeaway}
                </p>
              </div>

              {/* Quiet flip affordance */}
              <div className="mt-2.5 flex shrink-0 items-center justify-between text-xs text-amber-900/75">
                <span>Thẻ #{card.id} / 30</span>
                <span className="inline-flex items-center gap-1 font-semibold text-orange-700">
                  <RotateCw className="h-3.5 w-3.5" />
                  Nhấn để lật xem mã QR
                </span>
              </div>
            </div>
          </article>

          {/* ================= BACK FACE ================= */}
          <article className="card-face card-face-back card-back-surface relative flex flex-col overflow-hidden rounded-2xl border border-amber-300/90 shadow-[0_14px_38px_-14px_rgba(146,64,14,0.25)]">
            <BackWatermarkSVG />

            {/* Top Brand Strip */}
            <div className="relative z-10 flex shrink-0 items-center justify-between gap-2 border-b border-amber-300/70 bg-white/65 px-4 py-2.5 backdrop-blur-[2px]">
              <span className="truncate text-[11px] font-bold tracking-wider text-amber-900">
                {CARD_BRAND_LABEL}
              </span>
              <span className="font-mono-num shrink-0 text-sm font-bold text-orange-700">
                #{card.id}
              </span>
            </div>

            {/* Center QR Composition */}
            <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-4 text-center">
              <div className="text-[15px] font-semibold text-amber-900/85">
                {card.topic}
              </div>

              {/* Amber Rounded QR Frame with 4 Outer Corner Vector Icons */}
              <div className="relative my-5">
                <div className="rounded-2xl border-2 border-amber-500/85 bg-white p-4 shadow-[0_10px_28px_-10px_rgba(180,83,9,0.28)]">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={`Mã QR mở thẻ #${card.id} - ${card.title}`}
                      className="h-[196px] w-[196px] rounded-md object-contain"
                    />
                  ) : (
                    <div className="flex h-[196px] w-[196px] items-center justify-center rounded-md bg-amber-50 text-xs text-amber-800">
                      Đang tạo mã QR...
                    </div>
                  )}
                </div>

                {/* 4 Corner Icons safely outside QR scan zone */}
                <QRCornerIcons />
              </div>

              <h3 className="font-display max-w-[360px] text-[21px] sm:text-[22px] font-bold leading-snug text-[#2B1B0E] [text-wrap:balance]">
                {card.title}
              </h3>

              <p className="mt-2 max-w-[360px] text-[18px] leading-[1.42] text-[#5C3D22]">
                Quét mã QR bằng camera điện thoại để mở trực tiếp thẻ #{card.id}, xem video minh họa và làm trắc nghiệm nhanh.
              </p>

              {/* Copy Link Action */}
              <button
                type="button"
                onClick={handleCopyLink}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-amber-400/90 bg-white px-4 py-2 text-sm font-semibold text-amber-950 transition-colors hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" />
                    <span className="text-emerald-800">Đã sao chép liên kết</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-orange-600" />
                    <span>Sao chép liên kết thẻ QR</span>
                  </>
                )}
              </button>
            </div>

            {/* Quiet footer */}
            <div className="relative z-10 flex shrink-0 items-center justify-between gap-2 border-t border-amber-300/60 bg-white/45 px-4 py-2.5 text-xs text-amber-900/75">
              <span className="truncate font-mono-num">
                {DISPLAY_HOST}/?card={card.id}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-orange-700">
                <RotateCw className="h-3.5 w-3.5" />
                Lật mặt trước
              </span>
            </div>
          </article>
        </div>
      </div>

      {/* Explicit Flip Toggle Button below card */}
      <div className="mt-3.5 flex items-center justify-center">
        <button
          type="button"
          onClick={onToggleFlip}
          className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-white px-4 py-2 text-xs font-semibold text-amber-950 shadow-2xs transition-colors hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 whitespace-nowrap"
        >
          <RotateCw className="h-3.5 w-3.5 text-orange-600" />
          {isFlipped ? 'Lật về mặt trước' : 'Lật mặt sau (Mã QR)'}
        </button>
      </div>
    </div>
  );
};
