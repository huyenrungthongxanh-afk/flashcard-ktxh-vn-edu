import { CATEGORIES } from '../data/flashcards';
import { FlashCard } from '../types/flashcard';
import { CARD_BRAND_LABEL } from '../components/CardDecorations';

/**
 * Generates a 100% self-contained single-file index.html (Tailwind CSS CDN + qrcodejs CDN + html2pdf.js CDN,
 * zero Vite/React/Node.js build step) ready to upload directly to GitHub Pages or Cloudflare Pages.
 */
export function buildStandaloneSingleHtml(cards: FlashCard[]): string {
  const portableCards = cards.map((c) => ({
    ...c,
    image: c.image.startsWith('/src/assets/') ? '' : c.image,
  }));

  const cardsJson = JSON.stringify(portableCards).replace(/</g, '\\u003c');
  const categoriesJson = JSON.stringify(CATEGORIES).replace(/</g, '\\u003c');

  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Trí Địa — Kinh tế - xã hội Việt Nam</title>
  <meta name="description" content="Bộ 30 thẻ học tập tương tác 3D chủ đề Kinh tế - xã hội Việt Nam tích hợp mã QR, video minh họa, trắc nghiệm và in A4 hai mặt." />
  <meta property="og:title" content="Trí Địa — Kinh tế - xã hội Việt Nam" />
  <meta property="og:description" content="Bộ 30 thẻ học tập tương tác 3D chủ đề Kinh tế - xã hội Việt Nam tích hợp mã QR, video minh họa, trắc nghiệm và in A4 hai mặt." />
  <meta property="og:type" content="website" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
  <style>
    :root {
      --font-display: 'Be Vietnam Pro', system-ui, -apple-system, sans-serif;
      --font-sans: 'Plus Jakarta Sans', 'Be Vietnam Pro', system-ui, sans-serif;
      --font-mono: 'JetBrains Mono', ui-monospace, monospace;
    }
    body {
      font-family: var(--font-sans);
      background-color: #FFFDF9;
      color: #2B1B0E;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    h1, h2, h3, h4, .font-display {
      font-family: var(--font-display);
    }
    .font-mono-num {
      font-family: var(--font-mono);
      font-variant-numeric: tabular-nums;
    }
    .card-scene {
      perspective: 1400px;
    }
    .card-flipper {
      position: relative;
      width: 100%;
      height: 100%;
      transform-style: preserve-3d;
      transition: transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .card-flipper.is-flipped {
      transform: rotateY(180deg);
    }
    .card-face {
      position: absolute;
      inset: 0;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .card-face-back {
      transform: rotateY(180deg);
    }
    @media (prefers-reduced-motion: reduce) {
      .card-flipper {
        transition-duration: 0.01ms !important;
      }
    }
    .card-front-surface {
      background: linear-gradient(155deg, #FFFFFF 0%, #FFFBF0 54%, #FEF3C7 100%);
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .card-back-surface {
      background: linear-gradient(155deg, #FFF7ED 0%, #FFEDD5 50%, #FDE68A 100%);
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .deck-scroll::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    .deck-scroll::-webkit-scrollbar-track {
      background: transparent;
    }
    .deck-scroll::-webkit-scrollbar-thumb {
      background: rgba(180, 83, 9, 0.22);
      border-radius: 9999px;
    }
    .deck-scroll::-webkit-scrollbar-thumb:hover {
      background: rgba(180, 83, 9, 0.4);
    }
    @page {
      size: A4 landscape;
      margin: 0;
    }
    #print-area {
      display: none;
      width: 297mm;
      margin: 0;
      padding: 0;
      background: #FFFFFF;
    }
    .pdf-page {
      width: 297mm;
      height: 209mm;
      margin: 0;
      padding: 7mm;
      box-sizing: border-box;
      overflow: hidden;
      position: relative;
      background: #FFFFFF;
      break-inside: avoid;
      page-break-inside: avoid;
      page-break-after: always;
      break-after: page;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .pdf-page:last-child {
      page-break-after: auto;
      break-after: auto;
    }
    .pdf-card-pair {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: stretch;
      position: relative;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    @media print {
      html, body {
        margin: 0 !important;
        padding: 0 !important;
        background: #FFFFFF !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      #app-shell {
        display: none !important;
      }
      #print-area {
        display: block !important;
        width: 297mm !important;
      }
      .pdf-page {
        width: 297mm !important;
        height: 210mm !important;
        margin: 0 !important;
        padding: 7mm !important;
        box-sizing: border-box !important;
        break-inside: avoid !important;
        page-break-inside: avoid !important;
        page-break-after: always !important;
        break-after: page !important;
        background: #FFFFFF !important;
        overflow: hidden !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      .pdf-page:last-child {
        page-break-after: auto !important;
        break-after: auto !important;
      }
    }
  </style>
</head>
<body class="bg-[#FFFDF9] text-[#2B1B0E] antialiased selection:bg-amber-200 selection:text-amber-950">
  <div id="app-shell"></div>
  <div id="print-area" aria-hidden="true"></div>

  <script>
  (function () {
    'use strict';

    const BRAND_LABEL = ${JSON.stringify(CARD_BRAND_LABEL)};
    const TOPIC_NAME = 'Kinh tế - xã hội Việt Nam';
    const QR_BASE_URL = 'https://flashcard-KTXH-vn-edu.pages.dev/';
    const STORAGE_KEY = 'tridia_ktxh_vn_overrides_v1';
    const CATEGORIES = ${categoriesJson};
    const BASE_CARDS = ${cardsJson};

    // ==================== SVG WATERMARKS & CORNER ICONS ====================
    const FRONT_WM = \`<svg aria-hidden="true" viewBox="0 0 420 580" preserveAspectRatio="xMidYMid slice" class="pointer-events-none absolute inset-0 h-full w-full select-none">
      <g fill="none" stroke="#B45309" stroke-opacity="0.075" stroke-width="1.2">
        <path d="M-30 95 C45 65, 110 130, 195 102 C275 76, 330 35, 445 68" />
        <path d="M-30 122 C55 92, 120 156, 205 128 C288 100, 342 62, 445 96" />
        <path d="M-25 415 C60 385, 130 448, 225 422 C315 398, 365 442, 445 418" />
        <path d="M-25 445 C68 418, 138 476, 232 452 C320 428, 372 470, 445 448" />
        <path d="M-25 478 C72 452, 146 504, 240 482 C326 462, 378 498, 445 476" />
      </g>
      <g transform="translate(56, 488)" fill="none" stroke="#92400E" stroke-opacity="0.068">
        <circle r="112" stroke-width="1.2" stroke-dasharray="3 5" />
        <circle r="90" stroke-width="1.4" />
        <circle r="66" stroke-width="1" stroke-dasharray="2 4" />
        <circle r="42" stroke-width="1.2" />
        <circle r="18" fill="#B45309" fill-opacity="0.06" stroke-width="1.2" />
        <line x1="0" y1="-20" x2="0" y2="-40" stroke-width="1.4" />
        <line x1="0" y1="20" x2="0" y2="40" stroke-width="1.4" />
        <line x1="-20" y1="0" x2="-40" y2="0" stroke-width="1.4" />
        <line x1="20" y1="0" x2="40" y2="0" stroke-width="1.4" />
        <line x1="14" y1="-14" x2="28" y2="-28" stroke-width="1.4" />
        <line x1="-14" y1="14" x2="-28" y2="28" stroke-width="1.4" />
        <line x1="-14" y1="-14" x2="-28" y2="-28" stroke-width="1.4" />
        <line x1="14" y1="14" x2="28" y2="28" stroke-width="1.4" />
      </g>
      <g transform="translate(278, 92) scale(0.92)" fill="#D97706" fill-opacity="0.085" stroke="#B45309" stroke-opacity="0.11" stroke-width="1.2">
        <path d="M52 12 C68 18, 86 24, 96 42 C104 58, 92 78, 76 92 C60 106, 52 126, 62 154 C72 184, 96 208, 108 242 C120 278, 114 318, 92 348 C76 370, 56 384, 42 406 C32 422, 22 414, 24 396 C26 376, 46 356, 60 332 C76 306, 80 272, 68 242 C56 212, 34 186, 26 154 C18 122, 24 94, 34 72 C42 54, 28 36, 36 22 C40 14, 46 10, 52 12 Z" />
        <circle cx="122" cy="196" r="2.2" /><circle cx="129" cy="202" r="1.6" /><circle cx="124" cy="208" r="1.5" />
        <circle cx="132" cy="316" r="2.2" /><circle cx="139" cy="324" r="1.7" /><circle cx="130" cy="331" r="1.6" />
      </g>
    </svg>\`;

    const BACK_WM = \`<svg aria-hidden="true" viewBox="0 0 420 580" preserveAspectRatio="xMidYMid slice" class="pointer-events-none absolute inset-0 h-full w-full select-none">
      <g fill="none" stroke="#B45309" stroke-opacity="0.08" stroke-width="0.9">
        <line x1="0" y1="90" x2="420" y2="90" stroke-dasharray="4 5" />
        <line x1="0" y1="190" x2="420" y2="190" stroke-dasharray="4 5" />
        <line x1="0" y1="290" x2="420" y2="290" stroke-dasharray="4 5" />
        <line x1="0" y1="390" x2="420" y2="390" stroke-dasharray="4 5" />
        <line x1="0" y1="490" x2="420" y2="490" stroke-dasharray="4 5" />
        <path d="M84 0 Q64 290 84 580" />
        <path d="M168 0 Q156 290 168 580" />
        <path d="M252 0 Q264 290 252 580" />
        <path d="M336 0 Q356 290 336 580" />
      </g>
      <g transform="translate(20, 68)" fill="#C2410C" fill-opacity="0.085">
        <path d="M36 42 C68 24, 118 22, 162 46 C188 32, 224 18, 266 20 C236 34, 212 48, 198 62 C232 62, 266 72, 294 86 C250 82, 214 82, 180 76 C142 70, 108 58, 72 62 C52 64, 34 72, 18 76 C24 62, 28 48, 36 42 Z" />
        <path d="M138 36 C154 14, 184 4, 212 6 C186 16, 168 28, 156 42 Z" />
      </g>
      <g fill="none" stroke="#C2410C" stroke-opacity="0.105" stroke-width="1.5">
        <path d="M-20 518 Q20 504 60 518 T140 518 T220 518 T300 518 T380 518 T460 518" />
        <path d="M-20 536 Q20 522 60 536 T140 536 T220 536 T300 536 T380 536 T460 536" />
        <path d="M-20 554 Q20 540 60 554 T140 554 T220 554 T300 554 T380 554 T460 554" />
      </g>
      <g fill="#D97706" fill-opacity="0.14">
        <path d="M56 138 L60 146 L68 150 L60 154 L56 162 L52 154 L44 150 L52 146 Z" />
        <path d="M366 132 L369 138 L375 141 L369 144 L366 150 L363 144 L357 141 L363 138 Z" />
        <path d="M352 448 L356 456 L364 460 L356 464 L352 472 L348 464 L340 460 L348 456 Z" />
        <polygon points="74,432 79,438 74,444 69,438" />
        <polygon points="348,258 352,263 348,268 344,263" />
      </g>
    </svg>\`;

    // Synchronous 2D-Canvas PNG Data URL generator for the 4 QR corner icons + scissors icon.
    // Guarantees 100% crisp rendering inside html2canvas/html2pdf with zero SVG rasterization drop.
    const ICON_PNGS = (function buildIconPngs() {
      function makePng(drawFn) {
        try {
          const c = document.createElement('canvas');
          c.width = 72;
          c.height = 72;
          const ctx = c.getContext('2d');
          ctx.scale(3, 3);
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.lineWidth = 2;
          drawFn(ctx);
          return c.toDataURL('image/png');
        } catch (e) {
          return '';
        }
      }
      return {
        // 1. Community / People (Dân cư & Lao động)
        people: makePng(function (ctx) {
          ctx.strokeStyle = '#B45309';
          ctx.beginPath(); ctx.arc(9, 7.5, 3.2, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(2.5, 20); ctx.bezierCurveTo(2.5, 15.2, 5.2, 13.5, 9, 13.5); ctx.bezierCurveTo(12.8, 13.5, 15.5, 15.2, 15.5, 20); ctx.stroke();
          ctx.beginPath(); ctx.arc(16.5, 8.2, 2.4, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(17.2, 13.8); ctx.bezierCurveTo(20, 14.3, 21.5, 16.2, 21.5, 20); ctx.stroke();
        }),
        // 2. Rice Stalk (Nông – Lâm nghiệp)
        rice: makePng(function (ctx) {
          ctx.strokeStyle = '#B45309';
          ctx.fillStyle = '#FDE68A';
          ctx.beginPath(); ctx.moveTo(12, 21); ctx.lineTo(12, 5.5); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(12, 16.5); ctx.quadraticCurveTo(6.2, 16.2, 5.8, 10.5); ctx.quadraticCurveTo(10.8, 11, 12, 16.5); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(12, 13.5); ctx.quadraticCurveTo(17.8, 13.2, 18.2, 7.5); ctx.quadraticCurveTo(13.2, 8, 12, 13.5); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(12, 10); ctx.quadraticCurveTo(7.4, 9.6, 7.2, 5.2); ctx.quadraticCurveTo(11, 5.6, 12, 10); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(12, 7.5); ctx.quadraticCurveTo(16.4, 7.2, 16.6, 3.2); ctx.quadraticCurveTo(13, 3.6, 12, 7.5); ctx.fill(); ctx.stroke();
        }),
        // 3. Factory (Công nghiệp & Đô thị)
        factory: makePng(function (ctx) {
          ctx.strokeStyle = '#C2410C';
          ctx.fillStyle = '#FFEDD5';
          ctx.beginPath();
          ctx.moveTo(3.5, 20); ctx.lineTo(3.5, 9.5); ctx.lineTo(8.5, 12.2); ctx.lineTo(8.5, 9.5);
          ctx.lineTo(13.5, 12.2); ctx.lineTo(13.5, 5.5); ctx.lineTo(20.5, 5.5); ctx.lineTo(20.5, 20);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(2, 20); ctx.lineTo(22, 20); ctx.stroke();
          ctx.fillStyle = '#C2410C';
          ctx.fillRect(6.5, 15, 2, 2); ctx.fillRect(10.5, 15, 2, 2);
          ctx.fillRect(16, 9.5, 2, 2); ctx.fillRect(16, 14.5, 2, 2);
        }),
        // 4. Ship Anchor (Dịch vụ & Kinh tế biển đảo)
        anchor: makePng(function (ctx) {
          ctx.strokeStyle = '#C2410C';
          ctx.beginPath(); ctx.arc(12, 5.2, 2.3, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(12, 7.5); ctx.lineTo(12, 20.5); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(8, 10.5); ctx.lineTo(16, 10.5); ctx.stroke();
          ctx.beginPath(); ctx.arc(12, 13.5, 7, 0.08 * Math.PI, 0.92 * Math.PI); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(3.6, 14.5); ctx.lineTo(6.2, 14.5); ctx.moveTo(17.8, 14.5); ctx.lineTo(20.4, 14.5); ctx.stroke();
        }),
        // 5. Scissors for A4 center cut line
        scissors: makePng(function (ctx) {
          ctx.strokeStyle = '#B45309';
          ctx.beginPath(); ctx.arc(6.5, 6.5, 2.8, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(6.5, 17.5, 2.8, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(8.5, 15.5); ctx.lineTo(20, 4.5); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(8.5, 8.5); ctx.lineTo(12.2, 12.2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(14.5, 14.5); ctx.lineTo(20, 19.5); ctx.stroke();
        })
      };
    })();

    function cornerIconImg(key, title, pxSize) {
      const sz = pxSize || 16;
      const src = ICON_PNGS[key];
      if (src) {
        return \`<img src="\${src}" alt="\${esc(title)}" width="\${sz}" height="\${sz}" style="position:relative;z-index:10;display:block;width:\${sz}px;height:\${sz}px;object-fit:contain;" />\`;
      }
      // Explicit-dimension inline SVG fallback
      const svgs = {
        people: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3.5"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.5a3.5 3.5 0 0 1 0 6.8"/>',
        rice: '<path d="M12 21V6"/><path d="M12 16c-3.5 0-6-2.2-6-5.5 3.3 0 6 2 6 5.5Z"/><path d="M12 13c3.5 0 6-2.2 6-5.5-3.3 0-6 2-6 5.5Z"/><path d="M12 10c-2.6 0-4.5-1.7-4.5-4.2 2.5 0 4.5 1.5 4.5 4.2Z"/>',
        factory: '<path d="M2 20h20"/><path d="M4 20V9l5 3V9l5 3V6h6v14"/>',
        anchor: '<circle cx="12" cy="5" r="2.2"/><path d="M12 7.2V21"/><path d="M8.5 10.5h7"/><path d="M5 14a7 7 0 0 0 14 0"/>',
        scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/>'
      };
      const stroke = (key === 'factory' || key === 'anchor') ? '#C2410C' : '#B45309';
      return \`<svg xmlns="http://www.w3.org/2000/svg" width="\${sz}" height="\${sz}" viewBox="0 0 24 24" fill="none" stroke="\${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="position:relative;z-index:10;display:block;width:\${sz}px;height:\${sz}px;">\${svgs[key] || ''}</svg>\`;
    }

    function qrCornersHtml(compact) {
      const circlePx = compact ? 24 : 34;
      const icoPx = compact ? 13 : 18;
      const baseStyle = \`position:absolute;z-index:20;display:flex;align-items:center;justify-content:center;width:\${circlePx}px;height:\${circlePx}px;border-radius:9999px;border:1.5px solid #FCD34D;background:#FFFFFF;box-shadow:0 1px 3px rgba(146,64,14,0.16);\`;
      return \`
        <div title="Dân cư & Lao động" style="\${baseStyle}top:0;left:0;">\${cornerIconImg('people', 'Dân cư & Lao động', icoPx)}</div>
        <div title="Nông – Lâm nghiệp" style="\${baseStyle}top:0;right:0;">\${cornerIconImg('rice', 'Nông – Lâm nghiệp', icoPx)}</div>
        <div title="Công nghiệp & Đô thị" style="\${baseStyle}bottom:0;left:0;">\${cornerIconImg('factory', 'Công nghiệp & Đô thị', icoPx)}</div>
        <div title="Dịch vụ & Kinh tế biển đảo" style="\${baseStyle}bottom:0;right:0;">\${cornerIconImg('anchor', 'Dịch vụ & Kinh tế biển đảo', icoPx)}</div>
      \`;
    }

    // ==================== THEMATIC SELF-CONTAINED SVG ARTWORKS ====================
    function themeArtworkSvg(card) {
      const cat = card.category;
      if (cat === 'dan-cu') {
        return \`<svg viewBox="0 0 440 210" class="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs><linearGradient id="g-dc-\${card.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF7ED"/><stop offset="55%" stop-color="#FED7AA"/><stop offset="100%" stop-color="#EA580C"/></linearGradient></defs>
          <rect width="440" height="210" fill="url(#g-dc-\${card.id})"/>
          <circle cx="348" cy="54" r="34" fill="#FFFBEB" fill-opacity="0.72"/>
          <path d="M0 164 Q120 132 230 156 T440 144 L440 210 L0 210 Z" fill="#C2410C" fill-opacity="0.2"/>
          <g fill="#7C2D12" fill-opacity="0.72">
            <rect x="34" y="102" width="28" height="72" rx="2"/><rect x="68" y="82" width="34" height="92" rx="2"/>
            <rect x="110" y="64" width="26" height="110" rx="2"/><polygon points="123,44 114,64 132,64"/>
            <rect x="148" y="96" width="42" height="78" rx="2"/><rect x="200" y="72" width="38" height="102" rx="2"/>
            <rect x="246" y="108" width="30" height="66" rx="2"/><rect x="286" y="88" width="44" height="86" rx="2"/>
            <rect x="340" y="114" width="36" height="60" rx="2"/>
          </g>
          <g fill="#FDE68A" fill-opacity="0.7">
            <rect x="76" y="94" width="6" height="6"/><rect x="88" y="94" width="6" height="6"/><rect x="76" y="110" width="6" height="6"/><rect x="88" y="110" width="6" height="6"/>
            <rect x="208" y="84" width="7" height="7"/><rect x="222" y="84" width="7" height="7"/><rect x="208" y="100" width="7" height="7"/><rect x="222" y="100" width="7" height="7"/>
            <rect x="296" y="100" width="7" height="7"/><rect x="312" y="100" width="7" height="7"/>
          </g>
          <path d="M0 174 H440 V210 H0 Z" fill="#431407" fill-opacity="0.65"/>
        </svg>\`;
      }
      if (cat === 'nong-lam-thuy') {
        return \`<svg viewBox="0 0 440 210" class="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs><linearGradient id="g-nl-\${card.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FEFCE8"/><stop offset="50%" stop-color="#FDE68A"/><stop offset="100%" stop-color="#D97706"/></linearGradient></defs>
          <rect width="440" height="210" fill="url(#g-nl-\${card.id})"/>
          <circle cx="356" cy="48" r="30" fill="#FFFFFF" fill-opacity="0.72"/>
          <path d="M0 120 Q95 62 195 108 T440 86 L440 210 L0 210 Z" fill="#65A30D" fill-opacity="0.32"/>
          <path d="M0 138 Q115 92 225 130 T440 112 L440 210 L0 210 Z" fill="#4D7C0F" fill-opacity="0.45"/>
          <path d="M0 158 Q130 122 250 152 T440 140 L440 210 L0 210 Z" fill="#CA8A04" fill-opacity="0.68"/>
          <path d="M20 176 Q140 148 265 174 T440 166" fill="none" stroke="#FEF08A" stroke-width="2.5" stroke-opacity="0.8"/>
          <path d="M0 190 Q150 168 280 190 T440 184" fill="none" stroke="#FEF9C3" stroke-width="2" stroke-opacity="0.75"/>
          <path d="M180 210 Q235 162 295 148 Q265 176 245 210 Z" fill="#0EA5E9" fill-opacity="0.42"/>
        </svg>\`;
      }
      if (cat === 'cong-nghiep') {
        return \`<svg viewBox="0 0 440 210" class="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs><linearGradient id="g-cn-\${card.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF7ED"/><stop offset="52%" stop-color="#FDBA74"/><stop offset="100%" stop-color="#C2410C"/></linearGradient></defs>
          <rect width="440" height="210" fill="url(#g-cn-\${card.id})"/>
          <circle cx="330" cy="54" r="32" fill="#FEF3C7" fill-opacity="0.8"/>
          <path d="M0 136 L110 82 L210 130 L320 96 L440 132 L440 210 L0 210 Z" fill="#9A3412" fill-opacity="0.28"/>
          <g stroke="#7C2D12" stroke-width="3" fill="none" stroke-linecap="round">
            <line x1="295" y1="158" x2="295" y2="76"/>
            <line x1="295" y1="76" x2="270" y2="56"/><line x1="295" y1="76" x2="324" y2="66"/><line x1="295" y1="76" x2="288" y2="106"/>
            <line x1="358" y1="158" x2="358" y2="88"/>
            <line x1="358" y1="88" x2="338" y2="72"/><line x1="358" y1="88" x2="382" y2="82"/><line x1="358" y1="88" x2="352" y2="112"/>
          </g>
          <path d="M36 168 V116 L76 134 V116 L116 134 V102 H164 V168 Z" fill="#431407" fill-opacity="0.78"/>
          <rect x="176" y="136" width="84" height="32" rx="3" fill="#7C2D12" fill-opacity="0.7"/>
          <path d="M0 168 H440 V210 H0 Z" fill="#431407" fill-opacity="0.62"/>
        </svg>\`;
      }
      if (cat === 'dich-vu') {
        return \`<svg viewBox="0 0 440 210" class="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs><linearGradient id="g-dv-\${card.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFBEB"/><stop offset="55%" stop-color="#FDE68A"/><stop offset="100%" stop-color="#0284C7"/></linearGradient></defs>
          <rect width="440" height="210" fill="url(#g-dv-\${card.id})"/>
          <circle cx="92" cy="52" r="28" fill="#FFFFFF" fill-opacity="0.7"/>
          <path d="M230 144 Q255 96 286 144 Q314 102 346 144 Q374 108 408 144 Z" fill="#0F766E" fill-opacity="0.52"/>
          <path d="M0 144 H440 V210 H0 Z" fill="#0369A1" fill-opacity="0.58"/>
          <g stroke="#7C2D12" stroke-width="3.5" fill="none">
            <line x1="126" y1="154" x2="126" y2="48"/><line x1="256" y1="154" x2="256" y2="58"/>
            <line x1="0" y1="138" x2="440" y2="138" stroke-width="5"/>
          </g>
          <g stroke="#92400E" stroke-width="1.2" stroke-opacity="0.75">
            <line x1="126" y1="56" x2="54" y2="136"/><line x1="126" y1="68" x2="80" y2="136"/><line x1="126" y1="56" x2="196" y2="136"/>
            <line x1="256" y1="64" x2="188" y2="136"/><line x1="256" y1="64" x2="324" y2="136"/>
          </g>
          <path d="M24 176 Q74 166 124 176 T224 176 T324 176 T424 176" fill="none" stroke="#E0F2FE" stroke-width="2" stroke-opacity="0.7"/>
        </svg>\`;
      }
      if (cat === 'vung-kinh-te') {
        return \`<svg viewBox="0 0 440 210" class="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs><linearGradient id="g-vk-\${card.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF7ED"/><stop offset="52%" stop-color="#FDE68A"/><stop offset="100%" stop-color="#B45309"/></linearGradient></defs>
          <rect width="440" height="210" fill="url(#g-vk-\${card.id})"/>
          <circle cx="344" cy="48" r="30" fill="#FFFBEB" fill-opacity="0.8"/>
          <path d="M0 132 L82 72 L166 116 L258 64 L352 114 L440 78 L440 210 L0 210 Z" fill="#92400E" fill-opacity="0.28"/>
          <path d="M0 154 Q110 108 220 144 T440 128 L440 210 L0 210 Z" fill="#15803D" fill-opacity="0.45"/>
          <path d="M0 176 Q140 142 280 172 T440 162 L440 210 L0 210 Z" fill="#9A3412" fill-opacity="0.62"/>
          <path d="M40 192 Q150 168 250 190 T420 184" fill="none" stroke="#FEF3C7" stroke-width="2" stroke-opacity="0.65"/>
        </svg>\`;
      }
      return \`<svg viewBox="0 0 440 210" class="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="g-bd-\${card.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFBEB"/><stop offset="48%" stop-color="#FDE68A"/><stop offset="100%" stop-color="#0284C7"/></linearGradient></defs>
        <rect width="440" height="210" fill="url(#g-bd-\${card.id})"/>
        <circle cx="96" cy="52" r="30" fill="#FFFFFF" fill-opacity="0.8"/>
        <path d="M0 130 H440 V210 H0 Z" fill="#0284C7" fill-opacity="0.64"/>
        <path d="M36 130 Q76 82 118 130 Z" fill="#0F766E" fill-opacity="0.68"/>
        <path d="M284 130 Q332 76 382 130 Z" fill="#0F766E" fill-opacity="0.62"/>
        <path d="M168 148 L244 148 L234 164 L178 164 Z" fill="#7C2D12"/>
        <rect x="192" y="132" width="28" height="16" rx="2" fill="#FFFFFF"/>
        <path d="M0 172 Q40 162 80 172 T160 172 T240 172 T320 172 T400 172 T480 172" fill="none" stroke="#E0F2FE" stroke-width="2.2" stroke-opacity="0.75"/>
        <path d="M0 190 Q40 180 80 190 T160 190 T240 190 T320 190 T400 190 T480 190" fill="none" stroke="#BAE6FD" stroke-width="2" stroke-opacity="0.65"/>
      </svg>\`;
    }

    // ==================== HELPERS ====================
    function esc(s) {
      return String(s || '').replace(/[&<>"']/g, function (m) {
        return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m];
      });
    }

    function isSafeImageUrl(url) {
      const s = String(url || '').trim();
      if (!s) return false;
      if (s.startsWith('data:image/')) return true;
      try {
        const u = new URL(s);
        return u.protocol === 'https:' || u.protocol === 'http:';
      } catch (e) {
        return false;
      }
    }

    function parseVideoUrl(raw) {
      const s = String(raw || '').trim();
      if (!s) return null;
      if (s.startsWith('yt:')) {
        const id = s.slice(3).trim();
        if (/^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
          return { provider: 'YouTube', id: id, embedUrl: 'https://www.youtube.com/embed/' + id + '?rel=0', token: 'yt:' + id };
        }
      }
      if (s.startsWith('gd:')) {
        const id = s.slice(3).trim();
        if (/^[a-zA-Z0-9_-]{10,80}$/.test(id)) {
          return { provider: 'Google Drive', id: id, embedUrl: 'https://drive.google.com/file/d/' + id + '/preview', token: 'gd:' + id };
        }
      }
      if (/^[a-zA-Z0-9_-]{11}$/.test(s)) {
        return { provider: 'YouTube', id: s, embedUrl: 'https://www.youtube.com/embed/' + s + '?rel=0', token: 'yt:' + s };
      }
      try {
        const u = new URL(s);
        if (u.protocol !== 'https:' && u.protocol !== 'http:') return { provider: 'invalid' };
        const h = u.hostname.toLowerCase();
        if (h.includes('youtube.com') || h.includes('youtu.be') || h.includes('youtube-nocookie.com')) {
          let id = '';
          if (h.includes('youtu.be')) id = u.pathname.replace(/^\\//, '').split('/')[0];
          else if (u.pathname.startsWith('/embed/')) id = (u.pathname.split('/embed/')[1] || '').split('/')[0];
          else if (u.pathname.startsWith('/shorts/')) id = (u.pathname.split('/shorts/')[1] || '').split('/')[0];
          else if (u.pathname.startsWith('/live/')) id = (u.pathname.split('/live/')[1] || '').split('/')[0];
          else id = u.searchParams.get('v') || '';
          if (/^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
            return { provider: 'YouTube', id: id, embedUrl: 'https://www.youtube.com/embed/' + id + '?rel=0', token: 'yt:' + id };
          }
        }
        if (h.includes('drive.google.com')) {
          const m = u.pathname.match(/\\/file\\/d\\/([a-zA-Z0-9_-]+)/);
          const id = (m && m[1]) || u.searchParams.get('id') || '';
          if (/^[a-zA-Z0-9_-]{10,80}$/.test(id)) {
            return { provider: 'Google Drive', id: id, embedUrl: 'https://drive.google.com/file/d/' + id + '/preview', token: 'gd:' + id };
          }
        }
      } catch (e) {}
      return { provider: 'invalid' };
    }

    function b64e(str) {
      const bytes = new TextEncoder().encode(str);
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');
    }

    function b64d(str) {
      try {
        const pad = str.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (str.length % 4)) % 4);
        const bin = atob(pad);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new TextDecoder().decode(bytes);
      } catch (e) {
        return null;
      }
    }

    // ==================== STATE & PERSISTENCE ====================
    let overrides = {};
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) overrides = JSON.parse(raw) || {};
    } catch (e) {}

    const urlParams = new URLSearchParams(window.location.search);
    let isQrMode = urlParams.get('view') === 'qr';
    let currentId = (urlParams.get('card') || '01').trim().replace(/^tn/i, '').padStart(2, '0');
    if (!BASE_CARDS.some(function (c) { return c.id === currentId; })) currentId = '01';

    // Apply URL-encoded edits (?v=... & ?p=...) so QR scans always restore teacher edits without a server
    (function hydrateFromUrl() {
      const vParam = urlParams.get('v');
      const imgParam = urlParams.get('img');
      const pParam = urlParams.get('p');
      if (!vParam && !imgParam && !pParam) return;
      const ov = Object.assign({}, overrides[currentId] || {});
      if (vParam) {
        const pv = parseVideoUrl(vParam);
        if (pv && pv.provider !== 'invalid') {
          ov.videoUrl = pv.provider === 'YouTube'
            ? 'https://www.youtube.com/watch?v=' + pv.id
            : 'https://drive.google.com/file/d/' + pv.id + '/view';
        }
      }
      if (imgParam && isSafeImageUrl(imgParam)) ov.image = imgParam;
      if (pParam) {
        const decoded = b64d(pParam);
        if (decoded) {
          try {
            const patch = JSON.parse(decoded);
            if (typeof patch.t === 'string') ov.title = patch.t;
            if (typeof patch.r === 'string') ov.region = patch.r;
            if (typeof patch.s === 'string') ov.shortDesc = patch.s;
            if (typeof patch.k === 'string') ov.keyTakeaway = patch.k;
            if (typeof patch.i === 'string' && isSafeImageUrl(patch.i)) ov.image = patch.i;
            if (Array.isArray(patch.n) && patch.n.length === 4) {
              ov.knowledge = patch.n.map(function (it) {
                return { label: String(it[0] || ''), detail: String(it[1] || '') };
              });
            }
          } catch (e) {}
        }
      }
      overrides[currentId] = ov;
    })();

    const state = {
      viewMode: 'studio', // 'studio' | 'grid'
      category: 'all',
      search: '',
      flipped: false,
      tab: 'knowledge', // 'knowledge' | 'video' | 'quiz'
      quizAns: {},
      editOpen: false,
      printOpen: false,
      videoFeedback: null,
      pdfBusy: false,
      pdfStatus: '',
      toast: ''
    };

    function saveOverrides() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides)); } catch (e) {}
    }

    function getBaseCard(id) {
      return BASE_CARDS.find(function (c) { return c.id === id; }) || BASE_CARDS[0];
    }

    function getCard(id) {
      const base = getBaseCard(id);
      const ov = overrides[id];
      if (!ov) return base;
      return Object.assign({}, base, {
        title: ov.title || base.title,
        region: ov.region || base.region,
        shortDesc: ov.shortDesc || base.shortDesc,
        keyTakeaway: ov.keyTakeaway || base.keyTakeaway,
        image: ov.image && isSafeImageUrl(ov.image) ? ov.image : base.image,
        videoUrl: typeof ov.videoUrl === 'string' ? ov.videoUrl : base.videoUrl,
        knowledge: Array.isArray(ov.knowledge) && ov.knowledge.length === 4 ? ov.knowledge : base.knowledge
      });
    }

    function getAllCards() {
      return BASE_CARDS.map(function (c) { return getCard(c.id); });
    }

    function getShareUrl(card, includeQrView) {
      const base = getBaseCard(card.id);
      const p = new URLSearchParams();
      p.set('card', 'TN' + card.id);
      if (includeQrView !== false) p.set('view', 'qr');
      const pv = parseVideoUrl(card.videoUrl);
      if (pv && pv.provider !== 'invalid') p.set('v', pv.token);

      const patch = {};
      if (card.title !== base.title) patch.t = card.title;
      if (card.region !== base.region) patch.r = card.region;
      if (card.shortDesc !== base.shortDesc) patch.s = card.shortDesc;
      if (card.keyTakeaway !== base.keyTakeaway) patch.k = card.keyTakeaway;
      if (card.image !== base.image) patch.i = card.image;
      const knChanged = card.knowledge.some(function (kp, idx) {
        return kp.label !== base.knowledge[idx].label || kp.detail !== base.knowledge[idx].detail;
      });
      if (knChanged) {
        patch.n = card.knowledge.map(function (kp) { return [kp.label, kp.detail]; });
      }
      if (Object.keys(patch).length > 0) {
        const enc = b64e(JSON.stringify(patch));
        if (enc.length < 1400) p.set('p', enc);
      }

      if (includeQrView !== false) {
        return QR_BASE_URL + '?' + p.toString();
      }
      return window.location.pathname + '?' + p.toString();
    }

    function syncBrowserAddressBar() {
      if (isQrMode) return;
      try {
        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
          window.history.replaceState(null, '', getShareUrl(getCard(currentId), false));
        }
      } catch (e) {}
    }

    function showToast(msg) {
      state.toast = msg;
      renderToast();
      setTimeout(function () {
        if (state.toast === msg) {
          state.toast = '';
          renderToast();
        }
      }, 2800);
    }

    function renderToast() {
      const el = document.getElementById('toast-box');
      if (!el) return;
      if (!state.toast) {
        el.className = 'hidden';
        el.textContent = '';
      } else {
        el.className = 'fixed bottom-5 right-5 z-50 rounded-xl border border-amber-300 bg-[#2B1B0E] px-4 py-2.5 text-xs font-medium text-amber-50 shadow-lg';
        el.textContent = state.toast;
      }
    }

    function renderMediaHtml(card, cls) {
      if (card.image && isSafeImageUrl(card.image)) {
        return \`<img src="\${esc(card.image)}" alt="\${esc(card.title)}" referrerpolicy="no-referrer" class="h-full w-full object-cover \${cls || ''}" onerror="this.style.display='none';this.nextElementSibling.style.display='block';" /><div style="display:none" class="h-full w-full">\${themeArtworkSvg(card)}</div>\`;
      }
      return themeArtworkSvg(card);
    }

    function renderQrInto(elId, text, size) {
      const el = document.getElementById(elId);
      if (!el) return;
      el.innerHTML = '';
      if (window.QRCode) {
        new window.QRCode(el, {
          text: text,
          width: size,
          height: size,
          colorDark: '#2B1B0E',
          colorLight: '#FFFFFF',
          correctLevel: window.QRCode.CorrectLevel.M
        });
        // Convert qrcodejs canvas immediately to a crisp synchronous PNG <img> so html2canvas never misses it
        const cv = el.querySelector('canvas');
        if (cv) {
          try {
            const dataUrl = cv.toDataURL('image/png');
            el.innerHTML = \`<img src="\${dataUrl}" alt="Mã QR" width="\${size}" height="\${size}" style="display:block;width:\${size}px;height:\${size}px;position:relative;z-index:5;" />\`;
          } catch (e) {}
        }
      }
    }

    // ==================== A4 PRINT & PDF BUILDER ====================
    function buildA4SheetHtml(card, qrDomId, isPreview) {
      const boxCls = isPreview
        ? 'w-full aspect-[297/210] p-3 sm:p-4 bg-white rounded-xl border border-amber-200 shadow-sm overflow-hidden'
        : 'pdf-page';
      const padH = isPreview ? 'px-2.5 py-1.5' : 'px-5 py-3';
      const brandSz = isPreview ? 'text-[7px] sm:text-[8px]' : 'text-[11px]';
      const idSz = isPreview ? 'text-[8px] sm:text-[10px]' : 'text-[14px]';
      const imgWrap = isPreview ? 'mx-2.5 mt-2 h-[34%]' : 'mx-6 mt-5 h-[220px]';
      const bodyPad = isPreview ? 'px-2.5 pb-2 pt-2' : 'px-6 pb-5 pt-4';
      const titleSz = isPreview ? 'text-[10px] sm:text-[13px]' : 'text-[22px]';
      const regSz = isPreview ? 'text-[7px] sm:text-[9px] line-clamp-1' : 'text-[13px]';
      const descSz = isPreview ? 'text-[7px] sm:text-[9px] line-clamp-3' : 'text-[14px]';
      const keyWrap = isPreview ? 'mt-1.5 px-2 py-1.5' : 'mt-4 px-4 py-3';
      const keyLbl = isPreview ? 'text-[7px] sm:text-[8px]' : 'text-[12px]';
      const keyTxt = isPreview ? 'text-[7px] sm:text-[8.5px] line-clamp-2' : 'text-[13.5px]';
      const qrBox = isPreview ? 'h-20 w-20 sm:h-28 sm:w-28' : 'h-[216px] w-[216px]';
      const qrOuterPad = isPreview ? 'padding:11px;margin:8px 0;' : 'padding:17px;margin:20px 0;';

      return \`<div class="\${boxCls}" style="background:#FFFFFF;color:#2B1B0E;box-sizing:border-box;break-inside:avoid;page-break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact;">
        <div class="pdf-card-pair" style="break-inside:avoid;page-break-inside:avoid;">
          <!-- LEFT HALF: FRONT -->
          <div class="card-front-surface relative flex w-1/2 flex-col overflow-hidden rounded-l-2xl border border-amber-400/55" style="break-inside:avoid;page-break-inside:avoid;">
            \${FRONT_WM}
            <div class="relative z-10 flex items-center justify-between gap-2 border-b border-amber-300/75 bg-white/80 \${padH}">
              <span class="truncate font-bold tracking-wider text-amber-900 \${brandSz}">\${esc(BRAND_LABEL)}</span>
              <span class="font-mono-num shrink-0 font-bold text-orange-700 \${idSz}">#\${card.id}</span>
            </div>
            <div class="relative z-10 overflow-hidden rounded-xl border border-amber-300/70 \${imgWrap}">
              \${renderMediaHtml(card)}
              <div class="absolute inset-x-0 bottom-0 \${isPreview ? 'px-2 py-1' : 'px-4 py-2'}" style="background:linear-gradient(to top, rgba(28,25,23,0.78), rgba(28,25,23,0))">
                <span class="font-semibold text-amber-100 \${brandSz}">\${esc(card.topic)}</span>
              </div>
            </div>
            <div class="relative z-10 flex flex-1 flex-col justify-between \${bodyPad}">
              <div>
                <h3 class="font-display font-bold leading-snug text-[#2B1B0E] \${titleSz}">\${esc(card.title)}</h3>
                <p class="mt-1 font-medium text-orange-900 \${regSz}">Phạm vi: \${esc(card.region)}</p>
                <p class="mt-1.5 leading-relaxed text-[#4A321F] \${descSz}">\${esc(card.shortDesc)}</p>
              </div>
              <div class="rounded-lg border border-amber-400/70 border-l-4 border-l-orange-600 bg-amber-50 \${keyWrap}">
                <div class="font-bold text-orange-900 \${keyLbl}">Ghi nhớ trọng tâm</div>
                <p class="mt-0.5 font-medium leading-snug text-[#3B2412] \${keyTxt}">\${esc(card.keyTakeaway)}</p>
              </div>
              <div class="flex items-center justify-between text-amber-900/75 \${isPreview ? 'mt-1 text-[6.5px] sm:text-[8px]' : 'mt-2 text-[11px]'}">
                <span>Mặt trước · Thẻ #\${card.id}/30</span>
                <span>\${esc(card.topic)}</span>
              </div>
            </div>
          </div>

          <!-- CENTER DASHED CUT/FOLD LINE + SCISSORS -->
          <div class="relative z-20 flex w-0 flex-col items-center justify-center">
            <div class="h-full border-l-2 border-dashed border-amber-700/55"></div>
            <div style="position:absolute;top:20px;z-index:25;display:flex;align-items:center;justify-content:center;width:\${isPreview ? 22 : 32}px;height:\${isPreview ? 22 : 32}px;border-radius:9999px;border:1.5px solid #F59E0B;background:#FFFFFF;">
              \${cornerIconImg('scissors', 'Đường cắt gập đôi', isPreview ? 12 : 16)}
            </div>
          </div>

          <!-- RIGHT HALF: BACK -->
          <div class="card-back-surface relative flex w-1/2 flex-col overflow-hidden rounded-r-2xl border border-l-0 border-amber-400/60" style="break-inside:avoid;page-break-inside:avoid;">
            \${BACK_WM}
            <div class="relative z-10 flex items-center justify-between gap-2 border-b border-amber-400/50 bg-white/70 \${padH}">
              <span class="truncate font-bold tracking-wider text-amber-900 \${brandSz}">\${esc(BRAND_LABEL)}</span>
              <span class="font-mono-num shrink-0 font-bold text-orange-700 \${idSz}">#\${card.id}</span>
            </div>
            <div class="relative z-10 flex flex-1 flex-col items-center justify-center text-center \${isPreview ? 'px-3 py-2' : 'px-8 py-4'}">
              <div class="font-semibold text-amber-900 \${isPreview ? 'text-[7px] sm:text-[9px]' : 'text-[13px]'}">\${esc(card.topic)}</div>
              <div style="position:relative;display:inline-block;\${qrOuterPad}">
                <div class="rounded-2xl border-2 border-amber-500 bg-white \${isPreview ? 'p-2' : 'p-4'}" style="position:relative;z-index:5;">
                  <div id="\${qrDomId}" class="flex items-center justify-center \${qrBox}"></div>
                </div>
                \${qrCornersHtml(isPreview)}
              </div>
              <h4 class="font-display max-w-[85%] font-bold leading-snug text-[#2B1B0E] \${isPreview ? 'text-[9.5px] sm:text-[12px]' : 'text-[20px]'}">\${esc(card.title)}</h4>
              <p class="mt-1.5 max-w-[82%] leading-relaxed text-[#5C3D22] \${isPreview ? 'text-[7px] sm:text-[8.5px]' : 'text-[13px]'}">Quét mã QR bằng điện thoại để xem kiến thức trọng tâm, video minh họa và làm trắc nghiệm tương tác.</p>
            </div>
            <div class="relative z-10 flex items-center justify-between border-t border-amber-400/40 bg-white/55 text-amber-900/80 \${isPreview ? 'px-2.5 py-1 text-[6.5px] sm:text-[8px]' : 'px-6 py-2.5 text-[11px]'}">
              <span class="truncate font-mono-num">flashcard-KTXH-vn-edu.pages.dev/?card=TN\${card.id}</span>
              <span class="font-mono-num font-bold">#\${card.id}</span>
            </div>
          </div>
        </div>
      </div>\`;
    }

    function preparePrintArea(scope) {
      const list = scope === 'single' ? [getCard(currentId)] : getAllCards();
      const area = document.getElementById('print-area');
      area.innerHTML = list.map(function (c) {
        return buildA4SheetHtml(c, 'print-qr-' + c.id, false);
      }).join('');
      list.forEach(function (c) {
        renderQrInto('print-qr-' + c.id, getShareUrl(c, true), 216);
      });
    }

    // ==================== GLOBAL HANDLERS ====================
    window.appActions = {
      setViewMode: function (mode) {
        state.viewMode = mode;
        render();
      },
      setQrMode: function (val) {
        isQrMode = val;
        render();
      },
      selectCard: function (id) {
        currentId = id;
        state.flipped = false;
        state.quizAns = {};
        state.videoFeedback = null;
        state.viewMode = 'studio';
        syncBrowserAddressBar();
        render();
      },
      stepCard: function (delta) {
        const idx = BASE_CARDS.findIndex(function (c) { return c.id === currentId; });
        const nextIdx = Math.min(Math.max(idx + delta, 0), BASE_CARDS.length - 1);
        if (nextIdx !== idx) {
          this.selectCard(BASE_CARDS[nextIdx].id);
        }
      },
      toggleFlip: function () {
        state.flipped = !state.flipped;
        render();
      },
      setTab: function (t) {
        state.tab = t;
        render();
      },
      setCategory: function (c) {
        state.category = c;
        render();
      },
      setSearch: function (val) {
        state.search = val;
        const pos = document.activeElement && document.activeElement.selectionStart;
        const activeId = document.activeElement && document.activeElement.id;
        render();
        if (activeId) {
          const inp = document.getElementById(activeId);
          if (inp) {
            inp.focus();
            if (typeof pos === 'number') inp.setSelectionRange(pos, pos);
          }
        }
      },
      copyLink: function (e) {
        if (e) e.stopPropagation();
        const url = getShareUrl(getCard(currentId), true);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).catch(function () {});
        } else {
          const t = document.createElement('input');
          t.value = url;
          document.body.appendChild(t);
          t.select();
          document.execCommand('copy');
          document.body.removeChild(t);
        }
        const btn = document.getElementById('copy-link-btn');
        if (btn) btn.textContent = 'Đã sao chép liên kết!';
        showToast('Đã sao chép liên kết QR: ' + url);
        setTimeout(function () {
          if (btn) btn.textContent = 'Sao chép liên kết thẻ QR';
        }, 2000);
      },
      saveQuickVideo: function (e) {
        e.preventDefault();
        const inp = document.getElementById('quick-vid-input');
        const val = (inp ? inp.value : '').trim();
        if (!val) {
          overrides[currentId] = Object.assign({}, overrides[currentId] || {}, { videoUrl: '' });
          saveOverrides();
          state.videoFeedback = { ok: true, text: 'Đã gỡ liên kết video và cập nhật lại mã QR.' };
          syncBrowserAddressBar();
          render();
          return;
        }
        const pv = parseVideoUrl(val);
        if (!pv || pv.provider === 'invalid') {
          state.videoFeedback = { ok: false, text: 'Liên kết chưa đúng định dạng YouTube hoặc Google Drive.' };
          render();
          return;
        }
        overrides[currentId] = Object.assign({}, overrides[currentId] || {}, { videoUrl: val });
        saveOverrides();
        state.videoFeedback = { ok: true, text: 'Đã gắn video mới vào thẻ và tự động cập nhật mã QR!' };
        syncBrowserAddressBar();
        render();
      },
      clearVideo: function () {
        overrides[currentId] = Object.assign({}, overrides[currentId] || {}, { videoUrl: '' });
        saveOverrides();
        state.videoFeedback = { ok: true, text: 'Đã xóa liên kết video khỏi thẻ này.' };
        syncBrowserAddressBar();
        render();
      },
      answerQuiz: function (qi, oi) {
        if (state.quizAns[qi] !== undefined) return;
        state.quizAns[qi] = oi;
        render();
      },
      resetQuiz: function () {
        state.quizAns = {};
        render();
      },
      openEdit: function () {
        state.editOpen = true;
        render();
      },
      closeEdit: function () {
        state.editOpen = false;
        render();
      },
      saveEdit: function (e) {
        e.preventDefault();
        const img = (document.getElementById('ed-img').value || '').trim();
        const vid = (document.getElementById('ed-vid').value || '').trim();
        const errBox = document.getElementById('ed-err');
        if (img && !isSafeImageUrl(img)) {
          if (errBox) { errBox.textContent = 'Đường dẫn ảnh phải bắt đầu bằng https:// hoặc http://.'; errBox.classList.remove('hidden'); }
          return;
        }
        if (vid) {
          const pv = parseVideoUrl(vid);
          if (!pv || pv.provider === 'invalid') {
            if (errBox) { errBox.textContent = 'Liên kết video chỉ hỗ trợ YouTube hoặc Google Drive hợp lệ.'; errBox.classList.remove('hidden'); }
            return;
          }
        }
        const knowledge = [0, 1, 2, 3].map(function (idx) {
          return {
            label: (document.getElementById('ed-kl-' + idx).value || '').trim(),
            detail: (document.getElementById('ed-kd-' + idx).value || '').trim()
          };
        });
        overrides[currentId] = {
          title: (document.getElementById('ed-title').value || '').trim(),
          region: (document.getElementById('ed-region').value || '').trim(),
          shortDesc: (document.getElementById('ed-desc').value || '').trim(),
          keyTakeaway: (document.getElementById('ed-key').value || '').trim(),
          image: img,
          videoUrl: vid,
          knowledge: knowledge
        };
        saveOverrides();
        state.editOpen = false;
        syncBrowserAddressBar();
        render();
        showToast('Đã lưu thẻ #' + currentId + ' và sinh lại mã QR mới.');
      },
      resetCard: function () {
        delete overrides[currentId];
        saveOverrides();
        state.editOpen = false;
        syncBrowserAddressBar();
        render();
        showToast('Đã khôi phục nội dung mặc định cho thẻ #' + currentId + '.');
      },
      openPrint: function () {
        state.printOpen = true;
        render();
      },
      closePrint: function () {
        if (state.pdfBusy) return;
        state.printOpen = false;
        render();
      },
      printBrowser: function (scope) {
        preparePrintArea(scope);
        state.printOpen = false;
        render();
        setTimeout(function () { window.print(); }, 280);
      },
      exportPdf: function (scope) {
        if (!window.html2pdf) {
          showToast('Đang tải thư viện xuất PDF, vui lòng dùng nút In trực tiếp.');
          return;
        }
        state.pdfBusy = true;
        state.pdfStatus = scope === 'single'
          ? 'Đang đóng gói PDF thẻ #' + currentId + '...'
          : 'Đang chuẩn bị xuất 30 trang PDF A4 ngang...';
        render();

        preparePrintArea(scope);
        const area = document.getElementById('print-area');
        area.style.display = 'block';
        area.style.position = 'fixed';
        area.style.left = '-9999px';
        area.style.top = '0';
        area.style.width = '297mm';
        area.style.zIndex = '-1';

        const pages = Array.prototype.slice.call(area.querySelectorAll('.pdf-page'));
        const filename = scope === 'single'
          ? 'tri-dia-the-TN' + currentId + '-A4.pdf'
          : 'tri-dia-bo-30-the-ktxh-viet-nam-A4.pdf';

        const pdfOpt = {
          margin: 0,
          filename: filename,
          image: { type: 'jpeg', quality: 0.95 },
          html2canvas: {
            scale: 2,
            useCORS: true,
            logging: false,
            width: 1122,
            height: 790,
            windowWidth: 1122,
            scrollX: 0,
            scrollY: 0,
            backgroundColor: '#FFFFFF'
          },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' },
          pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
        };

        setTimeout(function () {
          if (!pages.length) {
            area.removeAttribute('style');
            state.pdfBusy = false;
            render();
            return;
          }

          // Render strictly 1 .pdf-page per PDF page to guarantee zero card slicing and avoid browser max-canvas-height limits
          (async function () {
            try {
              if (pages.length === 1) {
                await window.html2pdf().set(pdfOpt).from(pages[0]).save();
              } else {
                const statusEl0 = document.getElementById('pdf-status-text');
                if (statusEl0) {
                  statusEl0.textContent = 'Đang xuất trang 1 / ' + pages.length + ' (khổ A4 ngang)...';
                }
                const pdf = await window.html2pdf().set(pdfOpt).from(pages[0]).toPdf().get('pdf');
                for (let i = 1; i < pages.length; i++) {
                  const statusEl = document.getElementById('pdf-status-text');
                  if (statusEl) {
                    statusEl.textContent = 'Đang xuất trang ' + (i + 1) + ' / ' + pages.length + ' (khổ A4 ngang)...';
                  }
                  const canvas = await window.html2pdf().set(pdfOpt).from(pages[i]).toCanvas().get('canvas');
                  const imgData = canvas.toDataURL('image/jpeg', 0.95);
                  const imgHeight = Math.min(210, (canvas.height * 297) / canvas.width);
                  pdf.addPage('a4', 'landscape');
                  pdf.addImage(imgData, 'JPEG', 0, 0, 297, imgHeight);
                }
                pdf.save(filename);
              }
              area.removeAttribute('style');
              state.pdfBusy = false;
              state.pdfStatus = '';
              render();
              showToast('Đã xuất tệp PDF khổ A4 ngang thành công!');
            } catch (err) {
              area.removeAttribute('style');
              state.pdfBusy = false;
              state.pdfStatus = '';
              render();
              showToast('Có lỗi khi tạo PDF, vui lòng thử nút In trực tiếp.');
            }
          })();
        }, 350);
      },
      downloadHtmlCopy: function () {
        const clone = document.documentElement.cloneNode(true);
        const shell = clone.querySelector('#app-shell');
        if (shell) shell.innerHTML = '';
        const pArea = clone.querySelector('#print-area');
        if (pArea) { pArea.innerHTML = ''; pArea.removeAttribute('style'); }
        clone.querySelectorAll('head style').forEach(function (st) {
          if (st.textContent && st.textContent.indexOf('--tw-') !== -1) st.remove();
        });
        const docHtml = '<!doctype html>\\n' + clone.outerHTML;
        const blob = new Blob([docHtml], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'index.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('Đã tải tệp index.html hoàn chỉnh.');
      }
    };

    // Keyboard shortcuts (Left/Right arrows to switch cards)
    document.addEventListener('keydown', function (e) {
      if (state.editOpen || state.printOpen || isQrMode) return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') window.appActions.stepCard(1);
      else if (e.key === 'ArrowLeft') window.appActions.stepCard(-1);
    });

    // ==================== MAIN RENDER ====================
    function render() {
      const card = getCard(currentId);
      const allCards = getAllCards();
      const shareUrl = getShareUrl(card, true);
      const pv = parseVideoUrl(card.videoUrl);
      const hasValidVideo = Boolean(pv && pv.provider !== 'invalid');
      const currentIdx = allCards.findIndex(function (c) { return c.id === currentId; });
      const videoCount = allCards.filter(function (c) {
        const p = parseVideoUrl(c.videoUrl);
        return Boolean(p && p.provider !== 'invalid');
      }).length;

      const q = state.search.trim().toLowerCase();
      const filtered = allCards.filter(function (c) {
        if (state.category !== 'all' && c.category !== state.category) return false;
        if (!q) return true;
        return c.id.includes(q) || ('tn' + c.id).includes(q) || c.title.toLowerCase().includes(q) || c.region.toLowerCase().includes(q) || c.shortDesc.toLowerCase().includes(q);
      });

      const letters = ['A', 'B', 'C', 'D'];
      const answeredCount = Object.keys(state.quizAns).length;
      const correctCount = card.quiz.reduce(function (acc, item, i) {
        return acc + (state.quizAns[i] === item.correctIndex ? 1 : 0);
      }, 0);

      document.getElementById('app-shell').innerHTML = \`
        <div class="min-h-screen bg-[#FFFDF9] text-[#2B1B0E] flex flex-col">
          \${!isQrMode ? \`
          <header class="sticky top-0 z-30 border-b border-amber-200/80 bg-[#FFFDF9]/95 backdrop-blur-sm">
            <div class="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
              <button type="button" onclick="appActions.setViewMode('studio')" class="font-display text-xl font-extrabold tracking-tight text-[#2B1B0E] whitespace-nowrap shrink-0 hover:text-orange-700 transition-colors">Trí Địa</button>
              <nav aria-label="Điều hướng chính" class="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C3D22]">
                <button type="button" onclick="appActions.setViewMode('studio')" class="whitespace-nowrap shrink-0 pb-0.5 transition-colors \${state.viewMode === 'studio' ? 'text-[#2B1B0E] font-semibold border-b-2 border-orange-600' : 'hover:text-[#2B1B0E]'}">Học theo thẻ</button>
                <button type="button" onclick="appActions.setViewMode('grid')" class="whitespace-nowrap shrink-0 pb-0.5 transition-colors \${state.viewMode === 'grid' ? 'text-[#2B1B0E] font-semibold border-b-2 border-orange-600' : 'hover:text-[#2B1B0E]'}">Danh sách 30 thẻ</button>
                <button type="button" onclick="appActions.setQrMode(true)" class="whitespace-nowrap shrink-0 pb-0.5 hover:text-[#2B1B0E] transition-colors">Chế độ quét QR</button>
                <button type="button" onclick="appActions.downloadHtmlCopy()" class="whitespace-nowrap shrink-0 pb-0.5 hover:text-[#2B1B0E] transition-colors">Tải index.html</button>
              </nav>
              <div class="flex items-center gap-3 shrink-0">
                <button type="button" onclick="appActions.openPrint()" class="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-700 whitespace-nowrap shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                  <span>In / Xuất PDF</span>
                </button>
              </div>
            </div>
          </header>\` : \`
          <div class="border-b border-amber-200 bg-amber-50/75 px-4 py-2.5 text-center">
            <div class="mx-auto flex max-w-4xl items-center justify-between gap-3">
              <span class="truncate text-[11px] font-bold tracking-wider text-amber-950">\${esc(BRAND_LABEL)}</span>
              <span class="font-mono-num shrink-0 text-xs font-bold text-orange-700">Thẻ #\${card.id}</span>
            </div>
          </div>\`}

          <main class="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
            \${!isQrMode ? \`
            <div class="mb-5 flex flex-wrap items-center gap-2 md:hidden">
              <button type="button" onclick="appActions.setViewMode('studio')" class="rounded-lg px-3 py-1.5 text-xs font-semibold \${state.viewMode === 'studio' ? 'bg-orange-600 text-white' : 'border border-amber-200 bg-white text-amber-950'}">Học theo thẻ</button>
              <button type="button" onclick="appActions.setViewMode('grid')" class="rounded-lg px-3 py-1.5 text-xs font-semibold \${state.viewMode === 'grid' ? 'bg-orange-600 text-white' : 'border border-amber-200 bg-white text-amber-950'}">30 thẻ</button>
              <button type="button" onclick="appActions.setQrMode(true)" class="rounded-lg border border-amber-200 bg-white px-3 py-1.5 text-xs font-semibold text-amber-950">Chế độ QR</button>
              <button type="button" onclick="appActions.downloadHtmlCopy()" class="rounded-lg border border-amber-200 bg-white px-3 py-1.5 text-xs font-semibold text-amber-950">Tải HTML</button>
            </div>

            <div class="mb-6 flex flex-col gap-3 border-b border-amber-200/75 pb-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 class="font-display text-2xl font-bold tracking-tight text-[#2B1B0E] sm:text-3xl">\${esc(TOPIC_NAME)}</h1>
                <div class="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B4A2D]">
                  <span class="font-mono-num font-semibold text-orange-800">30 thẻ học tập</span>
                  <span aria-hidden="true">·</span>
                  <span>Lật 3D hai mặt</span>
                  <span aria-hidden="true">·</span>
                  <span>Mã QR không cần máy chủ</span>
                  \${videoCount > 0 ? \`<span aria-hidden="true">·</span><span class="font-mono-num font-medium text-amber-900">\${videoCount} thẻ đã gắn video</span>\` : ''}
                </div>
              </div>
              \${state.viewMode === 'studio' ? \`
              <div class="flex flex-wrap items-center gap-2">
                <button type="button" onclick="appActions.openEdit()" class="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50/90 px-3.5 py-2 text-xs font-semibold text-amber-950 transition-colors hover:bg-amber-100 whitespace-nowrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#EA580C" stroke-width="2" class="h-3.5 w-3.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                  Sửa nội dung &amp; Ảnh/Video
                </button>
                <div class="inline-flex items-center rounded-lg border border-amber-200 bg-white p-0.5">
                  <button type="button" \${currentIdx <= 0 ? 'disabled' : ''} onclick="appActions.stepCard(-1)" aria-label="Thẻ trước" class="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#2B1B0E] hover:bg-amber-50 disabled:opacity-35">‹</button>
                  <span class="font-mono-num px-2.5 text-xs font-bold text-[#2B1B0E]">#\${card.id} / 30</span>
                  <button type="button" \${currentIdx >= allCards.length - 1 ? 'disabled' : ''} onclick="appActions.stepCard(1)" aria-label="Thẻ tiếp theo" class="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#2B1B0E] hover:bg-amber-50 disabled:opacity-35">›</button>
                </div>
              </div>\` : ''}
            </div>\` : ''}

            \${(isQrMode || state.viewMode === 'studio') ? \`
            <div class="\${isQrMode ? 'mx-auto grid max-w-5xl grid-cols-1 items-start gap-7 lg:grid-cols-12' : 'grid grid-cols-1 items-start gap-6 lg:grid-cols-12'}">
              \${!isQrMode ? \`
              <aside class="lg:col-span-3 flex flex-col gap-3 rounded-2xl border border-amber-200/80 bg-white p-4">
                <input id="sidebar-search" type="search" value="\${esc(state.search)}" oninput="appActions.setSearch(this.value)" placeholder="Tìm theo tên, vùng, số thẻ..." class="w-full rounded-xl border border-amber-200 bg-[#FFFDF9] px-3.5 py-2 text-sm text-[#2B1B0E] placeholder:text-amber-900/45 focus:border-orange-500 focus:bg-white focus:outline-none" />
                <div class="flex flex-wrap gap-1">
                  \${CATEGORIES.map(function (cat) {
                    const active = state.category === cat.id;
                    return \`<button type="button" onclick="appActions.setCategory('\${cat.id}')" class="rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap \${active ? 'bg-orange-600 text-white' : 'bg-amber-50/90 text-amber-950 hover:bg-amber-100'}">\${esc(cat.shortLabel)}</button>\`;
                  }).join('')}
                </div>
                <div class="deck-scroll max-h-[340px] space-y-1 overflow-y-auto pr-1 lg:max-h-[550px]">
                  \${filtered.length === 0 ? '<div class="py-8 text-center text-xs text-amber-900/65">Không tìm thấy thẻ phù hợp.</div>' : filtered.map(function (c) {
                    const isSel = c.id === currentId;
                    const pvid = parseVideoUrl(c.videoUrl);
                    const hasV = Boolean(pvid && pvid.provider !== 'invalid');
                    const isEd = Boolean(overrides[c.id]);
                    return \`<button type="button" onclick="appActions.selectCard('\${c.id}')" class="flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors \${isSel ? 'border-orange-500 bg-amber-50/90' : 'border-transparent hover:border-amber-200 hover:bg-amber-50/40'}">
                      <span class="font-mono-num mt-0.5 text-xs font-bold \${isSel ? 'text-orange-700' : 'text-amber-800/70'}">#\${c.id}</span>
                      <div class="min-w-0 flex-1">
                        <div class="text-[13px] font-semibold leading-snug text-[#2B1B0E]">\${esc(c.title)}</div>
                        \${(hasV || isEd) ? \`<div class="mt-0.5 flex items-center gap-2 text-[11px] text-amber-800/75">\${hasV ? '<span class="text-orange-700 font-medium">Có video</span>' : ''}\${isEd ? '<span>Đã chỉnh sửa</span>' : ''}</div>\` : ''}
                      </div>
                    </button>\`;
                  }).join('')}
                </div>
              </aside>\` : ''}

              <div class="\${isQrMode ? 'lg:col-span-12 grid grid-cols-1 items-start gap-7 lg:grid-cols-12' : 'lg:col-span-9 grid grid-cols-1 items-start gap-6 xl:grid-cols-12'}">
                <!-- 3D FLIP CARD -->
                <div class="\${isQrMode ? 'lg:col-span-5' : 'xl:col-span-5'} flex flex-col items-center">
                  <div class="card-scene w-full max-w-[440px] h-[595px]">
                    <div onclick="appActions.toggleFlip()" class="card-flipper cursor-pointer \${state.flipped ? 'is-flipped' : ''}">
                      <!-- FRONT -->
                      <article class="card-face card-front-surface relative flex flex-col overflow-hidden rounded-2xl border border-amber-200/90 shadow-lg">
                        \${FRONT_WM}
                        <div class="relative z-10 flex items-center justify-between gap-2 border-b border-amber-200/75 bg-white/75 px-4 py-2.5">
                          <span class="truncate text-[10px] font-bold tracking-wider text-amber-900">\${esc(BRAND_LABEL)}</span>
                          <span class="font-mono-num shrink-0 text-xs font-bold text-orange-700">#\${card.id}</span>
                        </div>
                        <div class="relative z-10 mx-4 mt-3.5 h-44 overflow-hidden rounded-xl border border-amber-200/75 sm:h-48">
                          \${renderMediaHtml(card)}
                          <div class="pointer-events-none absolute inset-x-0 bottom-0 px-3.5 pb-2.5 pt-8" style="background:linear-gradient(to top, rgba(28,25,23,0.75), rgba(28,25,23,0))">
                            <div class="flex items-center justify-between text-[11px] font-medium text-amber-100">
                              <span class="truncate">\${esc(card.topic)}</span>
                              \${hasValidVideo ? '<span class="shrink-0 text-amber-200">Có video</span>' : ''}
                            </div>
                          </div>
                        </div>
                        <div class="relative z-10 flex flex-1 flex-col justify-between px-5 pb-4 pt-3.5">
                          <div>
                            <h2 class="font-display text-[19px] font-bold leading-snug text-[#2B1B0E]">\${esc(card.title)}</h2>
                            <div class="mt-1.5 text-xs font-medium text-amber-900/80">Phạm vi: \${esc(card.region)}</div>
                            <p class="mt-2.5 text-[13.5px] leading-relaxed text-[#4A321F]">\${esc(card.shortDesc)}</p>
                          </div>
                          <div class="mt-3 rounded-lg border border-amber-300/80 border-l-4 border-l-orange-500 bg-amber-50/95 px-3.5 py-2.5">
                            <div class="text-[11px] font-bold tracking-wide text-orange-800">Ghi nhớ trọng tâm</div>
                            <p class="mt-0.5 text-[12.5px] font-medium leading-snug text-[#3B2412]">\${esc(card.keyTakeaway)}</p>
                          </div>
                          <div class="mt-2.5 flex items-center justify-between text-[11px] text-amber-900/70">
                            <span>Thẻ #\${card.id} / 30</span>
                            <span class="font-semibold text-orange-700">Nhấn để lật xem mã QR ↻</span>
                          </div>
                        </div>
                      </article>

                      <!-- BACK -->
                      <article class="card-face card-face-back card-back-surface relative flex flex-col overflow-hidden rounded-2xl border border-amber-300/90 shadow-lg">
                        \${BACK_WM}
                        <div class="relative z-10 flex items-center justify-between gap-2 border-b border-amber-300/70 bg-white/65 px-4 py-2.5">
                          <span class="truncate text-[10px] font-bold tracking-wider text-amber-900">\${esc(BRAND_LABEL)}</span>
                          <span class="font-mono-num shrink-0 text-xs font-bold text-orange-700">#\${card.id}</span>
                        </div>
                        <div class="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-4 text-center">
                          <div class="text-xs font-semibold text-amber-900/80">\${esc(card.topic)}</div>
                          <div style="position:relative;display:inline-block;padding:17px;margin:10px 0;">
                            <div class="rounded-2xl border-2 border-amber-500/85 bg-white p-4 shadow-sm" style="position:relative;z-index:5;">
                              <div id="live-qr" class="flex h-[196px] w-[196px] items-center justify-center"></div>
                            </div>
                            \${qrCornersHtml(false)}
                          </div>
                          <h3 class="font-display max-w-[320px] text-lg font-bold leading-snug text-[#2B1B0E]">\${esc(card.title)}</h3>
                          <p class="mt-1.5 max-w-[300px] text-xs leading-relaxed text-[#5C3D22]">Quét mã QR bằng camera điện thoại để mở trực tiếp thẻ #\${card.id}, xem video minh họa và làm trắc nghiệm nhanh.</p>
                          <button id="copy-link-btn" type="button" onclick="appActions.copyLink(event)" class="mt-4 rounded-lg border border-amber-400 bg-white px-4 py-2 text-xs font-semibold text-amber-950 transition-colors hover:bg-amber-50">Sao chép liên kết thẻ QR</button>
                        </div>
                        <div class="relative z-10 flex items-center justify-between gap-2 border-t border-amber-300/60 bg-white/45 px-4 py-2.5 text-[10.5px] text-amber-900/75">
                          <span class="truncate font-mono-num">flashcard-KTXH-vn-edu.pages.dev/?card=TN\${card.id}</span>
                          <span class="shrink-0 font-semibold text-orange-700">Lật mặt trước ↻</span>
                        </div>
                      </article>
                    </div>
                  </div>

                  <div class="mt-3.5 flex items-center justify-center gap-2">
                    <button type="button" onclick="appActions.toggleFlip()" class="rounded-lg border border-amber-300 bg-white px-4 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-50 whitespace-nowrap">\${state.flipped ? 'Lật về mặt trước' : 'Lật mặt sau (Mã QR)'}</button>
                  </div>
                </div>

                <!-- 3 TABS DETAIL PANEL -->
                <div class="\${isQrMode ? 'lg:col-span-7' : 'xl:col-span-7'}">
                  <section class="flex flex-col rounded-2xl border border-amber-200/80 bg-white">
                    <div class="border-b border-amber-100 p-3 sm:px-5">
                      <div class="grid grid-cols-3 gap-1 rounded-xl bg-amber-50/90 p-1">
                        <button type="button" onclick="appActions.setTab('knowledge')" class="rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap sm:text-sm \${state.tab === 'knowledge' ? 'bg-white text-[#2B1B0E] shadow-sm' : 'text-amber-900/75 hover:text-[#2B1B0E]'}">Kiến thức</button>
                        <button type="button" onclick="appActions.setTab('video')" class="rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap sm:text-sm \${state.tab === 'video' ? 'bg-white text-[#2B1B0E] shadow-sm' : 'text-amber-900/75 hover:text-[#2B1B0E]'}">Video minh họa</button>
                        <button type="button" onclick="appActions.setTab('quiz')" class="rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap sm:text-sm \${state.tab === 'quiz' ? 'bg-white text-[#2B1B0E] shadow-sm' : 'text-amber-900/75 hover:text-[#2B1B0E]'}">Trắc nghiệm (\${card.quiz.length})</button>
                      </div>
                    </div>

                    <div class="p-5 sm:p-6">
                      \${state.tab === 'knowledge' ? \`
                      <div>
                        <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-amber-100 pb-4">
                          <h3 class="font-display text-lg font-bold text-[#2B1B0E]">4 khía cạnh trọng tâm</h3>
                          <span class="text-xs text-amber-900/65">Thẻ #\${card.id} · \${esc(card.region)}</span>
                        </div>
                        <div class="mt-4 divide-y divide-amber-100">
                          \${card.knowledge.map(function (kp, idx) {
                            return \`<div class="flex gap-4 py-4 first:pt-1 last:pb-1">
                              <div class="font-mono-num flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-xs font-bold text-orange-800">0\${idx + 1}</div>
                              <div class="min-w-0 flex-1">
                                <h4 class="font-display text-[15px] font-semibold text-[#2B1B0E]">\${esc(kp.label)}</h4>
                                <p class="mt-1 text-[14.5px] leading-relaxed text-[#4A321F]">\${esc(kp.detail)}</p>
                              </div>
                            </div>\`;
                          }).join('')}
                        </div>
                      </div>\` : ''}

                      \${state.tab === 'video' ? \`
                      <div class="space-y-5">
                        \${hasValidVideo ? \`
                        <div>
                          <div class="relative aspect-video w-full overflow-hidden rounded-xl border border-amber-200 bg-stone-950">
                            <iframe src="\${esc(pv.embedUrl)}" title="Video minh họa \${esc(card.title)}" class="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                          </div>
                          <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900/75">
                            <span>Nguồn nhúng trực tiếp: <strong class="font-semibold text-[#2B1B0E]">\${esc(pv.provider)}</strong></span>
                            <a href="\${esc(card.videoUrl)}" target="_blank" rel="noopener noreferrer" class="font-semibold text-orange-700 hover:underline">Mở liên kết gốc ↗</a>
                          </div>
                        </div>\` : \`
                        <div class="flex flex-col items-center justify-center rounded-xl border border-dashed border-amber-300 bg-amber-50/55 px-6 py-10 text-center">
                          <h4 class="font-display text-base font-semibold text-[#2B1B0E]">Chưa gắn video cho thẻ #\${card.id}</h4>
                          <p class="mt-1 max-w-md text-xs leading-relaxed text-[#5C3D22]">\${isQrMode ? 'Giáo viên chưa đính kèm liên kết video cho thẻ này. Bạn có thể chuyển sang tab Kiến thức hoặc Trắc nghiệm.' : 'Dán liên kết YouTube hoặc Google Drive vào ô bên dưới để nhúng phát trực tiếp. Mã QR sẽ tự động cập nhật để học sinh quét xem ngay.'}</p>
                        </div>\`}

                        \${!isQrMode ? \`
                        <form onsubmit="appActions.saveQuickVideo(event)" class="rounded-xl border border-amber-200/80 bg-amber-50/45 p-4">
                          <label for="quick-vid-input" class="block text-xs font-bold text-[#2B1B0E]">Cập nhật liên kết YouTube hoặc Google Drive (không tải tệp nặng)</label>
                          <p class="mt-0.5 text-xs text-[#6B4A2D]">Hỗ trợ youtube.com/watch?v=..., youtu.be/..., youtube.com/shorts/... và drive.google.com/file/d/...</p>
                          <div class="mt-3 flex flex-col gap-2 sm:flex-row">
                            <input id="quick-vid-input" type="url" value="\${esc(card.videoUrl)}" placeholder="https://www.youtube.com/watch?v=..." class="flex-1 rounded-lg border border-amber-300 bg-white px-3 py-2 text-sm text-[#2B1B0E] focus:border-orange-500 focus:outline-none" />
                            <div class="flex items-center gap-2 shrink-0">
                              <button type="submit" class="rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700 whitespace-nowrap">Lưu &amp; cập nhật QR</button>
                              \${card.videoUrl ? '<button type="button" onclick="appActions.clearVideo()" class="rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs font-semibold text-red-700 hover:bg-amber-50">Gỡ</button>' : ''}
                            </div>
                          </div>
                          \${state.videoFeedback ? \`<p class="mt-2.5 text-xs font-semibold \${state.videoFeedback.ok ? 'text-emerald-800' : 'text-red-700'}">\${esc(state.videoFeedback.text)}</p>\` : ''}
                        </form>\` : ''}
                      </div>\` : ''}

                      \${state.tab === 'quiz' ? \`
                      <div>
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 pb-4">
                          <div>
                            <h3 class="font-display text-lg font-bold text-[#2B1B0E]">Kiểm tra nhanh kiến thức</h3>
                            <p class="text-xs text-[#6B4A2D]">Chọn đáp án đúng để xem kết quả và giải thích ngay lập tức.</p>
                          </div>
                          <div class="flex items-center gap-3">
                            <span class="font-mono-num text-sm font-bold text-orange-800">Đúng: \${correctCount}/\${card.quiz.length}</span>
                            \${answeredCount > 0 ? '<button type="button" onclick="appActions.resetQuiz()" class="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-950 hover:bg-amber-50">Làm lại</button>' : ''}
                          </div>
                        </div>
                        <div class="mt-4 space-y-6">
                          \${card.quiz.map(function (item, qi) {
                            const chosen = state.quizAns[qi];
                            const isAns = chosen !== undefined;
                            const isRight = chosen === item.correctIndex;
                            return \`<div class="border-b border-amber-100 pb-6 last:border-b-0 last:pb-0">
                              <p class="font-display text-[15px] font-semibold leading-snug text-[#2B1B0E]"><span class="font-mono-num mr-1.5 text-orange-700">Câu \${qi + 1}.</span>\${esc(item.question)}</p>
                              <div class="mt-3 grid grid-cols-1 gap-2">
                                \${item.options.map(function (opt, oi) {
                                  let cls = 'border-amber-200/90 bg-white text-[#3B2412] hover:border-orange-400 hover:bg-amber-50/60';
                                  if (isAns) {
                                    if (oi === item.correctIndex) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                                    else if (chosen === oi) cls = 'border-red-400 bg-red-50 text-red-950';
                                    else cls = 'border-amber-100 bg-amber-50/25 text-amber-900/55';
                                  }
                                  return \`<button type="button" \${isAns ? 'disabled' : ''} onclick="appActions.answerQuiz(\${qi}, \${oi})" class="flex items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors \${cls}">
                                    <span class="font-mono-num mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-current/25 text-xs font-bold">\${letters[oi]}</span>
                                    <span class="flex-1 leading-snug">\${esc(opt)}</span>
                                  </button>\`;
                                }).join('')}
                              </div>
                              \${isAns ? \`<div class="mt-3 rounded-xl border px-4 py-3 text-xs leading-relaxed \${isRight ? 'border-emerald-200 bg-emerald-50/75 text-emerald-950' : 'border-amber-300 bg-amber-50/90 text-[#3B2412]'}">
                                <div class="font-bold">\${isRight ? '✓ Chính xác!' : '✕ Chưa chính xác — Đáp án đúng là ' + letters[item.correctIndex] + '.'}</div>
                                <p class="mt-1">\${esc(item.explanation)}</p>
                              </div>\` : ''}
                            </div>\`;
                          }).join('')}
                        </div>
                      </div>\` : ''}
                    </div>
                  </section>

                  \${isQrMode ? \`
                  <div class="mt-5 flex items-center justify-between rounded-xl border border-amber-200/75 bg-amber-50/50 px-4 py-3 text-xs text-[#5C3D22]">
                    <span>Đang xem trực tiếp thẻ #\${card.id} qua mã QR.</span>
                    <button type="button" onclick="appActions.setQrMode(false)" class="font-semibold text-orange-700 hover:underline whitespace-nowrap">Mở đầy đủ 30 thẻ</button>
                  </div>\` : ''}
                </div>
              </div>
            </div>\` : \`
            <!-- 30-CARD EDITORIAL GRID VIEW -->
            <section class="space-y-5">
              <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div class="flex flex-wrap gap-1.5">
                  \${CATEGORIES.map(function (cat) {
                    const active = state.category === cat.id;
                    return \`<button type="button" onclick="appActions.setCategory('\${cat.id}')" class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap \${active ? 'bg-orange-600 text-white' : 'border border-amber-200 bg-white text-amber-950 hover:bg-amber-50'}">\${esc(cat.label)}</button>\`;
                  }).join('')}
                </div>
                <input id="grid-search" type="search" value="\${esc(state.search)}" oninput="appActions.setSearch(this.value)" placeholder="Lọc nhanh trong 30 thẻ..." class="w-full sm:w-72 rounded-xl border border-amber-200 bg-white px-3.5 py-2 text-sm text-[#2B1B0E] focus:border-orange-500 focus:outline-none" />
              </div>

              <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                \${filtered.map(function (c) {
                  const catMeta = CATEGORIES.find(function (x) { return x.id === c.category; });
                  const pvid = parseVideoUrl(c.videoUrl);
                  const hasV = Boolean(pvid && pvid.provider !== 'invalid');
                  return \`<article onclick="appActions.selectCard('\${c.id}')" class="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-amber-200/80 bg-white transition-all hover:border-orange-400 hover:shadow-md">
                    <div class="relative h-40 w-full overflow-hidden border-b border-amber-100">
                      \${renderMediaHtml(c)}
                      <div class="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-2.5 pt-8" style="background:linear-gradient(to top, rgba(28,25,23,0.72), rgba(28,25,23,0))">
                        <div class="flex items-center justify-between text-xs text-amber-100">
                          <span class="font-mono-num font-bold">#\${c.id}</span>
                          <span>\${esc(catMeta ? catMeta.shortLabel : '')}</span>
                        </div>
                      </div>
                    </div>
                    <div class="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <h2 class="font-display text-base font-bold leading-snug text-[#2B1B0E] group-hover:text-orange-700 transition-colors">\${esc(c.title)}</h2>
                        <div class="mt-1 text-xs text-[#6B4A2D] line-clamp-1">\${esc(c.region)}</div>
                        <p class="mt-2 text-xs leading-relaxed text-[#4A321F] line-clamp-2">\${esc(c.shortDesc)}</p>
                      </div>
                      <div class="mt-3.5 flex items-center justify-between border-t border-amber-100 pt-2.5 text-xs text-[#6B4A2D]">
                        <span>4 ý trọng tâm · \${c.quiz.length} câu trắc nghiệm\${hasV ? ' · Có video' : ''}</span>
                        <span class="font-semibold text-orange-700">Mở thẻ →</span>
                      </div>
                    </div>
                  </article>\`;
                }).join('')}
              </div>
            </section>\`}
          </main>

          \${!isQrMode ? \`
          <footer class="mt-10 border-t border-amber-200/70 bg-amber-50/35">
            <div class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-4 text-xs text-[#6B4A2D] sm:px-6 lg:px-8">
              <span>\${esc(TOPIC_NAME)} · Bộ 30 thẻ học tập tương tác tích hợp mã QR</span>
              <div class="flex items-center gap-4">
                <button type="button" onclick="appActions.downloadHtmlCopy()" class="font-semibold text-orange-700 hover:underline">Tải tệp index.html đơn</button>
                <button type="button" onclick="appActions.openPrint()" class="font-semibold text-orange-700 hover:underline">In A4 hai mặt / Xuất PDF</button>
              </div>
            </div>
          </footer>\` : ''}

          <!-- EDIT MODAL -->
          \${state.editOpen ? \`
          <div role="dialog" aria-modal="true" class="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/55 p-4 backdrop-blur-xs">
            <div class="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-amber-200 bg-[#FFFDF9] shadow-2xl">
              <div class="flex items-center justify-between border-b border-amber-200/80 bg-amber-50/75 px-6 py-4">
                <div>
                  <h2 class="font-display text-lg font-bold text-[#2B1B0E]">Chỉnh sửa thẻ #\${card.id}</h2>
                  <p class="text-xs text-[#6B4A2D]">Mọi thay đổi được lưu cục bộ và tự động mã hóa vào mã QR mới.</p>
                </div>
                <button type="button" onclick="appActions.closeEdit()" class="flex h-9 w-9 items-center justify-center rounded-lg text-amber-900 hover:bg-amber-100">✕</button>
              </div>
              <form onsubmit="appActions.saveEdit(event)" class="deck-scroll flex-1 space-y-4 overflow-y-auto px-6 py-5">
                <div id="ed-err" class="hidden rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-800"></div>
                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label class="block text-xs font-bold text-[#2B1B0E]">Tên thẻ</label>
                    <input id="ed-title" type="text" required value="\${esc(card.title)}" class="mt-1.5 w-full rounded-lg border border-amber-300 bg-white px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-[#2B1B0E]">Phạm vi / Vùng miền</label>
                    <input id="ed-region" type="text" required value="\${esc(card.region)}" class="mt-1.5 w-full rounded-lg border border-amber-300 bg-white px-3 py-2 text-sm" />
                  </div>
                </div>
                <div>
                  <label class="block text-xs font-bold text-[#2B1B0E]">Mô tả ngắn</label>
                  <textarea id="ed-desc" rows="2" class="mt-1.5 w-full rounded-lg border border-amber-300 bg-white px-3 py-2 text-sm">\${esc(card.shortDesc)}</textarea>
                </div>
                <div>
                  <label class="block text-xs font-bold text-[#2B1B0E]">Ghi nhớ trọng tâm</label>
                  <textarea id="ed-key" rows="2" class="mt-1.5 w-full rounded-lg border border-amber-300 bg-white px-3 py-2 text-sm">\${esc(card.keyTakeaway)}</textarea>
                </div>
                <div class="grid grid-cols-1 gap-4 rounded-xl border border-amber-200/80 bg-amber-50/45 p-4 sm:grid-cols-2">
                  <div>
                    <label class="block text-xs font-bold text-[#2B1B0E]">URL hình ảnh minh họa (để trống để dùng đồ họa SVG)</label>
                    <input id="ed-img" type="text" value="\${esc(card.image)}" placeholder="https://..." class="mt-1 w-full rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-[#2B1B0E]">Liên kết Video (YouTube / Google Drive)</label>
                    <input id="ed-vid" type="text" value="\${esc(card.videoUrl)}" placeholder="https://www.youtube.com/watch?v=..." class="mt-1 w-full rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs" />
                  </div>
                </div>
                <div>
                  <div class="text-xs font-bold text-[#2B1B0E]">4 khía cạnh kiến thức trọng tâm</div>
                  <div class="mt-2 space-y-2.5">
                    \${card.knowledge.map(function (kp, idx) {
                      return \`<div class="rounded-xl border border-amber-200/75 bg-white p-3">
                        <input id="ed-kl-\${idx}" type="text" value="\${esc(kp.label)}" class="w-full border-b border-amber-100 pb-1 text-xs font-bold text-[#2B1B0E] focus:outline-none" />
                        <textarea id="ed-kd-\${idx}" rows="2" class="mt-1.5 w-full text-xs text-[#4A321F] focus:outline-none">\${esc(kp.detail)}</textarea>
                      </div>\`;
                    }).join('')}
                  </div>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-3 border-t border-amber-200/80 pt-4">
                  \${overrides[card.id] ? '<button type="button" onclick="appActions.resetCard()" class="rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-50">Khôi phục mặc định</button>' : '<span class="text-xs text-amber-900/60">Đang dùng nội dung chuẩn mặc định</span>'}
                  <div class="flex items-center gap-2">
                    <button type="button" onclick="appActions.closeEdit()" class="rounded-lg border border-amber-300 bg-white px-4 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-50">Hủy</button>
                    <button type="submit" class="rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700">Lưu &amp; sinh lại QR</button>
                  </div>
                </div>
              </form>
            </div>
          </div>\` : ''}

          <!-- PRINT / PDF EXPORT MODAL -->
          \${state.printOpen ? \`
          <div role="dialog" aria-modal="true" class="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/55 p-4 backdrop-blur-xs">
            <div class="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-amber-200 bg-[#FFFDF9] shadow-2xl">
              <div class="flex items-center justify-between border-b border-amber-200/80 bg-amber-50/75 px-6 py-4">
                <div>
                  <h2 class="font-display text-lg font-bold text-[#2B1B0E]">In &amp; Xuất PDF khổ A4 ngang (2 mặt gập đôi)</h2>
                  <p class="text-xs text-[#6B4A2D]">Trái là mặt trước, phải là mặt sau chứa mã QR cùng 4 biểu tượng góc, ở giữa có đường nét đứt cắt gập đôi.</p>
                </div>
                <button type="button" \${state.pdfBusy ? 'disabled' : ''} onclick="appActions.closePrint()" class="flex h-9 w-9 items-center justify-center rounded-lg text-amber-900 hover:bg-amber-100 disabled:opacity-40">✕</button>
              </div>
              <div class="deck-scroll flex-1 overflow-y-auto px-6 py-5">
                <div class="mb-2 flex items-center justify-between text-xs text-[#6B4A2D]">
                  <span class="font-semibold text-[#2B1B0E]">Xem trước bản in A4 ngang — Thẻ #\${card.id}</span>
                  <span>297 × 210 mm · Giữ nguyên màu nền &amp; họa tiết</span>
                </div>
                \${buildA4SheetHtml(card, 'preview-qr', true)}
                \${state.pdfBusy ? \`<div class="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-950"><span id="pdf-status-text">\${esc(state.pdfStatus || 'Đang đóng gói tệp PDF khổ A4 ngang, vui lòng đợi trong giây lát...')}</span></div>\` : ''}
                <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div class="rounded-xl border border-amber-200 bg-white p-4">
                    <h3 class="font-display text-sm font-bold text-[#2B1B0E]">In trực tiếp / Lưu PDF từ trình duyệt</h3>
                    <p class="mt-1 text-xs leading-relaxed text-[#6B4A2D]">Sắc nét chuẩn vector. Khi in chọn khổ ngang (Landscape) và bật tùy chọn Đồ họa nền (Background graphics).</p>
                    <div class="mt-3.5 flex flex-wrap gap-2">
                      <button type="button" \${state.pdfBusy ? 'disabled' : ''} onclick="appActions.printBrowser('single')" class="rounded-lg bg-orange-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-orange-700 disabled:opacity-50">In thẻ #\${card.id}</button>
                      <button type="button" \${state.pdfBusy ? 'disabled' : ''} onclick="appActions.printBrowser('all')" class="rounded-lg border border-orange-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-orange-900 hover:bg-amber-100 disabled:opacity-50">In cả 30 thẻ</button>
                    </div>
                  </div>
                  <div class="rounded-xl border border-amber-200 bg-white p-4">
                    <h3 class="font-display text-sm font-bold text-[#2B1B0E]">Tải tệp PDF tự động (.pdf)</h3>
                    <p class="mt-1 text-xs leading-relaxed text-[#6B4A2D]">Xuất thẳng tệp PDF khổ A4 ngang chia 2 nửa có sẵn mã QR để gửi in màu ngay.</p>
                    <div class="mt-3.5 flex flex-wrap gap-2">
                      <button type="button" \${state.pdfBusy ? 'disabled' : ''} onclick="appActions.exportPdf('single')" class="rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#2B1B0E] hover:bg-amber-50 disabled:opacity-50">Tải PDF thẻ #\${card.id}</button>
                      <button type="button" \${state.pdfBusy ? 'disabled' : ''} onclick="appActions.exportPdf('all')" class="rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#2B1B0E] hover:bg-amber-50 disabled:opacity-50">Tải PDF cả 30 thẻ</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>\` : ''}

          <div id="toast-box" role="status" aria-live="polite" class="hidden"></div>
        </div>
      \`;

      renderQrInto('live-qr', shareUrl, 196);
      if (state.printOpen) {
        renderQrInto('preview-qr', shareUrl, 108);
      }
      renderToast();
    }

    syncBrowserAddressBar();
    render();
  })();
  </script>
</body>
</html>`;
}

export function downloadStandaloneHtml(cards: FlashCard[]): void {
  const html = buildStandaloneSingleHtml(cards);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'index.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
