/**
 * Shared constants for Rabot POD
 */

export const API_VERSION = "v1";
export const API_PREFIX = `/api/${API_VERSION}`;

export const PRODUCT_CATEGORIES = [
  "apparel",
  "accessories",
  "packaging",
  "labels",
] as const;

export const ORDER_STATUSES = [
  "pending",
  "awaiting_routing",
  "routed",
  "in_production",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
] as const;

export const PRINT_PROVIDERS = [
  "printful",
  "printify",
  "gelato",
  "gooten",
] as const;

export const SUPPORTED_ARTWORK_TYPES = [
  "image/png",
  "image/jpeg",
  "image/svg+xml",
  "application/pdf",
] as const;

/** Minimum DPI for print production */
export const MIN_PRINT_DPI = 150;
/** Recommended DPI for print production */
export const RECOMMENDED_PRINT_DPI = 300;
/** Maximum file size for artwork upload (50 MB) */
export const MAX_ARTWORK_SIZE_BYTES = 50 * 1024 * 1024;

export const S3_BUCKETS = {
  ARTWORK: "rabot-pod-artwork",
  MOCKUPS: "rabot-pod-mockups",
  LABELS: "rabot-pod-labels",
  INSERTS: "rabot-pod-inserts",
} as const;
