import type {CmsMenuItem, PricingDisplayConfig} from '../types/cms';

export function formatCadPrice(amount: number): string {
  return `$${amount.toFixed(2)} CAD`;
}

export function formatCadShort(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function parseNumericPrice(raw: unknown): number | null {
  if (typeof raw === 'number') {
    return Number.isFinite(raw) && raw >= 0 ? Math.round(raw * 100) / 100 : null;
  }
  if (typeof raw === 'string') {
    const cleaned = raw.replace(/[^0-9.-]/g, '').trim();
    if (!cleaned) return null;
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) && parsed >= 0
      ? Math.round(parsed * 100) / 100
      : null;
  }
  return null;
}

export function validatePriceInput(
  raw: string,
  options: {required?: boolean; label: string},
): {ok: true; value: number | null} | {ok: false; error: string} {
  const trimmed = raw.trim();
  if (!trimmed) {
    if (options.required) {
      return {ok: false, error: `${options.label} is required.`};
    }
    return {ok: true, value: null};
  }
  // Reject non-numeric junk such as "abc", "$--", "12.3.4"
  const normalized = trimmed.replace(/^\$/, '').replace(/\s*CAD$/i, '').trim();
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
    return {
      ok: false,
      error: `${options.label} must be a valid non-negative CAD amount (e.g., 7.99).`,
    };
  }
  const num = Number(normalized);
  if (!Number.isFinite(num) || num < 0) {
    return {
      ok: false,
      error: `${options.label} must be 0.00 or higher.`,
    };
  }
  return {ok: true, value: Math.round(num * 100) / 100};
}

export function getLocalIsoDate(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isPromoWindowOpen(
  startDate: string | null | undefined,
  endDate: string | null | undefined,
  pricingDisplay: PricingDisplayConfig,
  todayIso?: string,
): boolean {
  const today = todayIso ?? getLocalIsoDate();
  const effectiveStart = (startDate ?? '').trim() || pricingDisplay.defaultPromoStartDate.trim();
  const effectiveEnd = (endDate ?? '').trim() || pricingDisplay.defaultPromoEndDate.trim();

  if (effectiveStart && today < effectiveStart) {
    return false;
  }
  if (pricingDisplay.autoHideAfterEventEnd && effectiveEnd && today > effectiveEnd) {
    return false;
  }
  return true;
}

export interface ResolvedItemPricing {
  regularPrice: number | null;
  specialPrice: number | null;
  showRegular: boolean;
  showSpecial: boolean;
  strikeRegular: boolean;
  savingsAmount: number | null;
}

export function resolveItemPricing(
  item: CmsMenuItem,
  pricingDisplay: PricingDisplayConfig,
  todayIso?: string,
): ResolvedItemPricing {
  const regularPrice = item.regularPrice ?? parseNumericPrice(item.price);
  const specialPrice = item.specialPrice;

  const hasValidSpecial =
    item.isSpecialActive &&
    specialPrice !== null &&
    Number.isFinite(specialPrice) &&
    pricingDisplay.showSpecialPrices &&
    isPromoWindowOpen(item.specialStartDate, item.specialEndDate, pricingDisplay, todayIso);

  if (pricingDisplay.mode === 'regular-only') {
    return {
      regularPrice,
      specialPrice,
      showRegular: regularPrice !== null,
      showSpecial: false,
      strikeRegular: false,
      savingsAmount: null,
    };
  }

  if (pricingDisplay.mode === 'special-only') {
    const useSpecial = hasValidSpecial && specialPrice !== null;
    return {
      regularPrice,
      specialPrice,
      showRegular: !useSpecial && regularPrice !== null,
      showSpecial: useSpecial,
      strikeRegular: false,
      savingsAmount:
        useSpecial && regularPrice !== null && specialPrice < regularPrice
          ? Math.round((regularPrice - specialPrice) * 100) / 100
          : null,
    };
  }

  // mode === 'both'
  const showSpecial = hasValidSpecial && specialPrice !== null;
  const showRegular = regularPrice !== null;
  const strikeRegular =
    showSpecial && showRegular && specialPrice !== null && regularPrice !== null && specialPrice < regularPrice;
  const savingsAmount =
    strikeRegular && regularPrice !== null && specialPrice !== null
      ? Math.round((regularPrice - specialPrice) * 100) / 100
      : null;

  return {
    regularPrice,
    specialPrice,
    showRegular,
    showSpecial,
    strikeRegular,
    savingsAmount,
  };
}

export function normalizeDialHref(phone: string): string {
  const digits = phone.replace(/[^\d]/g, '');
  if (!digits) return '#contact';
  const e164 = digits.length === 10 ? `+1${digits}` : `+${digits}`;
  return `tel:${e164}`;
}

export function normalizeWhatsAppHref(phone: string, prefillText?: string): string {
  const digits = phone.replace(/[^\d]/g, '');
  if (!digits) return '#contact';
  const waNumber = digits.length === 10 ? `1${digits}` : digits;
  const base = `https://wa.me/${waNumber}`;
  return prefillText ? `${base}?text=${encodeURIComponent(prefillText)}` : base;
}
