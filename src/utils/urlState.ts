import { CardOverride, FlashCard, OverridesMap } from '../types/flashcard';

export const STORAGE_KEY = 'tridia_ktxh_vn_overrides_v1';
export const QR_BASE_URL = 'https://flashcard-KTXH-vn-edu.pages.dev/';

export interface ParsedVideo {
  provider: 'youtube' | 'gdrive' | 'invalid';
  id: string;
  embedUrl: string;
  compactToken: string;
}

/**
 * Validates and parses YouTube or Google Drive URLs into safe embed URLs.
 */
export function parseVideoUrl(rawUrl: string): ParsedVideo | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Compact token format from URL parameter (e.g. "yt:dQw4w9WgXcQ" or "gd:1AbCdEf...")
  if (trimmed.startsWith('yt:')) {
    const id = trimmed.slice(3).trim();
    if (/^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
      return {
        provider: 'youtube',
        id,
        embedUrl: `https://www.youtube.com/embed/${id}?rel=0`,
        compactToken: `yt:${id}`,
      };
    }
  }
  if (trimmed.startsWith('gd:')) {
    const id = trimmed.slice(3).trim();
    if (/^[a-zA-Z0-9_-]{10,80}$/.test(id)) {
      return {
        provider: 'gdrive',
        id,
        embedUrl: `https://drive.google.com/file/d/${id}/preview`,
        compactToken: `gd:${id}`,
      };
    }
  }

  // Raw YouTube ID fallback
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return {
      provider: 'youtube',
      id: trimmed,
      embedUrl: `https://www.youtube.com/embed/${trimmed}?rel=0`,
      compactToken: `yt:${trimmed}`,
    };
  }

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return { provider: 'invalid', id: '', embedUrl: '', compactToken: '' };
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    return { provider: 'invalid', id: '', embedUrl: '', compactToken: '' };
  }

  const host = url.hostname.toLowerCase();

  // YouTube formats
  if (host.includes('youtube.com') || host.includes('youtu.be') || host.includes('youtube-nocookie.com')) {
    let ytId = '';
    if (host.includes('youtu.be')) {
      ytId = url.pathname.replace(/^\//, '').split('/')[0];
    } else if (url.pathname.startsWith('/embed/')) {
      ytId = url.pathname.split('/embed/')[1]?.split('/')[0] || '';
    } else if (url.pathname.startsWith('/shorts/')) {
      ytId = url.pathname.split('/shorts/')[1]?.split('/')[0] || '';
    } else if (url.pathname.startsWith('/live/')) {
      ytId = url.pathname.split('/live/')[1]?.split('/')[0] || '';
    } else {
      ytId = url.searchParams.get('v') || '';
    }

    if (/^[a-zA-Z0-9_-]{6,20}$/.test(ytId)) {
      return {
        provider: 'youtube',
        id: ytId,
        embedUrl: `https://www.youtube.com/embed/${ytId}?rel=0`,
        compactToken: `yt:${ytId}`,
      };
    }
  }

  // Google Drive formats
  if (host.includes('drive.google.com')) {
    const fileMatch = url.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    const idParam = url.searchParams.get('id');
    const gdId = fileMatch?.[1] || idParam || '';
    if (/^[a-zA-Z0-9_-]{10,80}$/.test(gdId)) {
      return {
        provider: 'gdrive',
        id: gdId,
        embedUrl: `https://drive.google.com/file/d/${gdId}/preview`,
        compactToken: `gd:${gdId}`,
      };
    }
  }

  return { provider: 'invalid', id: '', embedUrl: '', compactToken: '' };
}

export function expandCompactVideoToken(token: string): string {
  const parsed = parseVideoUrl(token);
  if (!parsed || parsed.provider === 'invalid') return '';
  if (parsed.provider === 'youtube') {
    return `https://www.youtube.com/watch?v=${parsed.id}`;
  }
  return `https://drive.google.com/file/d/${parsed.id}/view`;
}

export function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/src/assets/') || trimmed.startsWith('data:image/')) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

