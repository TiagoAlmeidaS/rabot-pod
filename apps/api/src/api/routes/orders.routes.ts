import { Router } from "express";

export const ordersRouter = Router();

// Orders
ordersRouter.get("/", async (_req, res) => {
  // TODO: List orders with filtering (status, date range, provider)
  res.json({ orders: [], total: 0 });
});

ordersRouter.get("/:id", async (req, res) => {
  // TODO: Get order details including line items, routing, and status
  res.json({ id: req.params.id });
});

ordersRouter.post("/", async (_req, res) => {
  // TODO: Create a new order (from storefront webhook or direct API)
  res.status(201).json({ message: "Order created", orderId: "" });
});

ordersRouter.put("/:id", async (req, res) => {
  // TODO: Update order (before it has been sent to print provider)
  res.json({ id: req.params.id });
});

ordersRouter.post("/:id/cancel", async (req, res) => {
  // TODO: Cancel an order
  res.json({ id: req.params.id, status: "cancelled" });
});

// Order routing
ordersRouter.post("/:id/route", async (req, res) => {
  // TODO: Route order to a print provider based on rules
  res.json({ id: req.params.id, assignedProvider: null });
});

ordersRouter.get("/:id/routing-options", async (req, res) => {
  // TODO: Get available routing options for an order (cost, lead time per provider)
  res.json({ id: req.params.id, options: [] });
});

// Order line items
ordersRouter.get("/:id/items", async (req, res) => {
  // TODO: Get line items for an order
  res.json({ orderId: req.params.id, items: [] });
});

// Webhooks from storefronts
ordersRouter.post("/webhook/shopify", async (_req, res) => {
  // TODO: Handle incoming Shopify order webhook
  res.status(200).json({ received: true });
});

ordersRouter.post("/webhook/woocommerce", async (_req, res) => {
  // TODO: Handle incoming WooCommerce order webhook
  res.status(200).json({ received: true });
});
