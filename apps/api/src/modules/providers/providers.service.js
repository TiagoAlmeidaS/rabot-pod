"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.providersService = exports.ProvidersService = void 0;
const printful_adapter_1 = require("./adapters/printful.adapter");
const printify_adapter_1 = require("./adapters/printify.adapter");
const gelato_adapter_1 = require("./adapters/gelato.adapter");
/**
 * ProvidersService
 *
 * Manages print provider connections and routes requests through
 * the appropriate adapter. New providers can be added by implementing
 * PrintProviderAdapter and registering the adapter factory here.
 */
class ProvidersService {
    constructor() {
        this.adapterFactories = {
            printful: (apiKey) => new printful_adapter_1.PrintfulAdapter(apiKey),
            printify: (apiKey, config) => new printify_adapter_1.PrintifyAdapter(apiKey, config === null || config === void 0 ? void 0 : config.shopId),
            gelato: (apiKey) => new gelato_adapter_1.GelatoAdapter(apiKey),
        };
    }
    /**
     * List all providers (connected and available)
     */
    listProviders() {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch provider configs from database
            return [];
        });
    }
    /**
     * Get a single provider by ID
     */
    getProvider(id) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch provider from database
            void id;
            return null;
        });
    }
    /**
     * Connect a provider with API credentials
     */
    connectProvider(providerId, apiKey, config) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Store encrypted API key in database
            // TODO: Test connection before saving
            const factory = this.adapterFactories[providerId];
            if (!factory) {
                return { success: false, error: `Unknown provider: ${providerId}` };
            }
            const adapter = factory(apiKey, config);
            const result = yield adapter.testConnection();
            if (!result.success)
                return result;
            // TODO: Persist provider config
            return { success: true };
        });
    }
    /**
     * Get an initialized adapter for a connected provider
     */
    getAdapter(providerId) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch provider config from database
            // TODO: Decrypt API key
            // TODO: Initialize and return adapter
            void providerId;
            return null;
        });
    }
    /**
     * Sync the provider's product catalog into our catalog
     */
    syncCatalog(providerId) {
        return __awaiter(this, void 0, void 0, function* () {
            const adapter = yield this.getAdapter(providerId);
            if (!adapter)
                throw new Error(`Provider ${providerId} not connected`);
            const products = yield adapter.getProducts();
            // TODO: Upsert products into the catalog
            return { synced: products.length };
        });
    }
}
exports.ProvidersService = ProvidersService;
exports.providersService = new ProvidersService();
