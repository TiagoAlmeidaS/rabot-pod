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
exports.ordersRouter = void 0;
const express_1 = require("express");
exports.ordersRouter = (0, express_1.Router)();
// Orders
exports.ordersRouter.get("/", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: List orders with filtering (status, date range, provider)
    res.json({ orders: [], total: 0 });
}));
exports.ordersRouter.get("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Get order details including line items, routing, and status
    res.json({ id: req.params.id });
}));
exports.ordersRouter.post("/", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Create a new order (from storefront webhook or direct API)
    res.status(201).json({ message: "Order created", orderId: "" });
}));
exports.ordersRouter.put("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Update order (before it has been sent to print provider)
    res.json({ id: req.params.id });
}));
exports.ordersRouter.post("/:id/cancel", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Cancel an order
    res.json({ id: req.params.id, status: "cancelled" });
}));
// Order routing
exports.ordersRouter.post("/:id/route", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Route order to a print provider based on rules
    res.json({ id: req.params.id, assignedProvider: null });
}));
exports.ordersRouter.get("/:id/routing-options", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Get available routing options for an order (cost, lead time per provider)
    res.json({ id: req.params.id, options: [] });
}));
// Order line items
exports.ordersRouter.get("/:id/items", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Get line items for an order
    res.json({ orderId: req.params.id, items: [] });
}));
// Webhooks from storefronts
exports.ordersRouter.post("/webhook/shopify", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Handle incoming Shopify order webhook
    res.status(200).json({ received: true });
}));
exports.ordersRouter.post("/webhook/woocommerce", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Handle incoming WooCommerce order webhook
    res.status(200).json({ received: true });
}));
