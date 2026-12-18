import React, { useState, useEffect } from 'react';
import { RotateCcw, Save, X } from 'lucide-react';
import { CardOverride, FlashCard } from '../types/flashcard';
import { isSafeImageUrl, parseVideoUrl } from '../utils/urlState';
import { CardMediaImage } from './CardDecorations';

interface EditCardModalProps {
  isOpen: boolean;
  baseCard: FlashCard;
  currentCard: FlashCard;
  hasOverride: boolean;
  onClose: () => void;
  onSave: (override: CardOverride) => void;
  onReset: () => void;
}

export const EditCardModal: React.FC<EditCardModalProps> = ({
  isOpen,
  baseCard,
  currentCard,
  hasOverride,
  onClose,
  onSave,
  onReset,
}) => {
  const [title, setTitle] = useState(currentCard.title);
  const [region, setRegion] = useState(currentCard.region);
  const [shortDesc, setShortDesc] = useState(currentCard.shortDesc);
  const [keyTakeaway, setKeyTakeaway] = useState(currentCard.keyTakeaway);
  const [image, setImage] = useState(currentCard.image);
  const [videoUrl, setVideoUrl] = useState(currentCard.videoUrl);
  const [knowledge, setKnowledge] = useState(
    currentCard.knowledge.map((k) => ({ ...k }))
  );
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTitle(currentCard.title);
      setRegion(currentCard.region);
      setShortDesc(currentCard.shortDesc);
      setKeyTakeaway(currentCard.keyTakeaway);
      setImage(currentCard.image);
      setVideoUrl(currentCard.videoUrl);
      setKnowledge(currentCard.knowledge.map((k) => ({ ...k })));
      setErrorMsg('');
    }
  }, [isOpen, currentCard]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanImg = image.trim();
    if (cleanImg && !isSafeImageUrl(cleanImg)) {
      setErrorMsg('Đường dẫn ảnh phải bắt đầu bằng https:// hoặc http://.');
      return;
    }

    const cleanVideo = videoUrl.trim();
    if (cleanVideo) {
      const parsed = parseVideoUrl(cleanVideo);
      if (!parsed || parsed.provider === 'invalid') {
        setErrorMsg('Liên kết video chỉ hỗ trợ YouTube hoặc Google Drive hợp lệ.');
        return;
      }
    }

    onSave({
      title: title.trim() || baseCard.title,
      region: region.trim() || baseCard.region,
      shortDesc: shortDesc.trim() || baseCard.shortDesc,
      keyTakeaway: keyTakeaway.trim() || baseCard.keyTakeaway,
      image: cleanImg || baseCard.image,
      videoUrl: cleanVideo,
      knowledge: knowledge as FlashCard['knowledge'],
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/55 p-4 backdrop-blur-[2px]"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-amber-200 bg-[#FFFDF9] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-200/80 bg-amber-50/70 px-6 py-4">
          <div>
            <h2 id="edit-modal-title" className="font-display text-lg font-bold text-[#2B1B0E]">
              Chỉnh sửa thẻ #{currentCard.id}
            </h2>
            <p className="text-xs text-[#6B4A2D]">
              Mọi thay đổi được lưu cục bộ và tự động mã hóa vào mã QR mới.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ chỉnh sửa"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-amber-900/75 transition-colors hover:bg-amber-100 hover:text-[#2B1B0E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="deck-scroll flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {errorMsg && (
            <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-800">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-[#2B1B0E]">
                Tên thẻ
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="mt-1.5 w-full rounded-lg border border-amber-300 bg-white px-3 py-2 text-sm text-[#2B1B0E] focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2B1B0E]">
                Phạm vi / Vùng miền
              </label>
              <input
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                required
                className="mt-1.5 w-full rounded-lg border border-amber-300 bg-white px-3 py-2 text-sm text-[#2B1B0E] focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2B1B0E]">
              Mô tả ngắn (mặt trước)
            </label>
            <textarea
              rows={2}
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-amber-300 bg-white px-3 py-2 text-sm text-[#2B1B0E] focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2B1B0E]">
              Ghi nhớ trọng tâm (1 câu ngắn)
            </label>
            <textarea
              rows={2}
              value={keyTakeaway}
              onChange={(e) => setKeyTakeaway(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-amber-300 bg-white px-3 py-2 text-sm text-[#2B1B0E] focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            />
          </div>

          {/* Image & Video URLs */}
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-amber-200/80 bg-amber-50/40 p-4 sm:grid-cols-5">
            <div className="space-y-3 sm:col-span-3">
              <div>
                <label className="block text-xs font-bold text-[#2B1B0E]">
                  URL hình ảnh minh họa
                </label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://..."
                  className="mt-1 w-full rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs text-[#2B1B0E] focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2B1B0E]">
                  Liên kết Video (YouTube hoặc Google Drive)
                </label>
                <input
                  type="text"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="mt-1 w-full rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs text-[#2B1B0E] focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <div className="text-xs font-bold text-[#2B1B0E]">Xem trước ảnh</div>
              <div className="mt-1 overflow-hidden rounded-lg border border-amber-200">
                <CardMediaImage
                  src={image}
                  alt={title}
                  title={title}
                  className="h-28 w-full"
                />
              </div>
            </div>
          </div>

          {/* 4 Knowledge Points */}
          <div>
            <div className="text-xs font-bold text-[#2B1B0E]">
              4 khía cạnh kiến thức trọng tâm
            </div>
            <div className="mt-2 space-y-3">
              {knowledge.map((kp, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-amber-200/75 bg-white p-3"
                >
                  <input
                    type="text"
                    value={kp.label}
                    onChange={(e) => {
                      const next = [...knowledge];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setKnowledge(next);
                    }}
                    placeholder={`Tiêu đề mục ${idx + 1}`}
                    className="w-full border-b border-amber-100 pb-1.5 text-xs font-bold text-[#2B1B0E] focus:border-orange-500 focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={kp.detail}
                    onChange={(e) => {
                      const next = [...knowledge];
                      next[idx] = { ...next[idx], detail: e.target.value };
                      setKnowledge(next);
                    }}
                    placeholder={`Nội dung chi tiết mục ${idx + 1}`}
                    className="mt-2 w-full text-xs leading-relaxed text-[#4A321F] focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-amber-200/80 pt-4">
            {hasOverride ? (
              <button
                type="button"
                onClick={() => {
                  onReset();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-xs font-semibold text-amber-950 transition-colors hover:bg-amber-50 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5 text-orange-600" />
                Khôi phục mặc định
              </button>
            ) : (
              <span className="text-xs text-amber-900/60">Đang dùng nội dung chuẩn mặc định</span>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-amber-300 bg-white px-4 py-2 text-xs font-semibold text-amber-950 transition-colors hover:bg-amber-50 whitespace-nowrap"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-700 whitespace-nowrap"
              >
                <Save className="h-3.5 w-3.5" />
                Lưu &amp; sinh lại QR
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
