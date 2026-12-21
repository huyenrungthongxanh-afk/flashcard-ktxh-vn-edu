/**
 * 30 bespoke minimalist flat vector / silhouette SVG illustrations (viewBox="0 0 440 210")
 * harmonized with the warm amber/terracotta editorial palette of the flashcard deck.
 * Zero embedded text/labels; safe for standalone data:image/svg+xml and 2x Canvas PNG rasterization for PDF.
 */

function svgWrap(id: string, c0: string, c1: string, c2: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 210" width="440" height="210" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c0}"/><stop offset="54%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient><radialGradient id="s${id}" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFFBEB" stop-opacity="0.95"/><stop offset="60%" stop-color="#FEF3C7" stop-opacity="0.45"/><stop offset="100%" stop-color="#FEF3C7" stop-opacity="0"/></radialGradient></defs><rect width="440" height="210" fill="url(#g${id})"/>${body}</svg>`;
}

export const CARD_ILLUSTRATIONS: Record<string, string> = {
  // #01 — Cộng đồng các dân tộc Việt Nam: 54 dân tộc đoàn kết trên nền trống đồng & núi non
  '01': svgWrap(
    '01',
    '#FFF7ED',
    '#FED7AA',
    '#EA580C',
    `<circle cx="220" cy="86" r="76" fill="url(#s01)"/>
     <g fill="none" stroke="#9A3412" stroke-opacity="0.2" stroke-width="1.5">
       <circle cx="220" cy="86" r="64" stroke-dasharray="4 4"/>
       <circle cx="220" cy="86" r="48"/>
       <circle cx="220" cy="86" r="32" stroke-dasharray="2 4"/>
       <path d="M220 22 V36 M220 136 V150 M156 86 H170 M270 86 H284 M175 41 L185 51 M255 121 L265 131 M265 41 L255 51 M185 121 L175 131"/>
     </g>
     <path d="M0 156 Q80 112 162 146 Q248 110 338 142 Q395 122 440 138 V210 H0 Z" fill="#C2410C" fill-opacity="0.22"/>
     <path d="M0 176 Q110 154 220 168 Q330 182 440 160 V210 H0 Z" fill="#7C2D12" fill-opacity="0.48"/>
     <g fill="#431407" fill-opacity="0.86">
       <circle cx="116" cy="112" r="10"/><path d="M98 164 C98 138 134 138 134 164 Z"/>
       <circle cx="168" cy="104" r="11"/><path d="M148 162 C148 132 188 132 188 162 Z"/>
       <circle cx="220" cy="96" r="13"/><path d="M196 164 C196 128 244 128 244 164 Z"/>
       <circle cx="272" cy="104" r="11"/><path d="M252 162 C252 132 292 132 292 162 Z"/>
       <circle cx="324" cy="112" r="10"/><path d="M306 164 C306 138 342 138 342 164 Z"/>
     </g>
     <path d="M108 136 Q142 148 158 132 M178 132 Q200 144 208 128 M232 128 Q242 144 262 132 M282 132 Q300 148 332 136" fill="none" stroke="#FEF3C7" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.85"/>
     <rect y="164" width="440" height="46" fill="#431407" fill-opacity="0.58"/>`
  ),

  // #02 — Dân số và phân bố dân cư: Tháp dân số cân đối + dải chữ S chấm mật độ dân cư
  '02': svgWrap(
    '02',
    '#FFFBEB',
    '#FDE68A',
    '#D97706',
    `<circle cx="348" cy="48" r="50" fill="url(#s02)"/>
     <path d="M0 164 Q120 142 230 160 Q340 176 440 150 V210 H0 Z" fill="#92400E" fill-opacity="0.22"/>
     <!-- Population pyramid (left) -->
     <line x1="138" y1="34" x2="138" y2="164" stroke="#78350F" stroke-width="2" stroke-opacity="0.65"/>
     <g rx="3">
       <rect x="118" y="42" width="18" height="9" rx="2" fill="#9A3412"/><rect x="140" y="42" width="18" height="9" rx="2" fill="#C2410C"/>
       <rect x="104" y="55" width="32" height="9" rx="2" fill="#9A3412"/><rect x="140" y="55" width="32" height="9" rx="2" fill="#C2410C"/>
       <rect x="86" y="68" width="50" height="10" rx="2" fill="#7C2D12"/><rect x="140" y="68" width="52" height="10" rx="2" fill="#B45309"/>
       <rect x="66" y="82" width="70" height="11" rx="2" fill="#7C2D12"/><rect x="140" y="82" width="72" height="11" rx="2" fill="#B45309"/>
       <rect x="54" y="97" width="82" height="11" rx="2" fill="#431407"/><rect x="140" y="97" width="84" height="11" rx="2" fill="#9A3412"/>
       <rect x="62" y="112" width="74" height="11" rx="2" fill="#431407"/><rect x="140" y="112" width="75" height="11" rx="2" fill="#9A3412"/>
       <rect x="74" y="127" width="62" height="10" rx="2" fill="#7C2D12"/><rect x="140" y="127" width="62" height="10" rx="2" fill="#B45309"/>
       <rect x="84" y="141" width="52" height="10" rx="2" fill="#9A3412"/><rect x="140" y="141" width="50" height="10" rx="2" fill="#C2410C"/>
     </g>
     <!-- Stylized S-curve distribution + dot density (right) -->
     <path d="M312 24 C328 28 340 36 344 50 C348 64 334 78 326 94 C318 110 338 128 344 146 C348 160 338 176 322 184 C312 188 304 182 308 172 C314 160 324 148 318 134 C312 118 298 104 300 86 C302 68 314 54 306 38 C302 30 306 24 312 24 Z" fill="#7C2D12" fill-opacity="0.22" stroke="#7C2D12" stroke-width="1.5" stroke-opacity="0.45"/>
     <g fill="#7C2D12">
       <circle cx="326" cy="48" r="7.5" fill-opacity="0.88"/><circle cx="334" cy="54" r="4.5" fill-opacity="0.72"/><circle cx="316" cy="54" r="4" fill-opacity="0.65"/>
       <circle cx="316" cy="86" r="3.5" fill-opacity="0.55"/><circle cx="326" cy="108" r="4" fill-opacity="0.6"/>
       <circle cx="332" cy="144" r="7" fill-opacity="0.88"/><circle cx="322" cy="154" r="5" fill-opacity="0.78"/><circle cx="336" cy="156" r="4.2" fill-opacity="0.7"/>
       <circle cx="316" cy="170" r="5.5" fill-opacity="0.8"/>
     </g>
     <g fill="none" stroke="#FEF3C7" stroke-width="1.4" stroke-opacity="0.8">
       <circle cx="326" cy="48" r="13"/><circle cx="332" cy="144" r="12"/>
     </g>
     <rect y="168" width="440" height="42" fill="#431407" fill-opacity="0.45"/>`
  ),

  // #03 — Lao động và việc làm: Kỹ sư/công nhân + bánh răng + đường tăng trưởng chuyển dịch cơ cấu
  '03': svgWrap(
    '03',
    '#FFF7ED',
    '#FDBA74',
    '#C2410C',
    `<circle cx="364" cy="48" r="46" fill="url(#s03)"/>
     <!-- Growth chart bars & arrow (right) -->
     <g fill="#7C2D12" fill-opacity="0.25">
       <rect x="266" y="128" width="24" height="42" rx="3"/>
       <rect x="298" y="108" width="24" height="62" rx="3"/>
       <rect x="330" y="84" width="24" height="86" rx="3"/>
       <rect x="362" y="58" width="24" height="112" rx="3"/>
     </g>
     <path d="M262 120 L308 96 L342 74 L380 42" fill="none" stroke="#FFFBEB" stroke-width="3.2" stroke-linecap="round"/>
     <polygon points="384,38 368,40 378,52" fill="#FFFBEB"/>
     <!-- Subtle gear behind workers -->
     <g transform="translate(154,104)" fill="none" stroke="#9A3412" stroke-opacity="0.28" stroke-width="6">
       <circle r="38" stroke-dasharray="11 9"/>
       <circle r="24" stroke-width="3"/>
     </g>
     <!-- 3 modern workers silhouettes -->
     <g fill="#431407" fill-opacity="0.88">
       <!-- Engineer with hard hat -->
       <path d="M72 90 C72 78 96 78 96 90 Z" fill="#B45309"/>
       <rect x="69" y="89" width="30" height="3.5" rx="1.5" fill="#B45309"/>
       <circle cx="84" cy="99" r="9.5"/>
       <path d="M62 168 C62 132 106 132 106 168 Z"/>
       <!-- Center specialist -->
       <circle cx="154" cy="90" r="12"/>
       <path d="M126 168 C126 124 182 124 182 168 Z"/>
       <polygon points="154,126 149,144 154,150 159,144" fill="#FDE68A"/>
       <!-- Tech worker -->
       <circle cx="222" cy="98" r="10"/>
       <path d="M200 168 C200 132 244 132 244 168 Z"/>
       <rect x="210" y="138" width="24" height="16" rx="2" fill="#FDE68A" fill-opacity="0.85"/>
     </g>
     <rect y="166" width="440" height="44" fill="#431407" fill-opacity="0.65"/>`
  ),

  // #04 — Đô thị hóa ở Việt Nam: Đường chân trời đô thị, tháp trung tâm & tàu điện trên cao
  '04': svgWrap(
    '04',
    '#FFF7ED',
    '#FED7AA',
    '#EA580C',
    `<circle cx="348" cy="52" r="56" fill="url(#s04)"/>
     <path d="M0 156 Q120 128 240 148 Q350 164 440 136 V210 H0 Z" fill="#C2410C" fill-opacity="0.22"/>
     <!-- Skyline buildings -->
     <g fill="#7C2D12" fill-opacity="0.84">
       <rect x="26" y="102" width="28" height="70"/><rect x="60" y="80" width="36" height="92"/>
       <rect x="104" y="56" width="28" height="116"/><polygon points="118,28 108,56 128,56"/>
       <rect x="142" y="92" width="42" height="80"/>
       <rect x="194" y="64" width="40" height="108"/><rect x="242" y="104" width="32" height="68"/>
       <rect x="282" y="82" width="44" height="90"/><rect x="334" y="106" width="38" height="66"/>
       <rect x="380" y="92" width="32" height="80"/>
     </g>
     <!-- Warm lit windows -->
     <g fill="#FDE68A" fill-opacity="0.85">
       <rect x="68" y="92" width="7" height="7"/><rect x="82" y="92" width="7" height="7"/>
       <rect x="68" y="108" width="7" height="7"/><rect x="82" y="108" width="7" height="7"/>
       <rect x="112" y="72" width="12" height="5"/><rect x="112" y="86" width="12" height="5"/><rect x="112" y="100" width="12" height="5"/>
       <rect x="204" y="78" width="8" height="7"/><rect x="218" y="78" width="8" height="7"/>
       <rect x="204" y="94" width="8" height="7"/><rect x="218" y="94" width="8" height="7"/>
       <rect x="294" y="96" width="8" height="7"/><rect x="308" y="96" width="8" height="7"/>
     </g>
     <!-- Elevated metro viaduct & train -->
     <rect x="0" y="148" width="440" height="6" fill="#431407"/>
     <g fill="#431407"><rect x="66" y="154" width="7" height="18"/><rect x="176" y="154" width="7" height="18"/><rect x="286" y="154" width="7" height="18"/><rect x="390" y="154" width="7" height="18"/></g>
     <rect x="150" y="136" width="96" height="12" rx="5" fill="#FFFBEB"/>
     <g fill="#C2410C"><rect x="160" y="139" width="14" height="5" rx="1"/><rect x="180" y="139" width="14" height="5" rx="1"/><rect x="200" y="139" width="14" height="5" rx="1"/><rect x="220" y="139" width="14" height="5" rx="1"/></g>
     <rect y="170" width="440" height="40" fill="#431407" fill-opacity="0.72"/>
     <path d="M24 186 H156 M216 192 H396" stroke="#FEF3C7" stroke-opacity="0.35" stroke-width="1.6"/>`
  ),

  // #05 — Các nhân tố ảnh hưởng đến nông nghiệp: Mặt trời, mưa, sông tưới, đất phù sa & mầm cây
  '05': svgWrap(
    '05',
    '#FEFCE8',
    '#FDE68A',
    '#D97706',
    `<circle cx="96" cy="52" r="44" fill="url(#s05)"/>
     <circle cx="96" cy="52" r="22" fill="#F59E0B" fill-opacity="0.82"/>
     <g stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.7">
       <line x1="96" y1="18" x2="96" y2="25"/><line x1="96" y1="79" x2="96" y2="86"/>
       <line x1="62" y1="52" x2="69" y2="52"/><line x1="123" y1="52" x2="130" y2="52"/>
       <line x1="72" y1="28" x2="77" y2="33"/><line x1="115" y1="71" x2="120" y2="76"/>
       <line x1="120" y1="28" x2="115" y2="33"/><line x1="77" y1="71" x2="72" y2="76"/>
     </g>
     <!-- Rain cloud -->
     <path d="M294 64 H362 C372 64 378 56 376 47 C374 39 366 36 359 38 C355 26 341 20 329 25 C320 29 316 36 315 41 C305 39 294 45 294 55 Z" fill="#FFFFFF" fill-opacity="0.88"/>
     <g stroke="#0284C7" stroke-width="2" stroke-linecap="round" stroke-opacity="0.75">
       <line x1="312" y1="72" x2="306" y2="84"/><line x1="330" y1="72" x2="324" y2="86"/><line x1="348" y1="72" x2="342" y2="84"/>
     </g>
     <!-- Soil layers & irrigation river -->
     <path d="M0 132 Q115 104 225 130 Q335 154 440 118 V210 H0 Z" fill="#65A30D" fill-opacity="0.45"/>
     <path d="M0 154 Q130 132 250 154 Q355 172 440 146 V210 H0 Z" fill="#9A3412" fill-opacity="0.58"/>
     <path d="M286 126 Q256 148 274 172 Q292 194 252 210 H212 Q246 190 236 170 Q226 150 264 128 Z" fill="#0EA5E9" fill-opacity="0.65"/>
     <!-- Sprouting plant in center -->
     <path d="M188 158 V92" stroke="#3F6212" stroke-width="4.5" stroke-linecap="round"/>
     <path d="M188 128 C154 126 142 102 152 84 C174 88 188 104 188 128 Z" fill="#4D7C0F"/>
     <path d="M188 114 C222 112 234 88 224 70 C202 74 188 90 188 114 Z" fill="#65A30D"/>
     <path d="M188 94 C176 74 186 58 198 54 C202 70 198 84 188 94 Z" fill="#84CC16"/>`
  ),

  // #06 — Ngành trồng trọt và chăn nuôi: Bông lúa vàng + trang trại chăn nuôi (silo, chuồng trại, bò)
  '06': svgWrap(
    '06',
    '#FEFCE8',
    '#FDE68A',
    '#CA8A04',
    `<circle cx="352" cy="48" r="46" fill="url(#s06)"/>
     <path d="M0 128 Q110 98 220 126 Q330 152 440 116 V210 H0 Z" fill="#65A30D" fill-opacity="0.38"/>
     <path d="M0 152 Q125 134 250 150 Q355 164 440 144 V210 H0 Z" fill="#4D7C0F" fill-opacity="0.62"/>
     <!-- Golden rice stalks (left) -->
     <g stroke="#78350F" stroke-width="2.6" fill="none">
       <path d="M74 176 Q78 126 104 82"/><path d="M108 176 Q116 122 146 78"/><path d="M142 176 Q142 132 166 96"/>
     </g>
     <g fill="#FEF08A" stroke="#92400E" stroke-width="1">
       <ellipse cx="98" cy="86" rx="8" ry="4" transform="rotate(-35 98 86)"/>
       <ellipse cx="88" cy="100" rx="8" ry="4" transform="rotate(-30 88 100)"/>
       <ellipse cx="106" cy="98" rx="8" ry="4" transform="rotate(20 106 98)"/>
       <ellipse cx="140" cy="82" rx="8.5" ry="4.2" transform="rotate(-35 140 82)"/>
       <ellipse cx="130" cy="96" rx="8.5" ry="4.2" transform="rotate(-30 130 96)"/>
       <ellipse cx="148" cy="94" rx="8.5" ry="4.2" transform="rotate(20 148 94)"/>
       <ellipse cx="162" cy="100" rx="7.5" ry="3.8" transform="rotate(-30 162 100)"/>
       <ellipse cx="152" cy="112" rx="7.5" ry="3.8" transform="rotate(-25 152 112)"/>
     </g>
     <!-- Modern farm barn + silo (right) -->
     <rect x="262" y="88" width="22" height="62" rx="10" fill="#9A3412"/>
     <path d="M280 150 V106 L318 82 L356 106 V150 Z" fill="#7C2D12"/>
     <path d="M275 108 L318 78 L361 108" fill="none" stroke="#FEF3C7" stroke-width="3.5" stroke-linecap="round"/>
     <rect x="306" y="120" width="24" height="30" fill="#FEF3C7" fill-opacity="0.82"/>
     <path d="M306 120 L330 150 M330 120 L306 150" stroke="#7C2D12" stroke-width="1.5"/>
     <!-- Grazing cattle silhouettes -->
     <g fill="#431407">
       <rect x="218" y="152" width="32" height="16" rx="6"/><circle cx="252" cy="153" r="6"/>
       <rect x="222" y="166" width="4" height="12"/><rect x="242" y="166" width="4" height="12"/>
       <rect x="366" y="150" width="30" height="15" rx="5"/><circle cx="364" cy="151" r="5.5"/>
       <rect x="370" y="164" width="4" height="11"/><rect x="388" y="164" width="4" height="11"/>
     </g>`
  ),

  // #07 — Lâm nghiệp Việt Nam: Rừng cây nhiều tầng tán phủ xanh sườn núi & dòng suối
  '07': svgWrap(
    '07',
    '#FEFCE8',
    '#FDE68A',
    '#3F6212',
    `<circle cx="344" cy="48" r="46" fill="url(#s07)"/>
     <path d="M0 126 Q110 74 220 116 Q330 144 440 94 V210 H0 Z" fill="#3F6212" fill-opacity="0.28"/>
     <path d="M0 148 Q135 112 255 144 Q355 166 440 128 V210 H0 Z" fill="#15803D" fill-opacity="0.46"/>
     <!-- Pine & broadleaf layered forest silhouettes -->
     <g fill="#166534">
       <polygon points="56,162 76,94 96,162"/><polygon points="88,164 112,82 136,164"/>
       <polygon points="318,162 342,84 366,162"/><polygon points="354,164 380,74 406,164"/>
       <polygon points="388,166 410,98 432,166"/>
     </g>
     <!-- Broadleaf canopy trees -->
     <g fill="#3F6212">
       <rect x="164" y="128" width="7" height="38"/><circle cx="168" cy="112" r="24"/><circle cx="150" cy="120" r="16"/><circle cx="186" cy="120" r="16"/>
       <rect x="262" y="124" width="8" height="42"/><circle cx="266" cy="106" r="26"/><circle cx="246" cy="116" r="17"/><circle cx="286" cy="116" r="17"/>
       <rect x="128" y="138" width="6" height="30"/><circle cx="131" cy="126" r="18"/>
     </g>
     <!-- Clear forest stream -->
     <path d="M204 140 Q222 156 206 178 Q194 196 226 210 H174 Q166 190 184 172 Q196 156 192 140 Z" fill="#38BDF8" fill-opacity="0.65"/>
     <path d="M0 166 Q120 156 220 168 Q330 180 440 164 V210 H0 Z" fill="#14532D" fill-opacity="0.58"/>`
  ),

  // #08 — Thủy sản Việt Nam: Tàu cá vươn khơi, lưới kéo, đàn cá & lồng bè nuôi biển
  '08': svgWrap(
    '08',
    '#FFFBEB',
    '#FDE68A',
    '#0284C7',
    `<circle cx="88" cy="48" r="44" fill="url(#s08)"/>
     <path d="M312 118 Q352 76 396 118 Z" fill="#0F766E" fill-opacity="0.55"/>
     <!-- Sea body -->
     <rect y="118" width="440" height="92" fill="#0369A1" fill-opacity="0.72"/>
     <!-- Offshore fishing boat -->
     <path d="M126 120 H226 L212 140 H138 Z" fill="#7C2D12"/>
     <rect x="156" y="98" width="38" height="22" rx="3" fill="#FFFBEB"/>
     <rect x="164" y="104" width="12" height="8" fill="#0284C7"/>
     <line x1="176" y1="68" x2="176" y2="98" stroke="#431407" stroke-width="3"/>
     <path d="M176 74 L218 118" stroke="#78350F" stroke-width="2" stroke-dasharray="4 3"/>
     <path d="M214 128 Q242 148 278 158 Q252 174 222 162 Z" fill="#FEF3C7" fill-opacity="0.32" stroke="#FEF3C7" stroke-width="1.4" stroke-dasharray="3 3"/>
     <!-- Aquaculture floating cages (right) -->
     <g fill="none" stroke="#FEF3C7" stroke-width="2">
       <rect x="304" y="114" width="34" height="10" rx="2"/><rect x="344" y="114" width="34" height="10" rx="2"/>
     </g>
     <!-- Fish school underwater -->
     <g fill="#BAE6FD" fill-opacity="0.88">
       <path d="M72 162 Q86 152 100 162 Q86 172 72 162 M100 162 L110 155 V169 Z"/>
       <path d="M126 176 Q138 168 150 176 Q138 184 126 176 M150 176 L158 170 V182 Z"/>
       <path d="M284 170 Q300 160 316 170 Q300 180 284 170 M316 170 L326 163 V177 Z"/>
       <path d="M336 154 Q348 147 360 154 Q348 161 336 154 M360 154 L368 148 V160 Z"/>
     </g>
     <path d="M0 144 Q28 136 56 144 T112 144 T168 144 T224 144 T280 144 T336 144 T392 144 T448 144" fill="none" stroke="#E0F2FE" stroke-width="2.2" stroke-opacity="0.8"/>`
  ),

  // #09 — Các nhân tố và cơ cấu ngành công nghiệp: Bánh răng lồng khớp + cột chuyển dịch + vi mạch
  '09': svgWrap(
    '09',
    '#FFF7ED',
    '#FDBA74',
    '#C2410C',
    `<circle cx="356" cy="52" r="46" fill="url(#s09)"/>
     <!-- Subtle circuit lines -->
     <g fill="none" stroke="#9A3412" stroke-opacity="0.25" stroke-width="1.8">
       <path d="M24 54 H96 L114 72 H160"/><path d="M24 146 H84 L102 128"/>
       <circle cx="96" cy="54" r="3" fill="#9A3412"/><circle cx="160" cy="72" r="3" fill="#9A3412"/>
     </g>
     <!-- Interlocking gears (left-center) -->
     <g transform="translate(148,112)" fill="#7C2D12" fill-opacity="0.86">
       <circle r="38" fill="none" stroke="#7C2D12" stroke-width="11" stroke-dasharray="12 8"/>
       <circle r="28"/><circle r="13" fill="#FDBA74"/>
     </g>
     <g transform="translate(216,78)" fill="#9A3412" fill-opacity="0.86">
       <circle r="24" fill="none" stroke="#9A3412" stroke-width="8" stroke-dasharray="9 7"/>
       <circle r="18"/><circle r="8" fill="#FED7AA"/>
     </g>
     <!-- Sector shift bar chart (right) -->
     <g>
       <rect x="276" y="130" width="26" height="40" rx="3" fill="#9A3412" fill-opacity="0.55"/>
       <rect x="312" y="102" width="26" height="68" rx="3" fill="#7C2D12" fill-opacity="0.78"/>
       <rect x="348" y="62" width="28" height="108" rx="3" fill="#431407" fill-opacity="0.9"/>
     </g>
     <path d="M276 122 Q316 96 364 48" fill="none" stroke="#FFFBEB" stroke-width="3" stroke-linecap="round"/>
     <polygon points="368,44 352,46 362,58" fill="#FFFBEB"/>
     <rect y="168" width="440" height="42" fill="#431407" fill-opacity="0.65"/>`
  ),

  // #10 — Công nghiệp khai khoáng và năng lượng: Giàn khoan dầu khí + đập thủy điện + tuabin gió & pin mặt trời
  '10': svgWrap(
    '10',
    '#FFF7ED',
    '#FDE68A',
    '#C2410C',
    `<circle cx="352" cy="48" r="44" fill="url(#s10)"/>
     <!-- Mountains & hydropower dam (left) -->
     <path d="M0 128 L66 66 L138 118 L194 86 L250 132 V210 H0 Z" fill="#9A3412" fill-opacity="0.32"/>
     <polygon points="44,116 146,116 136,166 54,166" fill="#7C2D12"/>
     <g fill="#7DD3FC" fill-opacity="0.85">
       <rect x="68" y="122" width="12" height="44" rx="2"/><rect x="89" y="122" width="12" height="44" rx="2"/><rect x="110" y="122" width="12" height="44" rx="2"/>
     </g>
     <!-- Offshore oil rig (center-right) -->
     <g stroke="#431407" stroke-width="2.4" fill="none">
       <rect x="206" y="130" width="58" height="10" fill="#431407"/>
       <line x1="216" y1="140" x2="216" y2="168"/><line x1="254" y1="140" x2="254" y2="168"/>
       <path d="M222 130 L235 78 L248 130 M226 112 H244 M229 98 H241"/>
     </g>
     <path d="M254 88 C258 80 264 82 260 92 C256 96 250 94 254 88 Z" fill="#F59E0B"/>
     <!-- Wind turbines + solar panel (right) -->
     <g stroke="#7C2D12" stroke-width="3" stroke-linecap="round">
       <line x1="336" y1="166" x2="336" y2="78"/>
       <line x1="336" y1="78" x2="310" y2="62"/><line x1="336" y1="78" x2="364" y2="70"/><line x1="336" y1="78" x2="328" y2="108"/>
       <line x1="388" y1="166" x2="388" y2="96"/>
       <line x1="388" y1="96" x2="368" y2="82"/><line x1="388" y1="96" x2="412" y2="90"/><line x1="388" y1="96" x2="382" y2="120"/>
     </g>
     <!-- Solar panel array -->
     <polygon points="282,164 294,142 350,142 338,164" fill="#1E3A8A" stroke="#FEF3C7" stroke-width="1.5"/>
     <path d="M312 142 L300 164 M332 142 L320 164 M288 153 H344" stroke="#FEF3C7" stroke-width="1" stroke-opacity="0.7"/>
     <rect y="166" width="440" height="44" fill="#431407" fill-opacity="0.68"/>`
  ),

  // #11 — Công nghiệp chế biến, chế tạo: Vi mạch bán dẫn, cánh tay robot & dây chuyền lắp ráp
  '11': svgWrap(
    '11',
    '#FFF7ED',
    '#FDBA74',
    '#B45309',
    `<circle cx="110" cy="54" r="46" fill="url(#s11)"/>
     <!-- Microchip / semiconductor (left) -->
     <g transform="translate(94,64)">
       <rect x="0" y="0" width="68" height="68" rx="10" fill="#431407" stroke="#FEF3C7" stroke-width="2.5"/>
       <rect x="16" y="16" width="36" height="36" rx="5" fill="#EA580C"/>
       <rect x="26" y="26" width="16" height="16" rx="2" fill="#FEF3C7"/>
       <g stroke="#431407" stroke-width="3.2" stroke-linecap="round">
         <line x1="16" y1="-10" x2="16" y2="0"/><line x1="34" y1="-10" x2="34" y2="0"/><line x1="52" y1="-10" x2="52" y2="0"/>
         <line x1="16" y1="68" x2="16" y2="78"/><line x1="34" y1="68" x2="34" y2="78"/><line x1="52" y1="68" x2="52" y2="78"/>
         <line x1="-10" y1="16" x2="0" y2="16"/><line x1="-10" y1="34" x2="0" y2="34"/><line x1="-10" y1="52" x2="0" y2="52"/>
         <line x1="68" y1="16" x2="78" y2="16"/><line x1="68" y1="34" x2="78" y2="34"/><line x1="68" y1="52" x2="78" y2="52"/>
       </g>
     </g>
     <!-- Robotic assembly arm & conveyor (right) -->
     <rect x="218" y="152" width="174" height="12" rx="6" fill="#7C2D12"/>
     <g fill="#FEF3C7"><circle cx="234" cy="158" r="3.5"/><circle cx="274" cy="158" r="3.5"/><circle cx="314" cy="158" r="3.5"/><circle cx="354" cy="158" r="3.5"/><circle cx="378" cy="158" r="3.5"/></g>
     <rect x="234" y="134" width="26" height="18" rx="3" fill="#FFFBEB" stroke="#9A3412" stroke-width="2"/>
     <rect x="336" y="134" width="26" height="18" rx="3" fill="#FFFBEB" stroke="#9A3412" stroke-width="2"/>
     <path d="M294 152 V128 L266 90 L318 68 L336 92" fill="none" stroke="#431407" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
     <circle cx="294" cy="128" r="7" fill="#EA580C"/><circle cx="266" cy="90" r="7" fill="#EA580C"/><circle cx="318" cy="68" r="6" fill="#EA580C"/>
     <path d="M330 96 L336 92 L344 98 M332 106 L336 92 L346 106" stroke="#431407" stroke-width="3" fill="none" stroke-linecap="round"/>
     <rect y="166" width="440" height="44" fill="#431407" fill-opacity="0.65"/>`
  ),

  // #12 — Các trung tâm công nghiệp lớn: Khu công nghiệp sinh thái xanh + mái răng cưa pin mặt trời + cây đệm
  '12': svgWrap(
    '12',
    '#FFF7ED',
    '#FDBA74',
    '#C2410C',
    `<circle cx="338" cy="48" r="46" fill="url(#s12)"/>
     <path d="M0 138 Q120 104 240 134 Q345 154 440 120 V210 H0 Z" fill="#9A3412" fill-opacity="0.24"/>
     <!-- Eco-industrial factory sawtooth complex -->
     <path d="M36 168 V112 L78 130 V112 L120 130 V112 L162 130 V96 H212 V168 Z" fill="#431407" fill-opacity="0.88"/>
     <rect x="224" y="124" width="94" height="44" fill="#7C2D12"/>
     <!-- Rooftop solar accent strips -->
     <path d="M40 110 L76 125 M82 110 L118 125 M124 110 L160 125" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
     <g fill="#FDE68A" fill-opacity="0.85">
       <rect x="52" y="142" width="12" height="10"/><rect x="92" y="142" width="12" height="10"/>
       <rect x="132" y="142" width="12" height="10"/><rect x="176" y="114" width="18" height="10"/>
       <rect x="240" y="138" width="14" height="10"/><rect x="266" y="138" width="14" height="10"/><rect x="292" y="138" width="14" height="10"/>
     </g>
     <!-- Eco buffer trees -->
     <g fill="#15803D">
       <circle cx="348" cy="144" r="16"/><rect x="345" y="154" width="5" height="14" fill="#431407"/>
       <circle cx="382" cy="138" r="20"/><rect x="379" y="152" width="6" height="16" fill="#431407"/>
       <circle cx="412" cy="148" r="14"/><rect x="410" y="156" width="4" height="12" fill="#431407"/>
     </g>
     <!-- Container logistics truck -->
     <rect x="28" y="154" width="44" height="14" rx="2" fill="#EA580C"/><rect x="74" y="158" width="14" height="10" rx="2" fill="#FFFBEB"/>
     <circle cx="38" cy="168" r="4" fill="#1C1917"/><circle cx="80" cy="168" r="4" fill="#1C1917"/>
     <rect y="168" width="440" height="42" fill="#431407" fill-opacity="0.72"/>`
  ),

  // #13 — Giao thông vận tải Việt Nam: Cầu dây văng cao tốc + tàu container + máy bay cất cánh
  '13': svgWrap(
    '13',
    '#FFFBEB',
    '#FDE68A',
    '#0284C7',
    `<circle cx="86" cy="52" r="42" fill="url(#s13)"/>
     <!-- Airplane taking off -->
     <g transform="translate(302,42) rotate(-14)" fill="#7C2D12">
       <path d="M0 10 L42 6 L54 10 L42 14 L0 12 Z"/>
       <path d="M18 8 L30 -6 L36 -6 L28 8 Z"/><path d="M18 12 L28 24 L34 24 L26 12 Z"/>
       <path d="M2 8 L-4 2 L2 2 L8 8 Z"/>
     </g>
     <path d="M236 72 Q266 64 294 56" fill="none" stroke="#FFFBEB" stroke-width="2" stroke-dasharray="5 4"/>
     <!-- Water -->
     <rect y="142" width="440" height="68" fill="#0369A1" fill-opacity="0.68"/>
     <!-- Cable-stayed bridge -->
     <g stroke="#7C2D12" stroke-linecap="round">
       <line x1="126" y1="154" x2="126" y2="48" stroke-width="4.5"/>
       <line x1="256" y1="154" x2="256" y2="58" stroke-width="4.5"/>
       <line x1="0" y1="136" x2="440" y2="136" stroke-width="5.5"/>
     </g>
     <g stroke="#92400E" stroke-width="1.4" stroke-opacity="0.82">
       <line x1="126" y1="56" x2="54" y2="134"/><line x1="126" y1="68" x2="82" y2="134"/><line x1="126" y1="56" x2="196" y2="134"/>
       <line x1="256" y1="66" x2="188" y2="134"/><line x1="256" y1="66" x2="324" y2="134"/><line x1="256" y1="78" x2="294" y2="134"/>
     </g>
     <!-- Container ship passing below -->
     <path d="M312 152 H396 L386 166 H322 Z" fill="#431407"/>
     <rect x="326" y="142" width="16" height="10" fill="#EA580C"/><rect x="344" y="142" width="16" height="10" fill="#F59E0B"/><rect x="364" y="138" width="16" height="14" fill="#FFFBEB"/>
     <path d="M18 176 Q42 168 66 176 T114 176 T162 176 T210 176 T258 176 T306 176 T354 176 T402 176" fill="none" stroke="#E0F2FE" stroke-width="2" stroke-opacity="0.72"/>`
  ),

  // #14 — Bưu chính viễn thông và chuyển đổi số: Tháp sóng 5G, vệ tinh quỹ đạo & mạng nút số
  '14': svgWrap(
    '14',
    '#FFF7ED',
    '#FDE68A',
    '#0369A1',
    `<circle cx="220" cy="84" r="68" fill="url(#s14)"/>
     <!-- Radio signal arcs -->
     <g fill="none" stroke="#EA580C" stroke-linecap="round">
       <path d="M196 68 A28 28 0 0 0 196 104" stroke-width="2.6" stroke-opacity="0.85"/>
       <path d="M244 68 A28 28 0 0 1 244 104" stroke-width="2.6" stroke-opacity="0.85"/>
       <path d="M180 56 A46 46 0 0 0 180 116" stroke-width="2.2" stroke-opacity="0.58"/>
       <path d="M260 56 A46 46 0 0 1 260 116" stroke-width="2.2" stroke-opacity="0.58"/>
       <path d="M164 44 A64 64 0 0 0 164 128" stroke-width="1.8" stroke-opacity="0.35"/>
       <path d="M276 44 A64 64 0 0 1 276 128" stroke-width="1.8" stroke-opacity="0.35"/>
     </g>
     <!-- Telecom tower -->
     <g stroke="#431407" stroke-width="3" fill="none" stroke-linejoin="round">
       <path d="M196 172 L220 86 L244 172"/>
       <line x1="204" y1="146" x2="236" y2="146"/><line x1="210" y1="122" x2="230" y2="122"/>
       <line x1="204" y1="146" x2="230" y2="122"/><line x1="236" y1="146" x2="210" y2="122"/>
     </g>
     <circle cx="220" cy="84" r="6" fill="#EA580C"/>
     <!-- VINASAT Satellite (top-right) -->
     <g transform="translate(332,46) rotate(-22)">
       <rect x="-28" y="-6" width="20" height="12" rx="1.5" fill="#0369A1" stroke="#FFFBEB" stroke-width="1.2"/>
       <rect x="8" y="-6" width="20" height="12" rx="1.5" fill="#0369A1" stroke="#FFFBEB" stroke-width="1.2"/>
       <rect x="-8" y="-9" width="16" height="18" rx="3" fill="#431407"/>
     </g>
     <path d="M232 82 Q284 64 324 52" fill="none" stroke="#FFFBEB" stroke-width="1.8" stroke-dasharray="4 4"/>
     <!-- Digital network nodes (left & right) -->
     <g stroke="#7C2D12" stroke-width="1.6" stroke-opacity="0.55">
       <line x1="68" y1="126" x2="118" y2="96"/><line x1="118" y1="96" x2="152" y2="138"/><line x1="68" y1="126" x2="152" y2="138"/>
       <line x1="306" y1="138" x2="350" y2="108"/><line x1="350" y1="108" x2="386" y2="136"/>
     </g>
     <g fill="#FFFBEB" stroke="#7C2D12" stroke-width="2">
       <circle cx="68" cy="126" r="6"/><circle cx="118" cy="96" r="6"/><circle cx="152" cy="138" r="5"/>
       <circle cx="306" cy="138" r="5"/><circle cx="350" cy="108" r="6"/><circle cx="386" cy="136" r="6"/>
     </g>
     <rect y="170" width="440" height="40" fill="#431407" fill-opacity="0.62"/>`
  ),

  // #15 — Thương mại nội địa và xuất nhập khẩu: Quả cầu giao thương, biểu đồ xuất siêu & cần cẩu cảng container
  '15': svgWrap(
    '15',
    '#FFFBEB',
    '#FED7AA',
    '#C2410C',
    `<circle cx="116" cy="96" r="56" fill="url(#s15)"/>
     <!-- Minimalist trade globe (left) -->
     <g transform="translate(116,96)" fill="none" stroke="#9A3412" stroke-width="2" stroke-opacity="0.72">
       <circle r="44"/>
       <ellipse rx="22" ry="44"/>
       <line x1="-44" y1="0" x2="44" y2="0"/>
       <path d="M-38 -20 Q0 -10 38 -20"/><path d="M-38 20 Q0 10 38 20"/>
     </g>
     <!-- Trade arc arrows -->
     <path d="M148 64 Q220 24 294 64" fill="none" stroke="#EA580C" stroke-width="2.6" stroke-dasharray="5 4"/>
     <polygon points="298,66 286,56 284,68" fill="#EA580C"/>
     <!-- Rising export surplus bars & port crane (right) -->
     <g fill="#7C2D12">
       <rect x="214" y="132" width="22" height="36" rx="2" fill-opacity="0.55"/>
       <rect x="244" y="114" width="22" height="54" rx="2" fill-opacity="0.72"/>
       <rect x="274" y="92" width="22" height="76" rx="2" fill-opacity="0.88"/>
     </g>
     <!-- Port gantry crane & stacked containers -->
     <g stroke="#431407" stroke-width="3.2" fill="none">
       <path d="M336 168 V74 H396"/><line x1="336" y1="74" x2="314" y2="96"/><line x1="364" y1="74" x2="364" y2="110"/>
     </g>
     <rect x="352" y="110" width="24" height="12" fill="#EA580C"/>
     <rect x="322" y="152" width="26" height="16" fill="#B45309"/><rect x="352" y="152" width="26" height="16" fill="#EA580C"/><rect x="336" y="136" width="26" height="16" fill="#F59E0B"/>
     <rect y="168" width="440" height="42" fill="#431407" fill-opacity="0.68"/>`
  ),

  // #16 — Du lịch Việt Nam: Vịnh Hạ Long đá vôi, mái chùa/di sản cổ & thuyền buồm du lịch
  '16': svgWrap(
    '16',
    '#FFFBEB',
    '#FDE68A',
    '#0F766E',
    `<circle cx="338" cy="48" r="44" fill="url(#s16)"/>
     <!-- Karst limestone bay islets -->
     <path d="M18 142 Q44 82 72 142 Q96 96 124 142 Z" fill="#0F766E" fill-opacity="0.65"/>
     <path d="M276 142 Q306 72 340 142 Q368 92 396 142 Q414 106 436 142 Z" fill="#0F766E" fill-opacity="0.72"/>
     <!-- Heritage pagoda roof silhouette on left cliff -->
     <g fill="#7C2D12">
       <rect x="136" y="122" width="40" height="20"/>
       <path d="M124 122 Q156 106 188 122 Z"/>
       <rect x="144" y="106" width="24" height="12"/>
       <path d="M134 106 Q156 92 178 106 Z"/>
       <line x1="156" y1="84" x2="156" y2="94" stroke="#7C2D12" stroke-width="2.5"/>
     </g>
     <!-- Emerald water -->
     <rect y="142" width="440" height="68" fill="#0369A1" fill-opacity="0.68"/>
     <!-- Traditional wooden junk sailboat -->
     <path d="M214 144 H276 L266 158 H224 Z" fill="#431407"/>
     <path d="M242 144 V86 Q272 106 268 140 Z" fill="#FFFBEB" stroke="#9A3412" stroke-width="1.4"/>
     <path d="M238 144 V102 Q216 116 218 140 Z" fill="#FEF3C7" stroke="#9A3412" stroke-width="1.2"/>
     <path d="M244 106 L266 110 M244 122 L268 126" stroke="#9A3412" stroke-width="1"/>
     <path d="M24 176 Q52 168 80 176 T136 176 T192 176 T248 176 T304 176 T360 176 T416 176" fill="none" stroke="#CCFBF1" stroke-width="2" stroke-opacity="0.75"/>`
  ),

  // #17 — Trung du và miền núi phía Bắc: Tự nhiên & Dân cư: Đỉnh núi cao Hoàng Liên Sơn, ruộng bậc thang & nhà sàn
  '17': svgWrap(
    '17',
    '#FFF7ED',
    '#FDE68A',
    '#B45309',
    `<circle cx="346" cy="48" r="44" fill="url(#s17)"/>
     <!-- Majestic Hoang Lien Son mountain peaks -->
     <path d="M0 132 L78 56 L148 114 L232 42 L318 112 L386 68 L440 116 V210 H0 Z" fill="#92400E" fill-opacity="0.34"/>
     <path d="M0 144 L96 86 L186 136 L278 76 L372 134 L440 98 V210 H0 Z" fill="#7C2D12" fill-opacity="0.45"/>
     <!-- Terraced slopes -->
     <path d="M0 148 Q120 116 244 148 Q345 170 440 138 V210 H0 Z" fill="#4D7C0F" fill-opacity="0.62"/>
     <path d="M12 162 Q126 136 242 164 Q344 182 436 154" fill="none" stroke="#FEF08A" stroke-width="2.4"/>
     <path d="M0 178 Q132 154 252 178 Q352 194 440 170" fill="none" stroke="#FEF9C3" stroke-width="2"/>
     <!-- Traditional stilt house (nhà sàn) silhouette on ridge -->
     <g fill="#431407">
       <path d="M276 134 L318 108 L360 134 Z"/>
       <rect x="288" y="134" width="60" height="18"/>
       <rect x="294" y="152" width="4" height="16"/><rect x="316" y="152" width="4" height="16"/><rect x="338" y="152" width="4" height="16"/>
       <rect x="304" y="140" width="10" height="8" fill="#FDE68A"/><rect x="324" y="140" width="10" height="8" fill="#FDE68A"/>
     </g>`
  ),

  // #18 — Trung du và miền núi phía Bắc: Kinh tế trọng tâm: Đập thủy điện sông Đà, đồi chè & cột điện cao thế
  '18': svgWrap(
    '18',
    '#FEFCE8',
    '#FDE68A',
    '#B45309',
    `<circle cx="96" cy="46" r="42" fill="url(#s18)"/>
     <!-- Mountain gorge & hydropower dam (left-center) -->
     <path d="M0 128 L72 56 L146 116 L220 62 L292 126 V210 H0 Z" fill="#7C2D12" fill-opacity="0.34"/>
     <polygon points="88,106 208,106 196,164 100,164" fill="#78350F"/>
     <g fill="#7DD3FC" fill-opacity="0.88">
       <rect x="116" y="114" width="14" height="50" rx="2"/><rect x="141" y="114" width="14" height="50" rx="2"/><rect x="166" y="114" width="14" height="50" rx="2"/>
     </g>
     <!-- Transmission pylon -->
     <g stroke="#431407" stroke-width="2.4" fill="none">
       <path d="M242 152 L254 74 L266 152 M238 94 H270 M242 114 H266"/>
     </g>
     <!-- Rolling tea hills (right) -->
     <path d="M226 156 Q312 104 440 132 V210 H226 Z" fill="#3F6212" fill-opacity="0.72"/>
     <path d="M244 166 Q326 124 440 148" fill="none" stroke="#BEF264" stroke-width="2.2"/>
     <path d="M262 180 Q342 144 440 164" fill="none" stroke="#D9F99D" stroke-width="2"/>
     <path d="M0 164 H234 L216 210 H0 Z" fill="#0284C7" fill-opacity="0.62"/>`
  ),

  // #19 — Đồng bằng sông Hồng: Vị trí, Dân cư & Đô thị: Châu thổ 2 nhánh sông, Khuê Văn Các & đô thị Thủ đô
  '19': svgWrap(
    '19',
    '#FFF7ED',
    '#FED7AA',
    '#DC2626',
    `<circle cx="348" cy="48" r="46" fill="url(#s19)"/>
     <!-- Urban skyline behind -->
     <g fill="#9A3412" fill-opacity="0.32">
       <rect x="24" y="88" width="26" height="68"/><rect x="56" y="68" width="30" height="88"/><rect x="92" y="96" width="28" height="60"/>
       <rect x="322" y="82" width="32" height="74"/><rect x="362" y="62" width="30" height="94"/><rect x="398" y="96" width="24" height="60"/>
     </g>
     <!-- Stylized Khue Van Cac pavilion (center heritage icon) -->
     <g fill="#7C2D12">
       <rect x="182" y="132" width="76" height="24"/>
       <rect x="194" y="106" width="52" height="26" fill="#B91C1C"/>
       <circle cx="220" cy="119" r="9" fill="#FEF3C7"/>
       <path d="M174 108 L220 84 L266 108 Z"/>
       <path d="M188 86 L220 70 L252 86 Z"/>
       <rect x="206" y="138" width="28" height="18" rx="10" fill="#FFFBEB"/>
     </g>
     <!-- Flat fertile alluvial plain & Red-Thai Binh braided rivers -->
     <rect y="156" width="440" height="54" fill="#65A30D" fill-opacity="0.58"/>
     <path d="M0 174 Q115 162 220 178 Q325 194 440 170 V188 Q325 208 220 194 Q115 178 0 190 Z" fill="#0EA5E9" fill-opacity="0.72"/>`
  ),

  // #20 — Đồng bằng sông Hồng: Kinh tế năng động: Công nghiệp công nghệ cao + cảng biển Hải Phòng + đồng lúa thâm canh
  '20': svgWrap(
    '20',
    '#FFFBEB',
    '#FDE68A',
    '#0284C7',
    `<circle cx="88" cy="48" r="42" fill="url(#s20)"/>
     <!-- High-tech factory complex (left) -->
     <path d="M24 156 V108 L64 124 V108 L104 124 V92 H152 V156 Z" fill="#7C2D12"/>
     <g fill="#FDE68A"><rect x="40" y="134" width="12" height="9"/><rect x="80" y="134" width="12" height="9"/><rect x="118" y="112" width="18" height="9"/></g>
     <!-- Deep-sea port cranes & vessel (right) -->
     <rect x="240" y="156" width="200" height="54" fill="#0369A1" fill-opacity="0.7"/>
     <g stroke="#431407" stroke-width="3.2" fill="none">
       <path d="M276 156 V76 H334"/><line x1="276" y1="76" x2="256" y2="98"/><line x1="308" y1="76" x2="308" y2="112"/>
       <path d="M366 156 V88 H416"/><line x1="366" y1="88" x2="348" y2="108"/>
     </g>
     <path d="M300 156 H386 L376 170 H310 Z" fill="#431407"/>
     <rect x="318" y="146" width="16" height="10" fill="#EA580C"/><rect x="336" y="146" width="16" height="10" fill="#F59E0B"/>
     <!-- Intensive rice field triangle (bottom-left) -->
     <polygon points="0,156 244,156 226,210 0,210" fill="#65A30D" fill-opacity="0.72"/>
     <path d="M16 172 H226 M10 188 H218" stroke="#FEF08A" stroke-width="2" stroke-opacity="0.8"/>`
  ),

  // #21 — Bắc Trung Bộ: Đặc điểm & Kinh tế: Lát cắt 3 dải Tây -> Đông (Trường Sơn Bắc -> đồng bằng/giao thông -> cảng/biển)
  '21': svgWrap(
    '21',
    '#FFF7ED',
    '#FDE68A',
    '#0284C7',
    `<circle cx="336" cy="48" r="42" fill="url(#s21)"/>
     <!-- West: Truong Son Bac mountains & forest -->
     <path d="M0 154 L46 66 L96 116 L142 78 L184 154 Z" fill="#7C2D12" fill-opacity="0.78"/>
     <path d="M0 154 L64 96 L124 140 L172 112 L202 154 Z" fill="#3F6212" fill-opacity="0.58"/>
     <!-- Center: narrow coastal plain + North-South highway & coastal industry -->
     <rect x="176" y="142" width="118" height="68" fill="#CA8A04" fill-opacity="0.62"/>
     <path d="M214 142 L198 210 H244 L238 142 Z" fill="#431407" fill-opacity="0.82"/>
     <line x1="226" y1="148" x2="221" y2="204" stroke="#FEF3C7" stroke-width="2" stroke-dasharray="6 5"/>
     <!-- Coastal refinery / steel silhouette -->
     <rect x="250" y="108" width="38" height="34" fill="#7C2D12"/><rect x="256" y="84" width="6" height="24" fill="#431407"/><rect x="272" y="90" width="6" height="18" fill="#431407"/>
     <!-- East: East Sea & waves -->
     <rect x="294" y="142" width="146" height="68" fill="#0369A1" fill-opacity="0.74"/>
     <path d="M326 142 H388 L378 156 H336 Z" fill="#431407"/>
     <rect x="346" y="130" width="22" height="12" fill="#FFFBEB"/>
     <path d="M304 172 Q324 164 344 172 T384 172 T424 172" fill="none" stroke="#E0F2FE" stroke-width="2.2"/>`
  ),

  // #22 — Duyên hải Nam Trung Bộ và Tây Nguyên: Đặc điểm & Kinh tế biển: Vịnh nước sâu, cảng biển, điện gió ven biển & tàu cá
  '22': svgWrap(
    '22',
    '#FFFBEB',
    '#FDE68A',
    '#0284C7',
    `<circle cx="94" cy="48" r="44" fill="url(#s22)"/>
     <!-- Mountain spurs reaching the sea creating deep bay -->
     <path d="M0 132 L68 78 L142 132 Z" fill="#9A3412" fill-opacity="0.66"/>
     <path d="M276 132 L348 72 L440 124 V132 Z" fill="#7C2D12" fill-opacity="0.68"/>
     <!-- Coastal wind turbines on headland -->
     <g stroke="#431407" stroke-width="2.6" stroke-linecap="round">
       <line x1="348" y1="120" x2="348" y2="54"/><line x1="348" y1="54" x2="328" y2="42"/><line x1="348" y1="54" x2="370" y2="48"/><line x1="348" y1="54" x2="342" y2="78"/>
       <line x1="392" y1="126" x2="392" y2="68"/><line x1="392" y1="68" x2="374" y2="58"/><line x1="392" y1="68" x2="412" y2="62"/><line x1="392" y1="68" x2="386" y2="90"/>
     </g>
     <!-- Deep bay sea -->
     <rect y="132" width="440" height="78" fill="#0369A1" fill-opacity="0.74"/>
     <!-- Seaport crane (left) -->
     <g stroke="#431407" stroke-width="3" fill="none">
       <path d="M78 138 V82 H126"/><line x1="78" y1="82" x2="62" y2="100"/>
     </g>
     <!-- Offshore vessel & bay waves -->
     <path d="M168 148 H262 L248 164 H182 Z" fill="#7C2D12"/>
     <rect x="196" y="130" width="34" height="18" rx="2" fill="#FFFBEB"/>
     <rect x="208" y="122" width="10" height="8" fill="#EA580C"/>
     <path d="M16 178 Q44 170 72 178 T128 178 T184 178 T240 178 T296 178 T352 178 T408 178" fill="none" stroke="#E0F2FE" stroke-width="2.2"/>`
  ),

  // #23 — Duyên hải Nam Trung Bộ và Tây Nguyên: Đất đỏ ba-dan & Tài nguyên rừng: Cao nguyên xếp tầng đất đỏ, rừng đại ngàn & nhà rông + chiêng đồng
  '23': svgWrap(
    '23',
    '#FFF7ED',
    '#FDBA74',
    '#9A3412',
    `<circle cx="348" cy="52" r="46" fill="url(#s23)"/>
     <!-- Subtle gong concentric rings in sky -->
     <g fill="none" stroke="#9A3412" stroke-opacity="0.24" stroke-width="2">
       <circle cx="348" cy="52" r="30"/><circle cx="348" cy="52" r="18"/><circle cx="348" cy="52" r="6" fill="#B45309" fill-opacity="0.35"/>
     </g>
     <!-- Stepped basalt plateaus -->
     <path d="M0 124 H136 L168 144 H304 L336 122 H440 V210 H0 Z" fill="#B45309" fill-opacity="0.48"/>
     <path d="M0 156 Q130 132 256 154 Q355 168 440 144 V210 H0 Z" fill="#9A3412" fill-opacity="0.78"/>
     <!-- Deep forest silhouettes -->
     <g fill="#166534">
       <circle cx="48" cy="126" r="20"/><circle cx="76" cy="132" r="16"/><circle cx="104" cy="128" r="18"/>
       <circle cx="352" cy="126" r="20"/><circle cx="384" cy="122" r="22"/><circle cx="414" cy="130" r="16"/>
     </g>
     <!-- Iconic towering Nha Rong (communal house) -->
     <g fill="#431407">
       <path d="M186 146 L216 48 L246 146 Z"/>
       <rect x="196" y="146" width="40" height="16"/>
       <rect x="200" y="162" width="4" height="14"/><rect x="214" y="162" width="4" height="14"/><rect x="228" y="162" width="4" height="14"/>
       <rect x="210" y="150" width="12" height="10" fill="#FDE68A"/>
     </g>`
  ),

  // #24 — Duyên hải Nam Trung Bộ và Tây Nguyên: Cây công nghiệp & Năng lượng: Nhánh cà phê sai quả trên đất đỏ + điện gió & thủy điện
  '24': svgWrap(
    '24',
    '#FFF7ED',
    '#FDE68A',
    '#B45309',
    `<circle cx="354" cy="48" r="44" fill="url(#s24)"/>
     <!-- Red basalt hills -->
     <path d="M0 142 Q118 96 232 136 Q338 164 440 118 V210 H0 Z" fill="#9A3412" fill-opacity="0.58"/>
     <path d="M0 166 Q140 138 280 164 Q370 180 440 156 V210 H0 Z" fill="#7C2D12" fill-opacity="0.78"/>
     <!-- Wind turbines & solar on highland ridge (right) -->
     <g stroke="#431407" stroke-width="2.8" stroke-linecap="round">
       <line x1="294" y1="152" x2="294" y2="70"/><line x1="294" y1="70" x2="270" y2="56"/><line x1="294" y1="70" x2="320" y2="62"/><line x1="294" y1="70" x2="288" y2="98"/>
       <line x1="364" y1="146" x2="364" y2="82"/><line x1="364" y1="82" x2="344" y2="70"/><line x1="364" y1="82" x2="386" y2="76"/><line x1="364" y1="82" x2="358" y2="106"/>
     </g>
     <!-- Coffee branch with leaves & red berries (left-center focal) -->
     <path d="M36 160 Q98 112 192 84" fill="none" stroke="#431407" stroke-width="4.5" stroke-linecap="round"/>
     <g fill="#15803D">
       <ellipse cx="92" cy="112" rx="22" ry="10" transform="rotate(-38 92 112)"/>
       <ellipse cx="132" cy="126" rx="22" ry="10" transform="rotate(24 132 126)"/>
       <ellipse cx="156" cy="84" rx="22" ry="10" transform="rotate(-24 156 84)"/>
       <ellipse cx="192" cy="96" rx="20" ry="9" transform="rotate(22 192 96)"/>
     </g>
     <!-- Ripe red coffee cherries -->
     <g fill="#DC2626" stroke="#FFFBEB" stroke-width="1">
       <circle cx="104" cy="128" r="6"/><circle cx="115" cy="122" r="6"/><circle cx="112" cy="134" r="5.5"/>
       <circle cx="148" cy="102" r="6"/><circle cx="159" cy="106" r="5.5"/><circle cx="144" cy="112" r="5.5"/>
     </g>`
  ),

  // #25 — Đông Nam Bộ: Đầu tàu kinh tế cả nước: Tháp tài chính chọc trời, cảng nước sâu & giàn khoan dầu khí
  '25': svgWrap(
    '25',
    '#FFF7ED',
    '#FED7AA',
    '#EA580C',
    `<circle cx="348" cy="48" r="48" fill="url(#s25)"/>
     <!-- Financial center skyscrapers (left-center) -->
     <g fill="#431407" fill-opacity="0.88">
       <rect x="34" y="96" width="26" height="72"/><rect x="66" y="72" width="32" height="96"/>
       <path d="M106 168 V46 L124 26 L142 46 V168 Z"/>
       <rect x="150" y="64" width="36" height="104"/><rect x="194" y="88" width="28" height="80"/>
     </g>
     <g fill="#FDE68A" fill-opacity="0.85">
       <rect x="116" y="56" width="16" height="5"/><rect x="116" y="70" width="16" height="5"/><rect x="116" y="84" width="16" height="5"/><rect x="116" y="98" width="16" height="5"/>
       <rect x="160" y="78" width="8" height="7"/><rect x="172" y="78" width="8" height="7"/><rect x="160" y="94" width="8" height="7"/><rect x="172" y="94" width="8" height="7"/>
     </g>
     <!-- Deep-sea container port & offshore oil platform (right) -->
     <rect x="242" y="148" width="198" height="62" fill="#0369A1" fill-opacity="0.7"/>
     <g stroke="#7C2D12" stroke-width="3" fill="none">
       <path d="M266 154 V84 H316"/><line x1="266" y1="84" x2="250" y2="100"/>
     </g>
     <g stroke="#431407" stroke-width="2.4" fill="none">
       <rect x="344" y="128" width="54" height="9" fill="#431407"/>
       <line x1="354" y1="137" x2="354" y2="160"/><line x1="388" y1="137" x2="388" y2="160"/>
       <path d="M358 128 L371 84 L384 128 M362 112 H380"/>
     </g>
     <rect y="168" width="248" height="42" fill="#431407" fill-opacity="0.72"/>`
  ),

  // #26 — Đồng bằng sông Cửu Long: Vựa lúa & Thủy sản lớn nhất: Sông nước, cánh đồng lúa chín, thuyền chợ nổi, hàng dừa & điện gió
  '26': svgWrap(
    '26',
    '#FEFCE8',
    '#FDE68A',
    '#D97706',
    `<circle cx="96" cy="48" r="44" fill="url(#s26)"/>
     <!-- Coastal wind turbines in distance -->
     <g stroke="#92400E" stroke-width="2" stroke-linecap="round" stroke-opacity="0.72">
       <line x1="342" y1="124" x2="342" y2="76"/><line x1="342" y1="76" x2="328" y2="68"/><line x1="342" y1="76" x2="358" y2="72"/><line x1="342" y1="76" x2="338" y2="94"/>
       <line x1="382" y1="124" x2="382" y2="84"/><line x1="382" y1="84" x2="370" y2="76"/><line x1="382" y1="84" x2="396" y2="80"/>
     </g>
     <!-- Golden rice delta horizon -->
     <rect y="124" width="440" height="86" fill="#CA8A04" fill-opacity="0.72"/>
     <path d="M0 144 H440 M0 164 H440" stroke="#FEF08A" stroke-width="1.6" stroke-opacity="0.55"/>
     <!-- Mekong wide branching river -->
     <path d="M168 124 Q198 152 142 210 H292 Q256 156 226 124 Z" fill="#0284C7" fill-opacity="0.78"/>
     <!-- Floating market wooden sampan boat -->
     <path d="M174 166 Q214 182 254 166 Q244 178 214 180 Q184 178 174 166 Z" fill="#431407"/>
     <circle cx="204" cy="164" r="6" fill="#EA580C"/><circle cx="216" cy="162" r="6" fill="#FACC15"/><circle cx="228" cy="164" r="5.5" fill="#16A34A"/>
     <!-- Coconut palm silhouettes on riverbanks -->
     <g stroke="#3F6212" fill="none" stroke-linecap="round">
       <path d="M62 162 Q68 122 86 92" stroke-width="5"/>
       <path d="M86 92 Q62 84 48 98 M86 92 Q68 72 58 76 M86 92 Q108 80 120 94 M86 92 Q102 96 112 110" stroke-width="3.2"/>
       <path d="M358 164 Q348 128 332 102" stroke-width="4.5"/>
       <path d="M332 102 Q310 94 298 106 M332 102 Q352 90 366 102 M332 102 Q346 108 354 120" stroke-width="3"/>
     </g>`
  ),

  // #27 — Các vùng kinh tế trọng điểm: Dải chữ S Việt Nam với 4 cực tăng trưởng phát sáng lan tỏa
  '27': svgWrap(
    '27',
    '#FFF7ED',
    '#FED7AA',
    '#EA580C',
    `<circle cx="220" cy="105" r="88" fill="url(#s27)"/>
     <!-- Subtle horizontal map graticule -->
     <g stroke="#9A3412" stroke-opacity="0.14" stroke-width="1" stroke-dasharray="4 5">
       <line x1="0" y1="52" x2="440" y2="52"/><line x1="0" y1="105" x2="440" y2="105"/><line x1="0" y1="158" x2="440" y2="158"/>
       <line x1="110" y1="0" x2="110" y2="210"/><line x1="220" y1="0" x2="220" y2="210"/><line x1="330" y1="0" x2="330" y2="210"/>
     </g>
     <!-- Stylized horizontal economic corridor arc connecting 4 key growth poles -->
     <path d="M88 64 C156 54 206 118 262 114 C308 110 332 146 364 152" fill="none" stroke="#7C2D12" stroke-width="3.5" stroke-dasharray="6 5"/>
     <!-- 4 glowing growth poles (North, Central, South, Mekong Delta) -->
     <g>
       <circle cx="96" cy="66" r="24" fill="#EA580C" fill-opacity="0.22"/><circle cx="96" cy="66" r="14" fill="#C2410C" fill-opacity="0.55"/><circle cx="96" cy="66" r="7" fill="#FFFBEB"/>
       <circle cx="196" cy="96" r="20" fill="#EA580C" fill-opacity="0.2"/><circle cx="196" cy="96" r="11" fill="#C2410C" fill-opacity="0.55"/><circle cx="196" cy="96" r="5.5" fill="#FFFBEB"/>
       <circle cx="294" cy="124" r="26" fill="#EA580C" fill-opacity="0.24"/><circle cx="294" cy="124" r="15" fill="#9A3412" fill-opacity="0.65"/><circle cx="294" cy="124" r="7.5" fill="#FFFBEB"/>
       <circle cx="358" cy="150" r="19" fill="#EA580C" fill-opacity="0.2"/><circle cx="358" cy="150" r="10.5" fill="#C2410C" fill-opacity="0.55"/><circle cx="358" cy="150" r="5" fill="#FFFBEB"/>
     </g>
     <!-- Subtle rising skyline & port silhouettes anchoring left and right -->
     <g fill="#431407" fill-opacity="0.35">
       <rect x="24" y="138" width="16" height="36"/><rect x="44" y="122" width="18" height="52"/><rect x="66" y="144" width="14" height="30"/>
       <rect x="382" y="128" width="18" height="46"/><rect x="404" y="114" width="16" height="60"/>
     </g>
     <rect y="174" width="440" height="36" fill="#431407" fill-opacity="0.52"/>`
  ),

  // #28 — Liên kết vùng: Đường cao tốc & cung kết nối liên thông Vùng cao – Trung tâm công nghiệp – Cảng biển
  '28': svgWrap(
    '28',
    '#FFFBEB',
    '#FDE68A',
    '#C2410C',
    `<circle cx="220" cy="54" r="44" fill="url(#s28)"/>
     <!-- 3 linked zones: Highlands (left), Industry/City (center), Seaport (right) -->
     <path d="M18 148 L56 84 L94 128 L124 96 L154 148 Z" fill="#3F6212" fill-opacity="0.72"/>
     <g fill="#7C2D12">
       <rect x="178" y="96" width="22" height="52"/><rect x="204" y="76" width="26" height="72"/><rect x="234" y="106" width="22" height="42"/>
     </g>
     <rect x="284" y="148" width="156" height="62" fill="#0369A1" fill-opacity="0.72"/>
     <g stroke="#431407" stroke-width="2.8" fill="none">
       <path d="M312 148 V92 H356"/><line x1="312" y1="92" x2="298" y2="108"/>
     </g>
     <path d="M342 150 H412 L402 164 H352 Z" fill="#431407"/>
     <rect x="364" y="138" width="24" height="12" fill="#FFFBEB"/>
     <!-- Sweeping inter-regional expressway & glowing connection arcs -->
     <path d="M74 82 Q146 32 216 68 Q284 32 344 82" fill="none" stroke="#EA580C" stroke-width="3" stroke-dasharray="6 4"/>
     <circle cx="74" cy="82" r="5" fill="#FFFBEB" stroke="#EA580C" stroke-width="2.5"/>
     <circle cx="216" cy="68" r="6" fill="#FFFBEB" stroke="#EA580C" stroke-width="2.5"/>
     <circle cx="344" cy="82" r="5" fill="#FFFBEB" stroke="#EA580C" stroke-width="2.5"/>
     <!-- Connecting highway ribbon across bottom -->
     <path d="M0 166 Q120 146 220 164 Q310 180 440 162 V186 Q310 202 220 186 Q120 168 0 186 Z" fill="#431407" fill-opacity="0.82"/>
     <path d="M10 176 Q120 158 220 175 Q310 191 430 174" fill="none" stroke="#FEF3C7" stroke-width="2" stroke-dasharray="10 7"/>`
  ),

  // #29 — Phát triển bền vững và tăng trưởng xanh: Vòng tuần hoàn xanh ôm lá cây, tuabin gió, pin mặt trời & đô thị xanh
  '29': svgWrap(
    '29',
    '#FEFCE8',
    '#D9F99D',
    '#15803D',
    `<circle cx="220" cy="96" r="76" fill="url(#s29)"/>
     <!-- Circular economy ring with directional arrows -->
     <g fill="none" stroke="#166534" stroke-width="4.5" stroke-linecap="round" stroke-opacity="0.72">
       <path d="M164 62 A66 66 0 0 1 280 68"/>
       <path d="M286 106 A66 66 0 0 1 174 148"/>
       <path d="M154 126 A66 66 0 0 1 154 78"/>
     </g>
     <polygon points="284,72 284,56 270,66" fill="#166534"/>
     <polygon points="168,148 184,152 178,138" fill="#166534"/>
     <polygon points="154,72 144,86 160,86" fill="#166534"/>
     <!-- Center green leaf + wind turbine -->
     <path d="M202 134 C180 108 188 74 222 60 C236 86 226 118 202 134 Z" fill="#15803D"/>
     <path d="M202 134 Q210 100 220 68" fill="none" stroke="#FEF9C3" stroke-width="2"/>
     <g stroke="#431407" stroke-width="2.6" stroke-linecap="round">
       <line x1="252" y1="142" x2="252" y2="88"/><line x1="252" y1="88" x2="236" y2="78"/><line x1="252" y1="88" x2="270" y2="84"/><line x1="252" y1="88" x2="248" y2="108"/>
     </g>
     <!-- Eco green rolling ground & solar panels -->
     <path d="M0 154 Q115 136 220 152 Q330 168 440 146 V210 H0 Z" fill="#14532D" fill-opacity="0.75"/>
     <polygon points="62,158 72,140 116,140 106,158" fill="#0369A1" stroke="#FEF9C3" stroke-width="1.4"/>
     <polygon points="324,158 334,140 378,140 368,158" fill="#0369A1" stroke="#FEF9C3" stroke-width="1.4"/>`
  ),

  // #30 — Vùng biển đảo và kinh tế biển: Hải đăng tỏa sáng trên đảo, quần đảo xa bờ, tàu biển & điện gió ngoài khơi
  '30': svgWrap(
    '30',
    '#FFFBEB',
    '#FDE68A',
    '#0284C7',
    `<circle cx="98" cy="48" r="44" fill="url(#s30)"/>
     <!-- Lighthouse beam -->
     <polygon points="104,64 252,32 252,88" fill="#FFFBEB" fill-opacity="0.34"/>
     <!-- Sea horizon -->
     <rect y="128" width="440" height="82" fill="#0369A1" fill-opacity="0.76"/>
     <!-- Frontline island + lighthouse (left) -->
     <path d="M36 128 Q84 94 146 128 Z" fill="#0F766E"/>
     <polygon points="88,108 94,68 106,68 112,108" fill="#FFFBEB" stroke="#7C2D12" stroke-width="1.4"/>
     <rect x="92" y="80" width="16" height="8" fill="#DC2626"/>
     <rect x="94" y="60" width="12" height="8" fill="#EA580C"/>
     <polygon points="92,60 100,52 108,60" fill="#431407"/>
     <!-- Distant archipelago islands (right) -->
     <path d="M274 128 Q304 98 334 128 Z" fill="#0F766E" fill-opacity="0.72"/>
     <path d="M326 128 Q352 106 378 128 Z" fill="#0F766E" fill-opacity="0.58"/>
     <!-- Offshore wind turbines -->
     <g stroke="#FFFBEB" stroke-width="2.4" stroke-linecap="round">
       <line x1="388" y1="136" x2="388" y2="74"/><line x1="388" y1="74" x2="370" y2="62"/><line x1="388" y1="74" x2="408" y2="68"/><line x1="388" y1="74" x2="382" y2="98"/>
     </g>
     <!-- Maritime vessel -->
     <path d="M174 146 H258 L246 162 H186 Z" fill="#7C2D12"/>
     <rect x="200" y="130" width="30" height="16" fill="#FFFBEB"/>
     <rect x="210" y="122" width="10" height="8" fill="#EA580C"/>
     <!-- Ocean waves -->
     <path d="M0 174 Q24 165 48 174 T96 174 T144 174 T192 174 T240 174 T288 174 T336 174 T384 174 T432 174" fill="none" stroke="#E0F2FE" stroke-width="2.2" stroke-opacity="0.82"/>
     <path d="M16 192 Q40 184 64 192 T112 192 T160 192 T208 192 T256 192 T304 192 T352 192 T400 192" fill="none" stroke="#BAE6FD" stroke-width="1.8" stroke-opacity="0.72"/>`
  ),
};

export function getCardIllustrationSvg(cardId?: string): string {
  const key = String(cardId || '01').padStart(2, '0');
  return CARD_ILLUSTRATIONS[key] || CARD_ILLUSTRATIONS['01'];
}

export function getCardIllustrationDataUrl(cardId?: string): string {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(getCardIllustrationSvg(cardId));
}
