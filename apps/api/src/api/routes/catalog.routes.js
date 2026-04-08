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
exports.catalogRouter = void 0;
const express_1 = require("express");
exports.catalogRouter = (0, express_1.Router)();
// Products
exports.catalogRouter.get("/products", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: List all products in the catalog
    res.json({ products: [], total: 0 });
}));
exports.catalogRouter.get("/products/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Get a single product with variants and print areas
    res.json({ id: req.params.id });
}));
exports.catalogRouter.post("/products", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Create a new catalog product
    res.status(201).json({ message: "Product created" });
}));
exports.catalogRouter.put("/products/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Update a product
    res.json({ id: req.params.id });
}));
exports.catalogRouter.delete("/products/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Delete a product
    res.json({ id: req.params.id, deleted: true });
}));
// Variants
exports.catalogRouter.get("/products/:id/variants", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: List variants for a product (size, color, material)
    res.json({ productId: req.params.id, variants: [] });
}));
exports.catalogRouter.post("/products/:id/variants", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Add variant to a product
    res.status(201).json({ productId: req.params.id });
}));
// Print Areas
exports.catalogRouter.get("/products/:id/print-areas", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Get configured print areas for a product
    res.json({ productId: req.params.id, printAreas: [] });
}));
exports.catalogRouter.put("/products/:id/print-areas", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Update print area configuration
    res.json({ productId: req.params.id });
}));
// Categories
exports.catalogRouter.get("/categories", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: List product categories (apparel, accessories, packaging, labels)
    res.json({
        categories: [
            { id: "apparel", name: "Apparel" },
            { id: "accessories", name: "Accessories" },
            { id: "packaging", name: "Packaging" },
            { id: "labels", name: "Labels" },
        ],
    });
}));
