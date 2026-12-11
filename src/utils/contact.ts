import { BRAND } from '../data/siteData';

export interface QuickQuizPayload {
  need: string;
  timeline: string;
  countryCode: string;
  whatsappNumber: string;
  pageLabel?: string;
}

export function normalizePhoneDigits(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function validateWhatsAppPhone(raw: string): string | null {
  const digits = normalizePhoneDigits(raw);
  if (digits.length === 0) {
    return 'Please enter your WhatsApp number so we can reply.';
  }
  if (digits.length < 7 || digits.length > 15) {
    return 'Please enter a valid WhatsApp number (7 to 15 digits).';
  }
  return null;
}

export function formatFullPhone(countryCode: string, whatsappNumber: string): string {
  const digits = normalizePhoneDigits(whatsappNumber);
  const trimmedCode = countryCode.trim();
  if (!trimmedCode || trimmedCode === 'other') {
    return digits;
  }
  const cleanCode = trimmedCode.startsWith('+') ? trimmedCode : `+${trimmedCode}`;
  return `${cleanCode} ${digits}`;
}

export function getActiveWhatsAppNumber(): string {
  const configured =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_WHATSAPP_NUMBER
      ? String(import.meta.env.VITE_WHATSAPP_NUMBER)
      : BRAND.whatsappNumber;
  return configured.replace(/[^\d]/g, '') || BRAND.whatsappNumber.replace(/[^\d]/g, '');
}

export function buildWhatsAppHref(customMessage?: string): string {
  const cleanDigits = getActiveWhatsAppNumber();
  const text =
    customMessage?.trim() ||
    'Hello BrightPeak, I would like to chat about a project for my business.';
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(text)}`;
}

export function buildDirectWhatsAppHref(phoneOrMessage?: string, customMessage?: string): string {
  if (customMessage !== undefined) {
    const cleanDigits = (phoneOrMessage || '').replace(/[^\d]/g, '') || getActiveWhatsAppNumber();
    const text =
      customMessage.trim() ||
      'Hello BrightPeak, I would like to chat about a project for my business.';
    return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(text)}`;
  }
  return buildWhatsAppHref(phoneOrMessage);
}

export function buildQuizWhatsAppMessage(payload: QuickQuizPayload): string {
  const fullPhone = formatFullPhone(payload.countryCode, payload.whatsappNumber);
  const lines = [
    'Hi BrightPeak! Here are my project details:',
    `• Need: ${payload.need}`,
    `• Timeline: ${payload.timeline}`,
    `• My WhatsApp: ${fullPhone}`,
  ];
  if (payload.pageLabel) {
    lines.push(`• Page: ${payload.pageLabel}`);
  }
  lines.push('Looking forward to hearing from you!');
  return lines.join('\n');
}

export function buildQuizWhatsAppHref(payload: QuickQuizPayload): string {
  return buildWhatsAppHref(buildQuizWhatsAppMessage(payload));
}

export function openExternalLinkSafely(href: string): void {
  if (typeof document === 'undefined') return;
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
