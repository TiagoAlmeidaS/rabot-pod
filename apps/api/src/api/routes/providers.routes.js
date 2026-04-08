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
exports.providersRouter = void 0;
const express_1 = require("express");
exports.providersRouter = (0, express_1.Router)();
// Print providers
exports.providersRouter.get("/", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: List all configured print providers
    res.json({
        providers: [
            { id: "printful", name: "Printful", status: "adapter_available" },
            { id: "printify", name: "Printify", status: "adapter_available" },
            { id: "gelato", name: "Gelato", status: "adapter_available" },
            { id: "gooten", name: "Gooten", status: "adapter_available" },
        ],
    });
}));
exports.providersRouter.get("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Get provider details, capabilities, and connection status
    res.json({ id: req.params.id });
}));
exports.providersRouter.post("/:id/connect", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Connect a print provider with API credentials
    res.json({ id: req.params.id, connected: false });
}));
exports.providersRouter.post("/:id/disconnect", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Disconnect a print provider
    res.json({ id: req.params.id, connected: false });
}));
// Provider products (what the provider can produce)
exports.providersRouter.get("/:id/products", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: List products available from this provider
    res.json({ providerId: req.params.id, products: [] });
}));
// Provider capabilities
exports.providersRouter.get("/:id/capabilities", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Get provider capability matrix (products, regions, lead times)
    res.json({ providerId: req.params.id, capabilities: {} });
}));
// Send order to provider
exports.providersRouter.post("/:id/orders", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Submit an order to a specific print provider
    res.status(201).json({ providerId: req.params.id, providerOrderId: "" });
}));
// Sync catalog from provider
exports.providersRouter.post("/:id/sync", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Sync product catalog from provider
    res.status(202).json({ providerId: req.params.id, jobId: "" });
}));
