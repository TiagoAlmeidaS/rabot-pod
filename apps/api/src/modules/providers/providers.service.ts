import type { PrintProvider, PrintProviderAdapter } from "./providers.types";
import { PrintfulAdapter } from "./adapters/printful.adapter";
import { PrintifyAdapter } from "./adapters/printify.adapter";
import { GelatoAdapter } from "./adapters/gelato.adapter";

/**
 * ProvidersService
 *
 * Manages print provider connections and routes requests through
 * the appropriate adapter. New providers can be added by implementing
 * PrintProviderAdapter and registering the adapter factory here.
 */
export class ProvidersService {
  private adapterFactories: Record<
    string,
    (apiKey: string, config?: Record<string, string>) => PrintProviderAdapter
  > = {
    printful: (apiKey) => new PrintfulAdapter(apiKey),
    printify: (apiKey, config) =>
      new PrintifyAdapter(apiKey, config?.shopId),
    gelato: (apiKey) => new GelatoAdapter(apiKey),
  };

  /**
   * List all providers (connected and available)
   */
  async listProviders(): Promise<PrintProvider[]> {
    // TODO: Fetch provider configs from database
    return [];
  }

  /**
   * Get a single provider by ID
   */
  async getProvider(id: string): Promise<PrintProvider | null> {
    // TODO: Fetch provider from database
    void id;
    return null;
  }

  /**
   * Connect a provider with API credentials
   */
  async connectProvider(
    providerId: string,
    apiKey: string,
    config?: Record<string, string>
  ): Promise<{ success: boolean; error?: string }> {
    // TODO: Store encrypted API key in database
    // TODO: Test connection before saving
    const factory = this.adapterFactories[providerId];
    if (!factory) {
      return { success: false, error: `Unknown provider: ${providerId}` };
    }
    const adapter = factory(apiKey, config);
    const result = await adapter.testConnection();
    if (!result.success) return result;
    // TODO: Persist provider config
    return { success: true };
  }

  /**
   * Get an initialized adapter for a connected provider
   */
  async getAdapter(providerId: string): Promise<PrintProviderAdapter | null> {
    // TODO: Fetch provider config from database
    // TODO: Decrypt API key
    // TODO: Initialize and return adapter
    void providerId;
    return null;
  }

  /**
   * Sync the provider's product catalog into our catalog
   */
  async syncCatalog(providerId: string): Promise<{ synced: number }> {
    const adapter = await this.getAdapter(providerId);
    if (!adapter) throw new Error(`Provider ${providerId} not connected`);
    const products = await adapter.getProducts();
    // TODO: Upsert products into the catalog
    return { synced: products.length };
  }
}

export const providersService = new ProvidersService();
