export interface PricingInput {
  productId: string;
  variantId: string;
  providerId: string;
  quantity: number;
  destination?: {
    country: string;
    state?: string;
    postalCode?: string;
  };
}

export interface PricingResult {
  productId: string;
  variantId: string;
  providerId: string;
  quantity: number;
  baseCostUsd: number;
  printCostUsd: number;
  shippingEstimateUsd: number;
  totalCostUsd: number;
  suggestedRetailPrice?: number;
  margin?: number;
  currency: string;
  breakdown: PricingBreakdownItem[];
}

export interface PricingBreakdownItem {
  label: string;
  amountUsd: number;
  description?: string;
}

export type RuleType =
  | "flat_markup"
  | "percentage_markup"
  | "fixed_price"
  | "volume_discount";

export interface PricingRule {
  id: string;
  name: string;
  type: RuleType;
  value: number; // amount or percentage depending on type
  appliesTo: "all" | "category" | "product" | "variant";
  entityId?: string; // category slug, productId, or variantId if appliesTo != "all"
  minQuantity?: number;
  maxQuantity?: number;
  isActive: boolean;
  priority: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface MarginSettings {
  defaultMarginPercent: number;
  categoryOverrides: Record<string, number>; // category slug -> margin %
  productOverrides: Record<string, number>; // productId -> margin %
}

export interface BulkEstimateInput {
  items: {
    productId: string;
    variantId: string;
    quantity: number;
    providerId?: string;
  }[];
  destination?: {
    country: string;
    state?: string;
  };
}
