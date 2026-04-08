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
exports.PrintifyAdapter = void 0;
const PRINTIFY_API_BASE = "https://api.printify.com/v1";
/**
 * Printify print provider adapter
 *
 * Implements the PrintProviderAdapter interface for Printify.
 * Reference: https://developers.printify.com/
 * See also: github.com/TSavo/printify-mcp for API integration patterns
 */
class PrintifyAdapter {
    constructor(apiKey, shopId) {
        this.providerId = "printify";
        this.providerName = "Printify";
        this.apiKey = apiKey;
        this.shopId = shopId;
    }
    get headers() {
        return {
            Authorization: `Bearer ${this.apiKey}`,
            "Content-Type": "application/json",
        };
    }
    testConnection() {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Call Printify /shops.json to validate credentials
            void PRINTIFY_API_BASE;
            return { success: false, error: "Not implemented" };
        });
    }
    getProducts() {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch catalog from Printify
            // GET ${PRINTIFY_API_BASE}/catalog/blueprints.json
            return [];
        });
    }
    submitOrder(order) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Create order via Printify API
            // POST ${PRINTIFY_API_BASE}/shops/${this.shopId}/orders.json
            void order;
            throw new Error("Not implemented");
        });
    }
    getOrderStatus(providerOrderId) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: GET ${PRINTIFY_API_BASE}/shops/${this.shopId}/orders/${providerOrderId}.json
            void providerOrderId;
            throw new Error("Not implemented");
        });
    }
    cancelOrder(providerOrderId) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: POST ${PRINTIFY_API_BASE}/shops/${this.shopId}/orders/${providerOrderId}/cancel.json
            void providerOrderId;
            return false;
        });
    }
    getShippingRates(_input) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Printify shipping rates endpoint
            return [];
        });
    }
}
exports.PrintifyAdapter = PrintifyAdapter;
