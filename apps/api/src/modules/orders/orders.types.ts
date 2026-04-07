export type OrderStatus =
  | "pending"
  | "awaiting_routing"
  | "routed"
  | "in_production"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "returned";

export type OrderSource = "shopify" | "woocommerce" | "api" | "dashboard";

export interface Order {
  id: string;
  externalOrderId?: string; // from Shopify, WooCommerce, etc.
  source: OrderSource;
  status: OrderStatus;
  customerId?: string;
  shippingAddress: Address;
  billingAddress?: Address;
  lineItems: OrderLineItem[];
  providerId?: string; // assigned print provider
  providerOrderId?: string; // order ID in provider's system
  shippingMethod?: string;
  trackingNumber?: string;
  notes?: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderLineItem {
  id: string;
  orderId: string;
  productId: string;
  variantId: string;
  designId: string;
  quantity: number;
  unitPrice: number;
  currency: string;
}

export interface Address {
  name: string;
  company?: string;
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
  phone?: string;
  email?: string;
}

export interface CreateOrderInput {
  externalOrderId?: string;
  source: OrderSource;
  shippingAddress: Address;
  billingAddress?: Address;
  lineItems: Omit<OrderLineItem, "id" | "orderId">[];
  notes?: string;
  metadata?: Record<string, unknown>;
}

export interface RoutingOption {
  providerId: string;
  providerName: string;
  estimatedCost: number;
  estimatedLeadTimeDays: number;
  estimatedShippingCost: number;
  currency: string;
  available: boolean;
}

export interface OrderFilter {
  status?: OrderStatus;
  source?: OrderSource;
  providerId?: string;
  fromDate?: Date;
  toDate?: Date;
  page?: number;
  limit?: number;
}
