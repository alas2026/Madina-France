export const PUBLIC_PLACE_NAME = 'MADINA FRANCE';
export const GOOGLE_MAPS_SHORT_URL = 'https://maps.app.goo.gl/HuahYxHjYx55d56N9';
export const GOOGLE_MAPS_VISITOR_URL = 'https://maps.app.goo.gl/Fo1GLqZvBxU4yRjs5';
// Resolved directly from the supplied Google Maps links (HTTP 302 Location headers)
export const MADINA_FRANCE_LOCATION = {
  lat: 13.3225888,
  lng: -15.755231,
  label: 'MADINA FRANCE',
  region: 'Sédhiou Region, Senegal',
} as const;

export const ALLOWED_PROJECT_STATUSES = [
  'PROPOSED PROJECT',
  'PLANNING',
  'SEEKING PARTNERS',
  'IN PROGRESS',
  'COMPLETED',
] as const;

export type ProjectStatus = (typeof ALLOWED_PROJECT_STATUSES)[number];

export function formatDirectionsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${lat},${lng}`)}`;
}

export function sanitizeWhatsappDigits(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

export function buildWhatsappUrl(phone: string, message?: string): string | null {
  const digits = sanitizeWhatsappDigits(phone);
  if (digits.length < 7) return null;
  const base = `https://wa.me/${digits}`;
  if (!message || !message.trim()) return base;
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function isSafeUrl(url: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export interface MediaFilterItem {
  categorySlug: string;
  mediaType: string;
  isConceptual: boolean;
}

export function filterMediaItems<T extends MediaFilterItem>(
  items: T[],
  categorySlug: string,
  mediaType: 'all' | 'photo' | 'video' = 'all'
): T[] {
  return items.filter((item) => {
    const matchesCategory = categorySlug === 'all' || item.categorySlug === categorySlug;
    const matchesType = mediaType === 'all' || item.mediaType === mediaType;
    return matchesCategory && matchesType;
  });
}

export function prioritizeAuthenticMedia<T extends MediaFilterItem>(items: T[]): T[] {
  return [...items].sort((a, b) => Number(a.isConceptual) - Number(b.isConceptual));
}

export interface PublicContactInput {
  publicPhone: string;
  publicWhatsappEnabled: boolean;
  privateOwnerPhone?: string;
}

export function resolvePublicContactPhone(input: PublicContactInput): {
  displayPhone: string | null;
  whatsappUrl: string | null;
} {
  if (!input.publicWhatsappEnabled) {
    const cleanPhone = input.publicPhone.trim();
    return {
      displayPhone: cleanPhone || null,
      whatsappUrl: null,
    };
  }
  const sourcePhone = input.publicPhone.trim();
  if (!sourcePhone) {
    return { displayPhone: null, whatsappUrl: null };
  }
  return {
    displayPhone: sourcePhone,
    whatsappUrl: buildWhatsappUrl(
      sourcePhone,
      'Hello, I am reaching out via the official MADINA FRANCE community website.'
    ),
  };
}

export interface EnquiryPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export function validateEnquiryPayload(payload: EnquiryPayload): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};
  if (!payload.fullName || payload.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!isValidEmail(payload.email || '')) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!payload.subject || payload.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject.';
  }
  if (!payload.message || payload.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatReadableDate(isoOrDate: string): string {
  if (!isoOrDate) return '';
  const parsed = new Date(isoOrDate);
  if (Number.isNaN(parsed.getTime())) return isoOrDate;
  return parsed.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
