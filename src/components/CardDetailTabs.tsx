import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Link2,
  PlayCircle,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react';
import { FlashCard } from '../types/flashcard';
import { parseVideoUrl } from '../utils/urlState';

export type DetailTabId = 'knowledge' | 'video' | 'quiz';

interface CardDetailTabsProps {
  card: FlashCard;
  onUpdateVideoUrl: (newUrl: string) => void;
  isQrMode?: boolean;
}

export const CardDetailTabs: React.FC<CardDetailTabsProps> = ({
  card,
  onUpdateVideoUrl,
  isQrMode = false,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTabId>('knowledge');
  const [videoDraft, setVideoDraft] = useState(card.videoUrl);
  const [videoFeedback, setVideoFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Quiz state keyed by question index
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  // Sync draft & reset quiz selections when switching cards
  useEffect(() => {
    setVideoDraft(card.videoUrl);
    setVideoFeedback(null);
    setSelectedAnswers({});
  }, [card.id, card.videoUrl]);

  const parsedVideo = parseVideoUrl(card.videoUrl);

  const handleSaveVideo = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = videoDraft.trim();
    if (!trimmed) {
      onUpdateVideoUrl('');
      setVideoFeedback({ type: 'ok', text: 'Đã gỡ liên kết video và cập nhật lại mã QR.' });
      return;
    }

    const parsed = parseVideoUrl(trimmed);
    if (!parsed || parsed.provider === 'invalid') {
      setVideoFeedback({
        type: 'err',
        text: 'Liên kết chưa đúng định dạng YouTube hoặc Google Drive. Vui lòng kiểm tra lại.',
      });
      return;
    }

    onUpdateVideoUrl(trimmed);
    setVideoFeedback({
      type: 'ok',
      text: 'Đã gắn video mới vào thẻ và tự động cập nhật mã QR!',
    });
  };

  const handleClearVideo = () => {
    setVideoDraft('');
    onUpdateVideoUrl('');
    setVideoFeedback({ type: 'ok', text: 'Đã xóa liên kết video khỏi thẻ này.' });
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = card.quiz.reduce((acc, q, idx) => {
    return acc + (selectedAnswers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <section className="flex flex-col rounded-2xl border border-amber-200/80 bg-white">
      {/* Segmented Tab Controls */}
      <div className="border-b border-amber-100 p-3 sm:px-5">
        <div
          role="tablist"
          aria-label="Chi tiết nội dung thẻ"
          className="grid grid-cols-3 gap-1 rounded-xl bg-amber-50/90 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'knowledge'}
            onClick={() => setActiveTab('knowledge')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-orange-600 sm:text-sm ${
              activeTab === 'knowledge'
                ? 'bg-white text-[#2B1B0E] shadow-xs'
                : 'text-amber-900/75 hover:text-[#2B1B0E]'
            }`}
          >
            <BookOpen className="h-4 w-4 text-orange-600 shrink-0" />
            <span>Kiến thức</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'video'}
            onClick={() => setActiveTab('video')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-orange-600 sm:text-sm ${
              activeTab === 'video'
                ? 'bg-white text-[#2B1B0E] shadow-xs'
                : 'text-amber-900/75 hover:text-[#2B1B0E]'
            }`}
          >
            <PlayCircle className="h-4 w-4 text-orange-600 shrink-0" />
            <span>Video minh họa</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'quiz'}
            onClick={() => setActiveTab('quiz')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-orange-600 sm:text-sm ${
              activeTab === 'quiz'
                ? 'bg-white text-[#2B1B0E] shadow-xs'
                : 'text-amber-900/75 hover:text-[#2B1B0E]'
            }`}
          >
            <HelpCircle className="h-4 w-4 text-orange-600 shrink-0" />
            <span>Trắc nghiệm ({card.quiz.length})</span>
          </button>
        </div>
      </div>

      {/* Tab Content Panel */}
      <div className="p-5 sm:p-6">
        {/* ==================== TAB 1: KIẾN THỨC ==================== */}
        {activeTab === 'knowledge' && (
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-amber-100">
              <h3 className="font-display text-lg font-bold text-[#2B1B0E]">
                4 khía cạnh trọng tâm
              </h3>
              <span className="text-xs text-amber-900/65">
                Thẻ #{card.id} · {card.region}
              </span>
            </div>

            <div className="mt-4 divide-y divide-amber-100">
              {card.knowledge.map((item, index) => (
                <div key={index} className="flex gap-4 py-4 first:pt-1 last:pb-1">
                  <div className="font-mono-num flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-xs font-bold text-orange-800">
                    0{index + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-[15px] font-semibold text-[#2B1B0E]">
                      {item.label}
                    </h4>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-[#4A321F]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB 2: VIDEO MINH HỌA ==================== */}
        {activeTab === 'video' && (
          <div className="space-y-5">
            {parsedVideo && parsedVideo.provider !== 'invalid' ? (
              <div>
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-amber-200 bg-stone-950">
                  <iframe
                    src={parsedVideo.embedUrl}
                    title={`Video minh họa: ${card.title}`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900/75">
                  <span>
                    Nguồn nhúng trực tiếp:{' '}
                    <strong className="font-semibold text-[#2B1B0E]">
                      {parsedVideo.provider === 'youtube' ? 'YouTube' : 'Google Drive'}
                    </strong>
                  </span>
                  <a
                    href={card.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-orange-700 hover:underline"
                  >
                    Mở liên kết gốc
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-amber-300 bg-amber-50/55 px-6 py-10 text-center">
                <PlayCircle className="h-10 w-10 text-orange-500/80" />
                <h4 className="mt-3 font-display text-base font-semibold text-[#2B1B0E]">
                  Chưa gắn video cho thẻ #{card.id}
                </h4>
                <p className="mt-1 max-w-md text-xs leading-relaxed text-[#5C3D22]">
                  {isQrMode
                    ? 'Giáo viên chưa đính kèm liên kết video cho thẻ này. Bạn có thể chuyển sang tab Kiến thức hoặc Trắc nghiệm.'
                    : 'Dán liên kết YouTube hoặc Google Drive vào ô bên dưới để nhúng phát trực tiếp. Mã QR sẽ tự động cập nhật để học sinh quét xem ngay.'}
                </p>
              </div>
            )}

            {/* Quick Teacher Video URL Form */}
            {!isQrMode && (
              <form
                onSubmit={handleSaveVideo}
                className="rounded-xl border border-amber-200/80 bg-amber-50/45 p-4"
              >
                <label
                  htmlFor="quick-video-url"
                  className="block text-xs font-bold text-[#2B1B0E]"
                >
                  Cập nhật liên kết YouTube hoặc Google Drive (không tải tệp nặng)
                </label>
                <p className="mt-0.5 text-xs text-[#6B4A2D]">
                  Hỗ trợ youtube.com/watch?v=..., youtu.be/..., youtube.com/shorts/... và drive.google.com/file/d/...
                </p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <div className="relative flex-1">
                    <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-700/70" />
                    <input
                      id="quick-video-url"
                      type="url"
                      value={videoDraft}
                      onChange={(e) => {
                        setVideoDraft(e.target.value);
                        setVideoFeedback(null);
                      }}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="w-full rounded-lg border border-amber-300 bg-white py-2 pl-9 pr-3 text-sm text-[#2B1B0E] placeholder:text-amber-900/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                    />
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="submit"
                      className="rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-700 whitespace-nowrap"
                    >
                      Lưu &amp; cập nhật QR
                    </button>
                    {card.videoUrl && (
                      <button
                        type="button"
                        onClick={handleClearVideo}
                        title="Gỡ video khỏi thẻ"
                        className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-50 whitespace-nowrap"
                      >
                        <Trash2 className="h-3.5 w-3.5 text-red-600" />
                        Gỡ
                      </button>
                    )}
                  </div>
                </div>
                {videoFeedback && (
                  <p
                    className={`mt-2.5 flex items-center gap-1.5 text-xs font-medium ${
                      videoFeedback.type === 'ok' ? 'text-emerald-800' : 'text-red-700'
                    }`}
                  >
                    {videoFeedback.type === 'ok' ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>{videoFeedback.text}</span>
                  </p>
                )}
              </form>
            )}
          </div>
        )}

        {/* ==================== TAB 3: TRẮC NGHIỆM ==================== */}
        {activeTab === 'quiz' && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-amber-100">
              <div>
                <h3 className="font-display text-lg font-bold text-[#2B1B0E]">
                  Kiểm tra nhanh kiến thức
                </h3>
                <p className="text-xs text-[#6B4A2D]">
                  Chọn đáp án đúng để xem kết quả và giải thích ngay lập tức.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono-num text-sm font-bold text-orange-800">
                  Đúng: {correctCount}/{card.quiz.length}
                </span>
                {answeredCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedAnswers({})}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-950 transition-colors hover:bg-amber-50 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-orange-600" />
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-6">
              {card.quiz.map((q, qIdx) => {
                const chosen = selectedAnswers[qIdx];
                const isAnswered = chosen !== undefined;
                const isRight = chosen === q.correctIndex;
                const letters = ['A', 'B', 'C', 'D'];

                return (
                  <div
                    key={qIdx}
                    className="border-b border-amber-100 pb-6 last:border-b-0 last:pb-0"
                  >
                    <p className="font-display text-[15px] font-semibold leading-snug text-[#2B1B0E]">
                      <span className="font-mono-num mr-1.5 text-orange-700">
                        Câu {qIdx + 1}.
                      </span>
                      {q.question}
                    </p>

                    <div className="mt-3 grid grid-cols-1 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = chosen === optIdx;
                        const isCorrectOption = optIdx === q.correctIndex;

                        let btnClasses =
                          'border-amber-200/90 bg-white text-[#3B2412] hover:border-orange-400 hover:bg-amber-50/60';
                        if (isAnswered) {
                          if (isCorrectOption) {
                            btnClasses =
                              'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                          } else if (isSelected && !isCorrectOption) {
                            btnClasses =
                              'border-red-400 bg-red-50 text-red-950';
                          } else {
                            btnClasses =
                              'border-amber-100 bg-amber-50/25 text-amber-900/55';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() =>
                              setSelectedAnswers((prev) => ({
                                ...prev,
                                [qIdx]: optIdx,
                              }))
                            }
                            className={`flex items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${btnClasses}`}
                          >
                            <span className="font-mono-num mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-current/25 text-xs font-bold">
                              {letters[optIdx]}
                            </span>
                            <span className="flex-1 leading-snug">{opt}</span>
                            {isAnswered && isCorrectOption && (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                            )}
                            {isAnswered && isSelected && !isCorrectOption && (
                              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        className={`mt-3 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                          isRight
                            ? 'border-emerald-200 bg-emerald-50/75 text-emerald-950'
                            : 'border-amber-300 bg-amber-50/90 text-[#3B2412]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 font-bold">
                          {isRight ? (
                            <>
                              <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                              <span>Chính xác!</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="h-4 w-4 text-red-600" />
                              <span>
                                Chưa chính xác — Đáp án đúng là {letters[q.correctIndex]}.
                              </span>
                            </>
                          )}
                        </div>
                        <p className="mt-1">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
