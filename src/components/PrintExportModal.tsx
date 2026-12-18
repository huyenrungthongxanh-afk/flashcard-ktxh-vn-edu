import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Download, Loader2, Printer, X } from 'lucide-react';
import { FlashCard } from '../types/flashcard';
import { buildCardShareUrl } from '../utils/urlState';
import { PrintSheet } from './PrintSheet';

interface PrintExportModalProps {
  isOpen: boolean;
  activeCard: FlashCard;
  baseCards: FlashCard[];
  effectiveCards: FlashCard[];
  onClose: () => void;
  onTriggerBrowserPrint: (scope: 'single' | 'all') => void;
}

export const PrintExportModal: React.FC<PrintExportModalProps> = ({
  isOpen,
  activeCard,
  baseCards,
  effectiveCards,
  onClose,
  onTriggerBrowserPrint,
}) => {
  const [previewQr, setPreviewQr] = useState('');
  const [pdfProgress, setPdfProgress] = useState<{
    active: boolean;
    current: number;
    total: number;
    label: string;
  }>({ active: false, current: 0, total: 0, label: '' });

  // Hidden offscreen render target for sequential PDF page capture
  const [captureCard, setCaptureCard] = useState<{ card: FlashCard; qr: string } | null>(null);
  const captureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const base = baseCards.find((c) => c.id === activeCard.id) || activeCard;
    const url = buildCardShareUrl(base, activeCard, true);
    QRCode.toDataURL(url, {
      width: 280,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: { dark: '#2B1B0E', light: '#FFFFFF' },
    })
      .then(setPreviewQr)
      .catch(() => setPreviewQr(''));
  }, [isOpen, activeCard, baseCards]);

  if (!isOpen) return null;

  const waitFrame = () =>
    new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, 70)));
    });

  const handleExportPdf = async (scope: 'single' | 'all') => {
    const cardsToExport = scope === 'single' ? [activeCard] : effectiveCards;
    setPdfProgress({
      active: true,
      current: 0,
      total: cardsToExport.length,
      label: scope === 'single' ? `Đang xuất PDF thẻ #${activeCard.id}...` : 'Đang xuất PDF cả 30 thẻ A4...',
    });

    try {
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      for (let i = 0; i < cardsToExport.length; i++) {
        const card = cardsToExport[i];
        const base = baseCards.find((b) => b.id === card.id) || card;
        const shareUrl = buildCardShareUrl(base, card, true);
        const qr = await QRCode.toDataURL(shareUrl, {
          width: 300,
          margin: 2,
          errorCorrectionLevel: 'M',
          color: { dark: '#2B1B0E', light: '#FFFFFF' },
        });

        setCaptureCard({ card, qr });
        setPdfProgress({
          active: true,
          current: i + 1,
          total: cardsToExport.length,
          label: `Đang tạo trang ${i + 1}/${cardsToExport.length} (Thẻ #${card.id})...`,
        });

        await waitFrame();

        if (captureRef.current) {
          const canvas = await html2canvas(captureRef.current, {
            scale: 1.8,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#FFFFFF',
            logging: false,
          });
          const imgData = canvas.toDataURL('image/jpeg', 0.92);
          if (i > 0) pdf.addPage('a4', 'landscape');
          pdf.addImage(imgData, 'JPEG', 0, 0, 297, 210);
        }
      }

      const filename =
        scope === 'single'
          ? `tri-dia-the-${activeCard.id}-A4.pdf`
          : `tri-dia-bo-30-the-ktxh-viet-nam-A4.pdf`;
      pdf.save(filename);
    } catch (err) {
      console.error('PDF export error:', err);
    } finally {
      setCaptureCard(null);
      setPdfProgress({ active: false, current: 0, total: 0, label: '' });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/55 p-4 backdrop-blur-[2px]"
    >
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-amber-200 bg-[#FFFDF9] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-200/80 bg-amber-50/75 px-6 py-4">
          <div>
            <h2 id="print-modal-title" className="font-display text-lg font-bold text-[#2B1B0E]">
              In &amp; Xuất PDF khổ A4 ngang (2 mặt gập đôi)
            </h2>
            <p className="text-xs text-[#6B4A2D]">
              Trái là mặt trước, phải là mặt sau chứa mã QR cùng 4 biểu tượng góc, ở giữa có đường nét đứt cắt gập đôi.
            </p>
          </div>
          <button
            type="button"
            disabled={pdfProgress.active}
            onClick={onClose}
            aria-label="Đóng cửa sổ in và xuất PDF"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-amber-900/75 transition-colors hover:bg-amber-100 hover:text-[#2B1B0E] disabled:opacity-40"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="deck-scroll flex-1 overflow-y-auto px-6 py-5">
          {/* Live A4 Landscape Preview */}
          <div className="mb-2 flex items-center justify-between text-xs text-[#6B4A2D]">
            <span className="font-semibold text-[#2B1B0E]">
              Xem trước bản in A4 ngang — Thẻ #{activeCard.id}
            </span>
            <span>Khổ chuẩn 297 × 210 mm · Giữ nguyên màu nền &amp; họa tiết</span>
          </div>

          <PrintSheet card={activeCard} qrDataUrl={previewQr} mode="preview" />

          {/* Progress Banner */}
          {pdfProgress.active && (
            <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3">
              <div className="flex items-center justify-between text-xs font-semibold text-amber-950">
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-orange-600" />
                  {pdfProgress.label}
                </span>
                <span className="font-mono-num">
                  {pdfProgress.current}/{pdfProgress.total}
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-amber-200">
                <div
                  className="h-full bg-orange-600 transition-all duration-200"
                  style={{
                    width: `${
                      pdfProgress.total > 0
                        ? Math.round((pdfProgress.current / pdfProgress.total) * 100)
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          )}

          {/* Action Grid */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Option 1: Print directly (crisp vector) */}
            <div className="rounded-xl border border-amber-200 bg-white p-4">
              <h3 className="font-display text-sm font-bold text-[#2B1B0E]">
                In trực tiếp / Lưu PDF từ trình duyệt (Sắc nét nhất)
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#6B4A2D]">
                Giữ nguyên độ nét vector cho chữ tiếng Việt, họa tiết chìm và mã QR. Chọn khổ ngang (Landscape) và bật &ldquo;Đồ họa nền&rdquo; khi in.
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={pdfProgress.active}
                  onClick={() => onTriggerBrowserPrint('single')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-700 disabled:opacity-50 whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" />
                  In thẻ #{activeCard.id}
                </button>
                <button
                  type="button"
                  disabled={pdfProgress.active}
                  onClick={() => onTriggerBrowserPrint('all')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-orange-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-orange-900 transition-colors hover:bg-amber-100 disabled:opacity-50 whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" />
                  In cả 30 thẻ
                </button>
              </div>
            </div>

            {/* Option 2: Direct PDF File Download */}
            <div className="rounded-xl border border-amber-200 bg-white p-4">
              <h3 className="font-display text-sm font-bold text-[#2B1B0E]">
                Tải tệp PDF tự động (.pdf)
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#6B4A2D]">
                Tự động đóng gói từng thẻ thành trang A4 ngang hoàn chỉnh để mang ra tiệm in màu hoặc chia sẻ qua Zalo, Email.
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={pdfProgress.active}
                  onClick={() => handleExportPdf('single')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#2B1B0E] transition-colors hover:bg-amber-50 disabled:opacity-50 whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5 text-orange-600" />
                  Tải PDF thẻ #{activeCard.id}
                </button>
                <button
                  type="button"
                  disabled={pdfProgress.active}
                  onClick={() => handleExportPdf('all')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#2B1B0E] transition-colors hover:bg-amber-50 disabled:opacity-50 whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5 text-orange-600" />
                  Tải PDF cả 30 thẻ
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Offscreen DOM node strictly for html2canvas PDF rendering */}
      {captureCard && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: '-9999px',
            top: 0,
            zIndex: -1,
            pointerEvents: 'none',
          }}
        >
          <div ref={captureRef}>
            <PrintSheet
              card={captureCard.card}
              qrDataUrl={captureCard.qr}
              mode="pdf-capture"
            />
          </div>
        </div>
      )}
    </div>
  );
};
