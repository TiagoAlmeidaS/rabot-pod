import { Router } from "express";

export const catalogRouter = Router();

// Products
catalogRouter.get("/products", async (_req, res) => {
  // TODO: List all products in the catalog
  res.json({ products: [], total: 0 });
});

catalogRouter.get("/products/:id", async (req, res) => {
  // TODO: Get a single product with variants and print areas
  res.json({ id: req.params.id });
});

catalogRouter.post("/products", async (_req, res) => {
  // TODO: Create a new catalog product
  res.status(201).json({ message: "Product created" });
});

catalogRouter.put("/products/:id", async (req, res) => {
  // TODO: Update a product
  res.json({ id: req.params.id });
});

catalogRouter.delete("/products/:id", async (req, res) => {
  // TODO: Delete a product
  res.json({ id: req.params.id, deleted: true });
});

// Variants
catalogRouter.get("/products/:id/variants", async (req, res) => {
  // TODO: List variants for a product (size, color, material)
  res.json({ productId: req.params.id, variants: [] });
});

catalogRouter.post("/products/:id/variants", async (req, res) => {
  // TODO: Add variant to a product
  res.status(201).json({ productId: req.params.id });
});

// Print Areas
catalogRouter.get("/products/:id/print-areas", async (req, res) => {
  // TODO: Get configured print areas for a product
  res.json({ productId: req.params.id, printAreas: [] });
});

catalogRouter.put("/products/:id/print-areas", async (req, res) => {
  // TODO: Update print area configuration
  res.json({ productId: req.params.id });
});

// Categories
catalogRouter.get("/categories", async (_req, res) => {
  // TODO: List product categories (apparel, accessories, packaging, labels)
  res.json({
    categories: [
      { id: "apparel", name: "Apparel" },
      { id: "accessories", name: "Accessories" },
      { id: "packaging", name: "Packaging" },
      { id: "labels", name: "Labels" },
    ],
  });
});
