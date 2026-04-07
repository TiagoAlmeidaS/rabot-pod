import type {
  PrintProviderAdapter,
  ProviderOrderInput,
  ProviderOrderResult,
  ProviderOrderStatus,
  ProviderProduct,
  ShippingRate,
  ShippingRateInput,
} from "../providers.types";

const PRINTFUL_API_BASE = "https://api.printful.com";

/**
 * Printful print provider adapter
 *
 * Implements the PrintProviderAdapter interface for Printful.
 * Reference: https://developers.printful.com/docs/
 */
export class PrintfulAdapter implements PrintProviderAdapter {
  providerId = "printful";
  providerName = "Printful";

  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private get headers() {
    return {
      Authorization: `Bearer ${this.apiKey}`,
      "Content-Type": "application/json",
    };
  }

  async testConnection(): Promise<{ success: boolean; error?: string }> {
    // TODO: Call Printful /store endpoint to validate credentials
    // GET ${PRINTFUL_API_BASE}/store
    void PRINTFUL_API_BASE;
    return { success: false, error: "Not implemented" };
  }

  async getProducts(): Promise<ProviderProduct[]> {
    // TODO: Fetch catalog from Printful
    // GET ${PRINTFUL_API_BASE}/products
    return [];
  }

  async submitOrder(order: ProviderOrderInput): Promise<ProviderOrderResult> {
    // TODO: Create order via Printful API
    // POST ${PRINTFUL_API_BASE}/orders
    void order;
    throw new Error("Not implemented");
  }

  async getOrderStatus(providerOrderId: string): Promise<ProviderOrderStatus> {
    // TODO: Fetch order status
    // GET ${PRINTFUL_API_BASE}/orders/${providerOrderId}
    void providerOrderId;
    throw new Error("Not implemented");
  }

  async cancelOrder(providerOrderId: string): Promise<boolean> {
    // TODO: Cancel order at Printful
    // DELETE ${PRINTFUL_API_BASE}/orders/${providerOrderId}
    void providerOrderId;
    return false;
  }

  async getShippingRates(input: ShippingRateInput): Promise<ShippingRate[]> {
    // TODO: Fetch shipping rates
    // POST ${PRINTFUL_API_BASE}/shipping/rates
    void input;
    return [];
  }
}
