import { Router } from "express";

export const providersRouter = Router();

// Print providers
providersRouter.get("/", async (_req, res) => {
  // TODO: List all configured print providers
  res.json({
    providers: [
      { id: "printful", name: "Printful", status: "adapter_available" },
      { id: "printify", name: "Printify", status: "adapter_available" },
      { id: "gelato", name: "Gelato", status: "adapter_available" },
      { id: "gooten", name: "Gooten", status: "adapter_available" },
    ],
  });
});

providersRouter.get("/:id", async (req, res) => {
  // TODO: Get provider details, capabilities, and connection status
  res.json({ id: req.params.id });
});

providersRouter.post("/:id/connect", async (req, res) => {
  // TODO: Connect a print provider with API credentials
  res.json({ id: req.params.id, connected: false });
});

providersRouter.post("/:id/disconnect", async (req, res) => {
  // TODO: Disconnect a print provider
  res.json({ id: req.params.id, connected: false });
});

// Provider products (what the provider can produce)
providersRouter.get("/:id/products", async (req, res) => {
  // TODO: List products available from this provider
  res.json({ providerId: req.params.id, products: [] });
});

// Provider capabilities
providersRouter.get("/:id/capabilities", async (req, res) => {
  // TODO: Get provider capability matrix (products, regions, lead times)
  res.json({ providerId: req.params.id, capabilities: {} });
});

// Send order to provider
providersRouter.post("/:id/orders", async (req, res) => {
  // TODO: Submit an order to a specific print provider
  res.status(201).json({ providerId: req.params.id, providerOrderId: "" });
});

// Sync catalog from provider
providersRouter.post("/:id/sync", async (req, res) => {
  // TODO: Sync product catalog from provider
  res.status(202).json({ providerId: req.params.id, jobId: "" });
});
