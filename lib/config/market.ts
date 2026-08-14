export const market = {
  currency: "EGP",
  locale: "en-EG",
  timezone: "Africa/Cairo",
  countryCode: "EG",
} as const;

export type SupportedCurrency = typeof market.currency;

/** Convert a whole EGP amount to minor units (piastres). */
export function egp(amount: number) {
  return Math.round(amount * 100);
}

export function formatMoney(amountMinor: number, currency: string = market.currency) {
  const amount = amountMinor / 100;
  const formatted = new Intl.NumberFormat(market.locale, {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(amount);
  return `${currency} ${formatted}`;
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat(market.locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: market.timezone,
  }).format(new Date(iso));
}
