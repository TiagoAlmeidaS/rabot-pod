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
exports.catalogService = exports.CatalogService = void 0;
/**
 * CatalogService
 *
 * Manages the product catalog — products, variants (size/color/material),
 * and print area configuration per product.
 */
class CatalogService {
    constructor() {
        this.products = [];
    }
    /**
     * List products with optional filtering
     */
    listProducts() {
        return __awaiter(this, arguments, void 0, function* (filter = {}) {
            // TODO: Query database with filter criteria
            void filter;
            return { products: [], total: 0 };
        });
    }
    /**
     * Get a single product with all variants and print areas
     */
    getProduct(id) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch product from database
            void id;
            return null;
        });
    }
    /**
     * Create a new catalog product
     */
    createProduct(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const newProduct = Object.assign({ id: Date.now().toString(), isActive: true, variants: [], printAreas: [], createdAt: new Date(), updatedAt: new Date() }, data);
            // TODO: Insert product into database
            this.products.push(newProduct);
            return newProduct;
        });
    }
    /**
     * Update a product
     */
    updateProduct(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Update product in database
            void id;
            void data;
            return null;
        });
    }
    /**
     * Delete a product (soft delete)
     */
    deleteProduct(id) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Soft-delete product
            void id;
            return false;
        });
    }
    /**
     * List variants for a product
     */
    listVariants(productId) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch variants from database
            void productId;
            return [];
        });
    }
    /**
     * Add a variant to a product
     */
    createVariant(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const newVariant = {
                id: Date.now().toString(),
                productId: data.productId,
                sku: data.sku,
                color: data.color,
                colorHex: data.colorHex,
                size: data.size,
                material: data.material,
                finish: data.finish,
                weightGrams: data.weightGrams,
                isActive: true,
            }; // Assign an ID and merge
            // TODO: Insert variant into database
            void data;
            this.products.push(newProduct);
            return newProduct;
        });
    }
    /**
     * Get print areas configured for a product
     */
    getPrintAreas(productId) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch print areas from database
            void productId;
            return [];
        });
    }
    /**
     * Update print area configuration
     */
    updatePrintAreas(productId, printAreas) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Upsert print areas in database
            void productId;
            void printAreas;
            return [];
        });
    }
}
exports.CatalogService = CatalogService;
exports.catalogService = new CatalogService();
