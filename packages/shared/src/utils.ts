/**
 * Shared utility functions for Rabot POD
 */

/**
 * Format a monetary amount for display
 */
export function formatMoney(
  amount: number,
  currency = "USD",
  locale = "en-US"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

/**
 * Calculate retail price from cost and margin percentage
 */
export function calculateRetailPrice(
  costUsd: number,
  marginPercent: number
): number {
  if (marginPercent >= 100) throw new Error("Margin cannot be 100% or more");
  return costUsd / (1 - marginPercent / 100);
}

/**
 * Calculate margin percentage from cost and retail price
 */
export function calculateMargin(
  costUsd: number,
  retailPriceUsd: number
): number {
  if (retailPriceUsd <= 0) throw new Error("Retail price must be positive");
  return ((retailPriceUsd - costUsd) / retailPriceUsd) * 100;
}

/**
 * Convert millimeters to pixels at a given DPI
 */
export function mmToPx(mm: number, dpi = 300): number {
  return Math.round((mm / 25.4) * dpi);
}

/**
 * Convert pixels to millimeters at a given DPI
 */
export function pxToMm(px: number, dpi = 300): number {
  return (px / dpi) * 25.4;
}

/**
 * Generate a short human-readable order ID
 * e.g. "POD-A3K9X"
 */
export function generateOrderId(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let id = "POD-";
  for (let i = 0; i < 5; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
}

/**
 * Clamp a number between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
