import type {
  PrintProviderAdapter,
  ProviderOrderInput,
  ProviderOrderResult,
  ProviderOrderStatus,
  ProviderProduct,
  ShippingRate,
  ShippingRateInput,
} from "../providers.types";

const GELATO_API_BASE = "https://order.gelatoapis.com";

/**
 * Gelato print provider adapter
 *
 * Implements the PrintProviderAdapter interface for Gelato.
 * Gelato specializes in global local fulfillment — products printed
 * close to the shipping destination.
 *
 * Reference: https://dashboard.gelato.com/docs/
 */
export class GelatoAdapter implements PrintProviderAdapter {
  providerId = "gelato";
  providerName = "Gelato";

  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private get headers() {
    return {
      "X-API-KEY": this.apiKey,
      "Content-Type": "application/json",
    };
  }

  async testConnection(): Promise<{ success: boolean; error?: string }> {
    // TODO: Validate Gelato API key
    void GELATO_API_BASE;
    return { success: false, error: "Not implemented" };
  }

  async getProducts(): Promise<ProviderProduct[]> {
    // TODO: Fetch Gelato product catalog
    return [];
  }

  async submitOrder(order: ProviderOrderInput): Promise<ProviderOrderResult> {
    // TODO: POST ${GELATO_API_BASE}/v4/orders
    void order;
    throw new Error("Not implemented");
  }

  async getOrderStatus(providerOrderId: string): Promise<ProviderOrderStatus> {
    // TODO: GET ${GELATO_API_BASE}/v4/orders/${providerOrderId}
    void providerOrderId;
    throw new Error("Not implemented");
  }

  async cancelOrder(providerOrderId: string): Promise<boolean> {
    // TODO: DELETE ${GELATO_API_BASE}/v4/orders/${providerOrderId}
    void providerOrderId;
    return false;
  }

  async getShippingRates(_input: ShippingRateInput): Promise<ShippingRate[]> {
    // TODO: Gelato shipping estimation
    return [];
  }
}
