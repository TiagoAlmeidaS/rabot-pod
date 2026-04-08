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
exports.PrintfulAdapter = void 0;
const PRINTFUL_API_BASE = "https://api.printful.com";
/**
 * Printful print provider adapter
 *
 * Implements the PrintProviderAdapter interface for Printful.
 * Reference: https://developers.printful.com/docs/
 */
class PrintfulAdapter {
    constructor(apiKey) {
        this.providerId = "printful";
        this.providerName = "Printful";
        this.apiKey = apiKey;
    }
    get headers() {
        return {
            Authorization: `Bearer ${this.apiKey}`,
            "Content-Type": "application/json",
        };
    }
    testConnection() {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Call Printful /store endpoint to validate credentials
            // GET ${PRINTFUL_API_BASE}/store
            void PRINTFUL_API_BASE;
            return { success: false, error: "Not implemented" };
        });
    }
    getProducts() {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch catalog from Printful
            // GET ${PRINTFUL_API_BASE}/products
            return [];
        });
    }
    submitOrder(order) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Create order via Printful API
            // POST ${PRINTFUL_API_BASE}/orders
            void order;
            throw new Error("Not implemented");
        });
    }
    getOrderStatus(providerOrderId) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch order status
            // GET ${PRINTFUL_API_BASE}/orders/${providerOrderId}
            void providerOrderId;
            throw new Error("Not implemented");
        });
    }
    cancelOrder(providerOrderId) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Cancel order at Printful
            // DELETE ${PRINTFUL_API_BASE}/orders/${providerOrderId}
            void providerOrderId;
            return false;
        });
    }
    getShippingRates(input) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch shipping rates
            // POST ${PRINTFUL_API_BASE}/shipping/rates
            void input;
            return [];
        });
    }
}
exports.PrintfulAdapter = PrintfulAdapter;
