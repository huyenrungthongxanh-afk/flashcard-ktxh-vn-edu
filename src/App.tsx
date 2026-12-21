import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Edit3,
  Grid,
  Layers,
  Printer,
  QrCode,
  Search,
  Video,
} from 'lucide-react';
import { CATEGORIES, INITIAL_FLASHCARDS, TOPIC_NAME } from './data/flashcards';
import { CardOverride, CategoryId, FlashCard, OverridesMap } from './types/flashcard';
import {
  buildCardShareUrl,
  loadLocalOverrides,
  mergeCardWithOverride,
  parseVideoUrl,
  readInitialUrlState,
  saveLocalOverrides,
} from './utils/urlState';
import { downloadStandaloneHtml } from './utils/singleFileHtmlExport';
import { FlashCard3D } from './components/FlashCard3D';
import { CardDetailTabs } from './components/CardDetailTabs';
import { EditCardModal } from './components/EditCardModal';
import { PrintExportModal } from './components/PrintExportModal';
import { PrintSheet } from './components/PrintSheet';
import { CARD_BRAND_LABEL, CardMediaImage } from './components/CardDecorations';

type ViewMode = 'studio' | 'grid';

export default function App() {
  const initialUrl = useMemo(() => readInitialUrlState(), []);

  const [overrides, setOverrides] = useState<OverridesMap>(() => {
    const local = loadLocalOverrides();
    if (initialUrl.cardId && initialUrl.urlOverride) {
      return {
        ...local,
        [initialUrl.cardId]: {
          ...(local[initialUrl.cardId] || {}),
          ...initialUrl.urlOverride,
        },
      };
    }
    return local;
  });

  const [selectedId, setSelectedId] = useState<string>(() => {
    if (initialUrl.cardId && INITIAL_FLASHCARDS.some((c) => c.id === initialUrl.cardId)) {
      return initialUrl.cardId;
    }
    return '01';
  });

  const [isQrMode, setIsQrMode] = useState<boolean>(initialUrl.isQrMode);
  const [viewMode, setViewMode] = useState<ViewMode>('studio');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const [isEditOpen, setIsEditOpen] = useState<boolean>(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string>('');

  // Print sheets rendered strictly for browser @media print
  const [printBatch, setPrintBatch] = useState<Array<{ card: FlashCard; qr: string }>>([]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? '' : prev));
    }, 2800);
  };

  // Merge base 30 cards with teacher overrides
  const effectiveCards = useMemo<FlashCard[]>(() => {
    return INITIAL_FLASHCARDS.map((base) => mergeCardWithOverride(base, overrides[base.id]));
  }, [overrides]);

  const activeBaseCard = useMemo(
    () => INITIAL_FLASHCARDS.find((c) => c.id === selectedId) || INITIAL_FLASHCARDS[0],
    [selectedId]
  );

  const activeCard = useMemo(
    () => effectiveCards.find((c) => c.id === selectedId) || effectiveCards[0],
    [effectiveCards, selectedId]
  );

  const activeShareUrl = useMemo(
    () => buildCardShareUrl(activeBaseCard, activeCard, true),
    [activeBaseCard, activeCard]
  );

  // Filtered deck for sidebar & overview grid
  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return effectiveCards.filter((card) => {
      const catMatch = activeCategory === 'all' || card.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        card.id.includes(q) ||
        card.title.toLowerCase().includes(q) ||
        card.region.toLowerCase().includes(q) ||
        card.shortDesc.toLowerCase().includes(q) ||
        card.keyTakeaway.toLowerCase().includes(q)
      );
    });
  }, [effectiveCards, activeCategory, searchQuery]);

  // Keep root URL clean in teacher mode so refresh stays in full 30-card view,
  // while QR single-card mode preserves ?card=XX.
  useEffect(() => {
    try {
      if (isQrMode) {
        const desired = `?card=${activeCard.id}`;
        if (window.location.search !== desired) {
          window.history.replaceState(null, '', desired);
        }
      } else if (window.location.search) {
        window.history.replaceState(null, '', window.location.pathname || '/');
      }
    } catch {
      // Ignore history restrictions in sandboxed iframes
    }
  }, [activeCard.id, isQrMode]);

  // Keyboard shortcuts (Left/Right arrows to change card)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isEditOpen || isPrintModalOpen || isQrMode) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const idx = effectiveCards.findIndex((c) => c.id === selectedId);
      if (e.key === 'ArrowRight' && idx < effectiveCards.length - 1) {
        setSelectedId(effectiveCards[idx + 1].id);
        setIsFlipped(false);
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        setSelectedId(effectiveCards[idx - 1].id);
        setIsFlipped(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [effectiveCards, selectedId, isEditOpen, isPrintModalOpen, isQrMode]);

  const handleSelectCard = (id: string) => {
    setSelectedId(id);
    setIsFlipped(false);
    setViewMode('studio');
  };

  const handleStepCard = (delta: number) => {
    const idx = effectiveCards.findIndex((c) => c.id === selectedId);
    const nextIdx = Math.min(Math.max(idx + delta, 0), effectiveCards.length - 1);
    if (nextIdx !== idx) {
      setSelectedId(effectiveCards[nextIdx].id);
      setIsFlipped(false);
    }
  };

  const handleSaveCardOverride = (cardId: string, patch: CardOverride) => {
    setOverrides((prev) => {
      const next: OverridesMap = {
        ...prev,
        [cardId]: {
          ...(prev[cardId] || {}),
          ...patch,
        },
      };
      saveLocalOverrides(next);
      return next;
    });
    showToast(`Đã lưu thẻ #${cardId} và cập nhật lại mã QR.`);
  };

  const handleResetCard = (cardId: string) => {
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[cardId];
      saveLocalOverrides(next);
      return next;
    });
    showToast(`Đã khôi phục nội dung mặc định cho thẻ #${cardId}.`);
  };

  const handleTriggerBrowserPrint = async (scope: 'single' | 'all') => {
    const cards = scope === 'single' ? [activeCard] : effectiveCards;
    const generated = await Promise.all(
      cards.map(async (card) => {
        const base = INITIAL_FLASHCARDS.find((b) => b.id === card.id) || card;
        const url = buildCardShareUrl(base, card, true);
        const qr = await QRCode.toDataURL(url, {
          width: 300,
          margin: 2,
          errorCorrectionLevel: 'M',
          color: { dark: '#2B1B0E', light: '#FFFFFF' },
        });
        return { card, qr };
      })
    );
    setPrintBatch(generated);
    setIsPrintModalOpen(false);
    window.setTimeout(() => {
      window.print();
    }, 180);
  };

  const handleDownloadSingleHtml = () => {
    downloadStandaloneHtml(effectiveCards);
    showToast('Đã tải tệp HTML đơn hoàn chỉnh (chạy ngay không cần máy chủ).');
  };

  const currentIdx = effectiveCards.findIndex((c) => c.id === selectedId);
  const videoCount = effectiveCards.filter((c) => Boolean(parseVideoUrl(c.videoUrl)?.embedUrl)).length;

  return (
    <>
      <div className="no-print min-h-screen bg-[#FFFDF9] text-[#2B1B0E] flex flex-col">
        {/* ================= TOP NAVIGATION BAR (Hidden in ?view=qr mode) ================= */}
        {!isQrMode ? (
          <header className="sticky top-0 z-30 border-b border-amber-200/80 bg-[#FFFDF9]/95 backdrop-blur-xs">
            <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
              {/* Zone 1: Single text element wordmark */}
              <button
                type="button"
                onClick={() => setViewMode('studio')}
                className="font-display text-xl font-extrabold tracking-tight text-[#2B1B0E] whitespace-nowrap shrink-0 hover:text-orange-700 transition-colors"
              >
                Trí Địa
              </button>

              {/* Zone 2: Clean single-line text navigation links */}
              <nav
                aria-label="Điều hướng chính"
                className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C3D22]"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('studio')}
                  className={`transition-colors whitespace-nowrap shrink-0 pb-0.5 ${
                    viewMode === 'studio'
                      ? 'text-[#2B1B0E] font-semibold border-b-2 border-orange-600'
                      : 'hover:text-[#2B1B0E]'
                  }`}
                >
                  Học theo thẻ
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`transition-colors whitespace-nowrap shrink-0 pb-0.5 ${
                    viewMode === 'grid'
                      ? 'text-[#2B1B0E] font-semibold border-b-2 border-orange-600'
                      : 'hover:text-[#2B1B0E]'
                  }`}
                >
                  Danh sách 30 thẻ
                </button>
                <button
                  type="button"
                  onClick={() => setIsQrMode(true)}
                  className="hover:text-[#2B1B0E] transition-colors whitespace-nowrap shrink-0 pb-0.5"
                >
                  Chế độ quét QR
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSingleHtml}
                  className="hover:text-[#2B1B0E] transition-colors whitespace-nowrap shrink-0 pb-0.5"
                >
                  Tải HTML đơn
                </button>
              </nav>

              {/* Zone 3: 1 primary CTA */}
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsPrintModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 whitespace-nowrap shrink-0"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>In / Xuất PDF</span>
                </button>
              </div>
            </div>
          </header>
        ) : (
          /* Minimal clean banner strictly in QR scan standalone mode */
          <div className="border-b border-amber-200 bg-amber-50/70 px-4 py-2.5 text-center">
            <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
              <span className="truncate text-[11px] font-bold tracking-wider text-amber-950">
                {CARD_BRAND_LABEL}
              </span>
              <span className="font-mono-num shrink-0 text-xs font-bold text-orange-700">
                Thẻ #{activeCard.id}
              </span>
            </div>
          </div>
        )}

        {/* ================= MAIN WORKSPACE ================= */}
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {/* Mobile quick view links (non-sticky so mobile sticky stays well below 15%) */}
          {!isQrMode && (
            <div className="mb-5 flex flex-wrap items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => setViewMode('studio')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  viewMode === 'studio'
                    ? 'bg-orange-600 text-white'
                    : 'border border-amber-200 bg-white text-amber-950'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                Học theo thẻ
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  viewMode === 'grid'
                    ? 'bg-orange-600 text-white'
                    : 'border border-amber-200 bg-white text-amber-950'
                }`}
              >
                <Grid className="h-3.5 w-3.5" />
                30 thẻ
              </button>
              <button
                type="button"
                onClick={() => setIsQrMode(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-white px-3 py-1.5 text-xs font-semibold text-amber-950"
              >
                <QrCode className="h-3.5 w-3.5 text-orange-600" />
                Chế độ QR
              </button>
              <button
                type="button"
                onClick={handleDownloadSingleHtml}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-white px-3 py-1.5 text-xs font-semibold text-amber-950"
              >
                <Download className="h-3.5 w-3.5 text-orange-600" />
                Tải HTML
              </button>
            </div>
          )}

          {/* Subject Header Strip (Hidden in ?view=qr mode) */}
          {!isQrMode && (
            <div className="mb-6 flex flex-col gap-3 border-b border-amber-200/75 pb-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="font-display text-2xl font-bold tracking-tight text-[#2B1B0E] sm:text-3xl [text-wrap:balance]">
                  {TOPIC_NAME}
                </h1>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B4A2D]">
                  <span className="font-mono-num font-semibold text-orange-800">30 thẻ học tập</span>
                  <span aria-hidden="true">·</span>
                  <span>Lật 3D hai mặt</span>
                  <span aria-hidden="true">·</span>
                  <span>Mã QR không cần máy chủ</span>
                  {videoCount > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num font-medium text-amber-900">
                        {videoCount} thẻ đã gắn video
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Active card quick toolbar */}
              {viewMode === 'studio' && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50/85 px-3.5 py-2 text-xs font-semibold text-amber-950 transition-colors hover:bg-amber-100 whitespace-nowrap"
                  >
                    <Edit3 className="h-3.5 w-3.5 text-orange-600" />
                    Sửa nội dung &amp; Ảnh/Video
                  </button>

                  <div className="inline-flex items-center rounded-lg border border-amber-200 bg-white p-0.5">
                    <button
                      type="button"
                      disabled={currentIdx <= 0}
                      onClick={() => handleStepCard(-1)}
                      aria-label="Thẻ trước"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#2B1B0E] transition-colors hover:bg-amber-50 disabled:opacity-35"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <span className="font-mono-num px-2.5 text-xs font-bold text-[#2B1B0E]">
                      #{activeCard.id} / 30
                    </span>
                    <button
                      type="button"
                      disabled={currentIdx >= effectiveCards.length - 1}
                      onClick={() => handleStepCard(1)}
                      aria-label="Thẻ tiếp theo"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#2B1B0E] transition-colors hover:bg-amber-50 disabled:opacity-35"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= MODE A: STANDALONE QR SCAN VIEW OR STUDIO VIEW ================= */}
          {isQrMode || viewMode === 'studio' ? (
            <div
              className={
                isQrMode
                  ? 'mx-auto grid max-w-5xl grid-cols-1 items-start gap-7 lg:grid-cols-12'
                  : 'grid grid-cols-1 items-start gap-6 lg:grid-cols-12'
              }
            >
              {/* Sidebar Deck List (Hidden in ?view=qr mode) */}
              {!isQrMode && (
                <aside className="lg:col-span-3 flex flex-col gap-3 rounded-2xl border border-amber-200/80 bg-white p-4">
                  {/* Search Input */}
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-800/55" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Tìm theo tên, vùng, số thẻ..."
                      className="w-full rounded-xl border border-amber-200 bg-[#FFFDF9] py-2 pl-9 pr-3 text-sm text-[#2B1B0E] placeholder:text-amber-900/45 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                    />
                  </div>

                  {/* Category Filter Controls */}
                  <div className="flex flex-wrap gap-1">
                    {CATEGORIES.map((cat) => {
                      const active = activeCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setActiveCategory(cat.id)}
                          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-orange-600 text-white'
                              : 'bg-amber-50/90 text-amber-950 hover:bg-amber-100'
                          }`}
                        >
                          {cat.shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  {/* Scrollable 30-Card Index */}
                  <div className="deck-scroll max-h-[340px] space-y-1 overflow-y-auto pr-1 lg:max-h-[550px]">
                    {filteredCards.length === 0 ? (
                      <div className="py-8 text-center text-xs text-amber-900/65">
                        Không tìm thấy thẻ phù hợp.
                      </div>
                    ) : (
                      filteredCards.map((card) => {
                        const isSelected = card.id === selectedId;
                        const hasVid = Boolean(parseVideoUrl(card.videoUrl)?.embedUrl);
                        const isEdited = Boolean(overrides[card.id]);

                        return (
                          <button
                            key={card.id}
                            type="button"
                            onClick={() => handleSelectCard(card.id)}
                            className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                              isSelected
                                ? 'border-orange-500 bg-amber-50/90'
                                : 'border-transparent hover:border-amber-200 hover:bg-amber-50/40'
                            }`}
                          >
                            <span
                              className={`font-mono-num mt-0.5 text-xs font-bold ${
                                isSelected ? 'text-orange-700' : 'text-amber-800/70'
                              }`}
                            >
                              #{card.id}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="text-[13px] font-semibold leading-snug text-[#2B1B0E] line-clamp-2">
                                {card.title}
                              </div>
                              {(hasVid || isEdited) && (
                                <div className="mt-0.5 flex items-center gap-2 text-[11px] text-amber-800/75">
                                  {hasVid && (
                                    <span className="inline-flex items-center gap-1 text-orange-700">
                                      <Video className="h-3 w-3" />
                                      Video
                                    </span>
                                  )}
                                  {isEdited && <span>Đã chỉnh sửa</span>}
                                </div>
                              )}
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>
                </aside>
              )}

              {/* Interactive Card & 3-Tab Detail Area */}
              <div
                className={
                  isQrMode
                    ? 'lg:col-span-12 grid grid-cols-1 items-start gap-7 lg:grid-cols-12'
                    : 'lg:col-span-9 grid grid-cols-1 items-start gap-6 xl:grid-cols-12'
                }
              >
                {/* 3D Flip Card Column */}
                <div className={isQrMode ? 'lg:col-span-5' : 'xl:col-span-5'}>
                  <FlashCard3D
                    card={activeCard}
                    shareUrl={activeShareUrl}
                    isFlipped={isFlipped}
                    onToggleFlip={() => setIsFlipped((prev) => !prev)}
                  />
                </div>

                {/* 3-Tab Knowledge / Video / Quiz Column */}
                <div className={isQrMode ? 'lg:col-span-7' : 'xl:col-span-7'}>
                  <CardDetailTabs
                    card={activeCard}
                    isQrMode={isQrMode}
                    onUpdateVideoUrl={(newUrl) =>
                      handleSaveCardOverride(activeCard.id, { videoUrl: newUrl })
                    }
                  />

                  {isQrMode && (
                    <div className="mt-5 flex items-center justify-between rounded-xl border border-amber-200/75 bg-amber-50/50 px-4 py-3 text-xs text-[#5C3D22]">
                      <span>Đang xem trực tiếp thẻ #{activeCard.id} qua mã QR.</span>
                      <button
                        type="button"
                        onClick={() => setIsQrMode(false)}
                        className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 font-semibold text-orange-700 transition-colors hover:bg-amber-50 whitespace-nowrap"
                      >
                        Xem tất cả 30 thẻ
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* ================= MODE B: ALL 30 CARDS EDITORIAL GRID ================= */
            <section className="space-y-5">
              {/* Filter Bar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((cat) => {
                    const active = activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveCategory(cat.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-orange-600 text-white'
                            : 'border border-amber-200 bg-white text-amber-950 hover:bg-amber-50'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-800/55" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Lọc nhanh trong 30 thẻ..."
                    className="w-full rounded-xl border border-amber-200 bg-white py-2 pl-9 pr-3 text-sm text-[#2B1B0E] placeholder:text-amber-900/45 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>
              </div>

              {/* 30-Card Grid */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCards.map((card) => {
                  const hasVid = Boolean(parseVideoUrl(card.videoUrl)?.embedUrl);
                  const catMeta = CATEGORIES.find((c) => c.id === card.category);
                  return (
                    <article
                      key={card.id}
                      onClick={() => handleSelectCard(card.id)}
                      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-amber-200/80 bg-white transition-all hover:border-orange-400 hover:shadow-md"
                    >
                      <div className="relative h-40 w-full overflow-hidden border-b border-amber-100">
                        <CardMediaImage
                          src={card.image}
                          alt={card.title}
                          title={card.title}
                          className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent px-4 pb-2.5 pt-8">
                          <div className="flex items-center justify-between text-xs text-amber-100">
                            <span className="font-mono-num font-bold">#{card.id}</span>
                            <span>{catMeta?.shortLabel}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <h2 className="font-display text-base font-bold leading-snug text-[#2B1B0E] group-hover:text-orange-700 transition-colors">
                            {card.title}
                          </h2>
                          <div className="mt-1 text-xs text-[#6B4A2D] line-clamp-1">
                            {card.region}
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#4A321F] line-clamp-2">
                            {card.shortDesc}
                          </p>
                        </div>

                        <div className="mt-3.5 flex items-center justify-between border-t border-amber-100 pt-2.5 text-xs text-[#6B4A2D]">
                          <span>
                            4 ý trọng tâm · {card.quiz.length} câu trắc nghiệm
                            {hasVid ? ' · Có video' : ''}
                          </span>
                          <span className="font-semibold text-orange-700">Mở thẻ →</span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
        </main>

        {/* Quiet minimal footer */}
        {!isQrMode && (
          <footer className="mt-10 border-t border-amber-200/70 bg-amber-50/35">
            <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-4 text-xs text-[#6B4A2D] sm:px-6 lg:px-8">
              <span>{TOPIC_NAME} · Bộ 30 thẻ học tập tương tác tích hợp mã QR</span>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={handleDownloadSingleHtml}
                  className="font-semibold text-orange-700 hover:underline"
                >
                  Tải bản HTML đơn độc lập (.html)
                </button>
                <button
                  type="button"
                  onClick={() => setIsPrintModalOpen(true)}
                  className="font-semibold text-orange-700 hover:underline"
                >
                  In A4 hai mặt / Xuất PDF
                </button>
              </div>
            </div>
          </footer>
        )}

        {/* Toast Notification */}
        {toastMsg && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 rounded-xl border border-amber-300 bg-[#2B1B0E] px-4 py-2.5 text-xs font-medium text-amber-50 shadow-lg"
          >
            {toastMsg}
          </div>
        )}

        {/* Quick Edit Modal */}
        <EditCardModal
          isOpen={isEditOpen}
          baseCard={activeBaseCard}
          currentCard={activeCard}
          hasOverride={Boolean(overrides[activeCard.id])}
          onClose={() => setIsEditOpen(false)}
          onSave={(patch) => handleSaveCardOverride(activeCard.id, patch)}
          onReset={() => handleResetCard(activeCard.id)}
        />

        {/* Print & PDF Export Modal */}
        <PrintExportModal
          isOpen={isPrintModalOpen}
          activeCard={activeCard}
          baseCards={INITIAL_FLASHCARDS}
          effectiveCards={effectiveCards}
          onClose={() => setIsPrintModalOpen(false)}
          onTriggerBrowserPrint={handleTriggerBrowserPrint}
        />
      </div>

      {/* ================= BROWSER A4 LANDSCAPE PRINT CONTAINER ================= */}
      <div className="print-only-container" aria-hidden="true">
        {printBatch.map((item) => (
          <PrintSheet
            key={item.card.id}
            card={item.card}
            qrDataUrl={item.qr}
            mode="print"
          />
        ))}
      </div>
    </>
  );
}
