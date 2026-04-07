import type {
  PrintProviderAdapter,
  ProviderOrderInput,
  ProviderOrderResult,
  ProviderOrderStatus,
  ProviderProduct,
  ShippingRate,
  ShippingRateInput,
} from "../providers.types";

const PRINTIFY_API_BASE = "https://api.printify.com/v1";

/**
 * Printify print provider adapter
 *
 * Implements the PrintProviderAdapter interface for Printify.
 * Reference: https://developers.printify.com/
 * See also: github.com/TSavo/printify-mcp for API integration patterns
 */
export class PrintifyAdapter implements PrintProviderAdapter {
  providerId = "printify";
  providerName = "Printify";

  private apiKey: string;
  private shopId?: string;

  constructor(apiKey: string, shopId?: string) {
    this.apiKey = apiKey;
    this.shopId = shopId;
  }

  private get headers() {
    return {
      Authorization: `Bearer ${this.apiKey}`,
      "Content-Type": "application/json",
    };
  }

  async testConnection(): Promise<{ success: boolean; error?: string }> {
    // TODO: Call Printify /shops.json to validate credentials
    void PRINTIFY_API_BASE;
    return { success: false, error: "Not implemented" };
  }

  async getProducts(): Promise<ProviderProduct[]> {
    // TODO: Fetch catalog from Printify
    // GET ${PRINTIFY_API_BASE}/catalog/blueprints.json
    return [];
  }

  async submitOrder(order: ProviderOrderInput): Promise<ProviderOrderResult> {
    // TODO: Create order via Printify API
    // POST ${PRINTIFY_API_BASE}/shops/${this.shopId}/orders.json
    void order;
    throw new Error("Not implemented");
  }

  async getOrderStatus(providerOrderId: string): Promise<ProviderOrderStatus> {
    // TODO: GET ${PRINTIFY_API_BASE}/shops/${this.shopId}/orders/${providerOrderId}.json
    void providerOrderId;
    throw new Error("Not implemented");
  }

  async cancelOrder(providerOrderId: string): Promise<boolean> {
    // TODO: POST ${PRINTIFY_API_BASE}/shops/${this.shopId}/orders/${providerOrderId}/cancel.json
    void providerOrderId;
    return false;
  }

  async getShippingRates(_input: ShippingRateInput): Promise<ShippingRate[]> {
    // TODO: Printify shipping rates endpoint
    return [];
  }
}
