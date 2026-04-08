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
exports.GelatoAdapter = void 0;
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
class GelatoAdapter {
    constructor(apiKey) {
        this.providerId = "gelato";
        this.providerName = "Gelato";
        this.apiKey = apiKey;
    }
    get headers() {
        return {
            "X-API-KEY": this.apiKey,
            "Content-Type": "application/json",
        };
    }
    testConnection() {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Validate Gelato API key
            void GELATO_API_BASE;
            return { success: false, error: "Not implemented" };
        });
    }
    getProducts() {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch Gelato product catalog
            return [];
        });
    }
    submitOrder(order) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: POST ${GELATO_API_BASE}/v4/orders
            void order;
            throw new Error("Not implemented");
        });
    }
    getOrderStatus(providerOrderId) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: GET ${GELATO_API_BASE}/v4/orders/${providerOrderId}
            void providerOrderId;
            throw new Error("Not implemented");
        });
    }
    cancelOrder(providerOrderId) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: DELETE ${GELATO_API_BASE}/v4/orders/${providerOrderId}
            void providerOrderId;
            return false;
        });
    }
    getShippingRates(_input) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Gelato shipping estimation
            return [];
        });
    }
}
exports.GelatoAdapter = GelatoAdapter;
