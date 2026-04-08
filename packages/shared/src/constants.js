"use strict";
/**
 * Shared constants for Rabot POD
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.S3_BUCKETS = exports.MAX_ARTWORK_SIZE_BYTES = exports.RECOMMENDED_PRINT_DPI = exports.MIN_PRINT_DPI = exports.SUPPORTED_ARTWORK_TYPES = exports.PRINT_PROVIDERS = exports.ORDER_STATUSES = exports.PRODUCT_CATEGORIES = exports.API_PREFIX = exports.API_VERSION = void 0;
exports.API_VERSION = "v1";
exports.API_PREFIX = `/api/${exports.API_VERSION}`;
exports.PRODUCT_CATEGORIES = [
    "apparel",
    "accessories",
    "packaging",
    "labels",
];
exports.ORDER_STATUSES = [
    "pending",
    "awaiting_routing",
    "routed",
    "in_production",
    "shipped",
    "delivered",
    "cancelled",
    "returned",
];
exports.PRINT_PROVIDERS = [
    "printful",
    "printify",
    "gelato",
    "gooten",
];
exports.SUPPORTED_ARTWORK_TYPES = [
    "image/png",
    "image/jpeg",
    "image/svg+xml",
    "application/pdf",
];
/** Minimum DPI for print production */
exports.MIN_PRINT_DPI = 150;
/** Recommended DPI for print production */
exports.RECOMMENDED_PRINT_DPI = 300;
/** Maximum file size for artwork upload (50 MB) */
exports.MAX_ARTWORK_SIZE_BYTES = 50 * 1024 * 1024;
exports.S3_BUCKETS = {
    ARTWORK: "rabot-pod-artwork",
    MOCKUPS: "rabot-pod-mockups",
    LABELS: "rabot-pod-labels",
    INSERTS: "rabot-pod-inserts",
};
