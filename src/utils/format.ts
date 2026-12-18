import type { ServiceItem } from '@/types/salon';

export function formatPrice(price?: number | string): string | null {
  if (price === undefined || price === null) return null;
  if (typeof price === 'number') {
    if (!Number.isFinite(price)) return null;
    return `${price} €`;
  }
  const trimmed = price.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function parsePriceNumeric(price?: number | string): {
  amount: number | null;
  isApproximate: boolean;
} {
  if (price === undefined || price === null) {
    return { amount: null, isApproximate: false };
  }
  if (typeof price === 'number') {
    return Number.isFinite(price)
      ? { amount: price, isApproximate: false }
      : { amount: null, isApproximate: false };
  }

  const trimmed = price.trim();
  if (!trimmed) return { amount: null, isApproximate: false };

  const match = trimmed.match(/(\d+(?:[.,]\d+)?)/);
  if (!match) {
    return { amount: null, isApproximate: true };
  }
  const parsed = Number(match[1].replace(',', '.'));
  const hasPrefix = /partir|env|dès|sur\s+devis/i.test(trimmed);
  return {
    amount: Number.isFinite(parsed) ? parsed : null,
    isApproximate: hasPrefix,
  };
}

export function computeServicesTotals(
  items: ServiceItem[],
  onRequestLabel: string,
): { totalPriceText: string | null; totalDurationMin: number } {
  if (items.length === 0) {
    return { totalPriceText: null, totalDurationMin: 0 };
  }

  let sum = 0;
  let hasNumeric = false;
  let hasMissingOrVariable = false;
  let hasApproximate = false;
  let totalDurationMin = 0;

  for (const item of items) {
    const parsed = parsePriceNumeric(item.price);
    if (parsed.amount !== null) {
      sum += parsed.amount;
      hasNumeric = true;
      if (parsed.isApproximate) hasApproximate = true;
    } else if (item.price !== undefined && String(item.price).trim() !== '') {
      hasMissingOrVariable = true;
    }

    totalDurationMin += parseDurationMinutes(item.duration);
  }

  let totalPriceText: string | null = null;
  if (hasNumeric && !hasMissingOrVariable && !hasApproximate) {
    totalPriceText = `${sum} €`;
  } else if (hasNumeric && (hasApproximate || hasMissingOrVariable)) {
    totalPriceText = `À partir de ${sum} €`;
  } else if (hasMissingOrVariable) {
    totalPriceText = onRequestLabel;
  }

  return { totalPriceText, totalDurationMin };
}

export function parseDurationMinutes(duration?: number | string): number {
  if (duration === undefined || duration === null) return 0;
  if (typeof duration === 'number') return Number.isFinite(duration) ? duration : 0;
  const match = duration.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}

export function formatDuration(duration?: number | string, unit: string = 'min'): string | null {
  if (duration === undefined || duration === null) return null;
  if (typeof duration === 'number') {
    if (!Number.isFinite(duration) || duration <= 0) return null;
    if (duration >= 60) {
      const h = Math.floor(duration / 60);
      const m = duration % 60;
      return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, '0')}`;
    }
    return `${duration} ${unit}`;
  }
  const trimmed = duration.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function formatTotalDuration(totalMin: number, unit: string = 'min'): string | null {
  if (totalMin <= 0) return null;
  return formatDuration(totalMin, unit);
}

export function cleanTelHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

export function buildWhatsappUrl(whatsapp: string, message?: string): string {
  const digits = whatsapp.replace(/\D/g, '');
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function buildGoogleMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildAppleMapsUrl(query: string): string {
  return `https://maps.apple.com/?q=${encodeURIComponent(query)}`;
}

export function buildGoogleMapsEmbedUrl(query: string): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

export function resolveGalleryItem(
  item: string | { src: string; alt?: string; caption?: string },
  fallbackAlt: string,
): { src: string; alt: string; caption?: string } {
  if (typeof item === 'string') {
    return { src: item, alt: fallbackAlt };
  }
  return {
    src: item.src,
    alt: item.alt || item.caption || fallbackAlt,
    caption: item.caption,
  };
}