// UTF-8 safe Base64URL encoding for compact URL sharing
function encodeBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeBase64Url(input: string): string | null {
  try {
    const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (input.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

interface CompactPatch {
  t?: string; // title
  r?: string; // region
  s?: string; // shortDesc
  k?: string; // keyTakeaway
  i?: string; // image
  n?: [string, string][]; // knowledge pairs
}

/**
 * Builds the shareable QR URL for a specific card, encoding only edited fields
 * so the QR code stays clean, lightweight, and works across any device with zero server.
 */
export function buildCardShareUrl(
  baseCard: FlashCard,
  effectiveCard: FlashCard,
  includeQrView = true
): string {
  const params = new URLSearchParams();
  params.set('card', `TN${effectiveCard.id}`);
  if (includeQrView) {
    params.set('view', 'qr');
  }

  // Video parameter (?v=yt:ID or gd:ID)
  if (effectiveCard.videoUrl.trim()) {
    const parsed = parseVideoUrl(effectiveCard.videoUrl);
    if (parsed && parsed.provider !== 'invalid') {
      params.set('v', parsed.compactToken);
    }
  }

  // Compact diff patch only for fields that differ from baseCard
  const patch: CompactPatch = {};
  if (effectiveCard.title !== baseCard.title) patch.t = effectiveCard.title;
  if (effectiveCard.region !== baseCard.region) patch.r = effectiveCard.region;
  if (effectiveCard.shortDesc !== baseCard.shortDesc) patch.s = effectiveCard.shortDesc;
  if (effectiveCard.keyTakeaway !== baseCard.keyTakeaway) patch.k = effectiveCard.keyTakeaway;
  if (effectiveCard.image !== baseCard.image) patch.i = effectiveCard.image;

  const knowledgeChanged = effectiveCard.knowledge.some(
    (kp, idx) => kp.label !== baseCard.knowledge[idx].label || kp.detail !== baseCard.knowledge[idx].detail
  );
  if (knowledgeChanged) {
    patch.n = effectiveCard.knowledge.map((kp) => [kp.label, kp.detail]);
  }

  if (Object.keys(patch).length > 0) {
    const encoded = encodeBase64Url(JSON.stringify(patch));
    // Guard against overly huge QR payloads if user pasted huge base64 data URI
    if (encoded.length < 1400) {
      params.set('p', encoded);
    }
  }

  if (includeQrView) {
    return `${QR_BASE_URL}?${params.toString()}`;
  }

  const origin = window.location.origin;
  const pathname = window.location.pathname;
  return `${origin}${pathname}?${params.toString()}`;
}

export interface InitialUrlState {
  cardId: string | null;
  isQrMode: boolean;
  urlOverride: CardOverride | null;
}

export function readInitialUrlState(): InitialUrlState {
  const params = new URLSearchParams(window.location.search);
  const rawCard = params.get('card');
  const cardId = rawCard ? rawCard.trim().replace(/^tn/i, '').padStart(2, '0') : null;
  const isQrMode = params.get('view') === 'qr';

  const override: CardOverride = {};
  const vParam = params.get('v');
  if (vParam) {
    const expanded = expandCompactVideoToken(vParam);
    if (expanded) {
      override.videoUrl = expanded;
    }
  }

  const imgParam = params.get('img');
  if (imgParam && isSafeImageUrl(imgParam)) {
    override.image = imgParam;
  }

  const pParam = params.get('p');
  if (pParam) {
    const decodedStr = decodeBase64Url(pParam);
    if (decodedStr) {
      try {
        const patch = JSON.parse(decodedStr) as CompactPatch;
        if (typeof patch.t === 'string') override.title = patch.t;
        if (typeof patch.r === 'string') override.region = patch.r;
        if (typeof patch.s === 'string') override.shortDesc = patch.s;
        if (typeof patch.k === 'string') override.keyTakeaway = patch.k;
        if (typeof patch.i === 'string' && isSafeImageUrl(patch.i)) override.image = patch.i;
        if (Array.isArray(patch.n) && patch.n.length === 4) {
          override.knowledge = patch.n.map((item) => ({
            label: String(item[0] || ''),
            detail: String(item[1] || ''),
          })) as FlashCard['knowledge'];
        }
      } catch {
        // Ignore malformed patch gracefully
      }
    }
  }

  return {
    cardId,
    isQrMode,
    urlOverride: Object.keys(override).length > 0 ? override : null,
  };
}

export function loadLocalOverrides(): OverridesMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as OverridesMap) : {};
  } catch {
    return {};
  }
}

export function saveLocalOverrides(map: OverridesMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function mergeCardWithOverride(base: FlashCard, override?: CardOverride): FlashCard {
  if (!override) return base;
  return {
    ...base,
    title: override.title ?? base.title,
    region: override.region ?? base.region,
    shortDesc: override.shortDesc ?? base.shortDesc,
    keyTakeaway: override.keyTakeaway ?? base.keyTakeaway,
    image: override.image && isSafeImageUrl(override.image) ? override.image : base.image,
    videoUrl: override.videoUrl ?? base.videoUrl,
    knowledge: override.knowledge ?? base.knowledge,
  };
}
