/**
 * Shared TypeScript types used across all Rabot POD apps and packages
 */

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasNextPage: boolean;
}

export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
}

export interface ApiError {
  error: string;
  code?: string;
  details?: Record<string, unknown>;
}

export type Currency = "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "NOK" | "SEK";

export interface Money {
  amount: number;
  currency: Currency;
}

export interface CountryCode {
  code: string; // ISO 3166-1 alpha-2
  name: string;
}

export interface Dimensions {
  widthMm: number;
  heightMm: number;
  depthMm?: number;
}

export interface ImageFile {
  url: string;
  width: number;
  height: number;
  sizeBytes: number;
  mimeType: "image/png" | "image/jpeg" | "image/svg+xml" | "application/pdf";
}

/**
 * Webhook event shape for all outgoing webhooks
 */
export interface WebhookEvent<T = unknown> {
  id: string;
  type: string;
  createdAt: string; // ISO 8601
  data: T;
}
