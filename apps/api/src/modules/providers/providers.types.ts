export type ProviderStatus = "connected" | "disconnected" | "error";

export interface PrintProvider {
  id: string;
  slug: string; // e.g. "printful", "printify", "gelato", "gooten"
  name: string;
  logoUrl?: string;
  status: ProviderStatus;
  apiKey?: string; // stored encrypted
  webhookSecret?: string;
  supportedRegions: string[]; // ISO country codes
  capabilities: ProviderCapabilities;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProviderCapabilities {
  supportsApparel: boolean;
  supportsAccessories: boolean;
  supportsPackaging: boolean;
  supportsLabels: boolean;
  supportsWhiteLabel: boolean;
  supportsReturns: boolean;
  maxDpiSupported: number;
  fulfillmentRegions: string[];
  averageLeadTimeDays: number;
}

/**
 * The adapter interface each print provider integration must implement.
 * Add a new provider by creating a class that implements this interface.
 */
export interface PrintProviderAdapter {
  providerId: string;
  providerName: string;

  /** Test the API connection */
  testConnection(): Promise<{ success: boolean; error?: string }>;

  /** Fetch available products from the provider */
  getProducts(): Promise<ProviderProduct[]>;

  /** Submit an order to the provider */
  submitOrder(order: ProviderOrderInput): Promise<ProviderOrderResult>;

  /** Get order status from the provider */
  getOrderStatus(providerOrderId: string): Promise<ProviderOrderStatus>;

  /** Cancel an order at the provider */
  cancelOrder(providerOrderId: string): Promise<boolean>;

  /** Get shipping rates for an order */
  getShippingRates(input: ShippingRateInput): Promise<ShippingRate[]>;
}

export interface ProviderProduct {
  externalId: string;
  name: string;
  category: string;
  variants: ProviderVariant[];
}

export interface ProviderVariant {
  externalId: string;
  color?: string;
  size?: string;
  material?: string;
  basePriceUsd: number;
}

export interface ProviderOrderInput {
  externalOrderId: string;
  lineItems: ProviderOrderLineItem[];
  shippingAddress: ProviderAddress;
  shippingMethod: string;
}

export interface ProviderOrderLineItem {
  externalProductId: string;
  externalVariantId: string;
  quantity: number;
  artworkUrl: string;
  printAreaId: string;
}

export interface ProviderAddress {
  name: string;
  company?: string;
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export interface ProviderOrderResult {
  providerOrderId: string;
  status: string;
  estimatedShipDate?: Date;
  cost?: number;
  currency?: string;
}

export interface ProviderOrderStatus {
  providerOrderId: string;
  status: string;
  trackingNumber?: string;
  carrier?: string;
  estimatedDeliveryDate?: Date;
  events: TrackingEvent[];
}

export interface TrackingEvent {
  timestamp: Date;
  description: string;
  location?: string;
}

export interface ShippingRateInput {
  destination: ProviderAddress;
  items: { weight: number; quantity: number }[];
}

export interface ShippingRate {
  method: string;
  carrier: string;
  cost: number;
  currency: string;
  estimatedDays: number;
}
