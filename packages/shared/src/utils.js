"use strict";
/**
 * Shared utility functions for Rabot POD
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatMoney = formatMoney;
exports.calculateRetailPrice = calculateRetailPrice;
exports.calculateMargin = calculateMargin;
exports.mmToPx = mmToPx;
exports.pxToMm = pxToMm;
exports.generateOrderId = generateOrderId;
exports.clamp = clamp;
/**
 * Format a monetary amount for display
 */
function formatMoney(amount, currency = "USD", locale = "en-US") {
    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        minimumFractionDigits: 2,
    }).format(amount);
}
/**
 * Calculate retail price from cost and margin percentage
 */
function calculateRetailPrice(costUsd, marginPercent) {
    if (marginPercent >= 100)
        throw new Error("Margin cannot be 100% or more");
    return costUsd / (1 - marginPercent / 100);
}
/**
 * Calculate margin percentage from cost and retail price
 */
function calculateMargin(costUsd, retailPriceUsd) {
    if (retailPriceUsd <= 0)
        throw new Error("Retail price must be positive");
    return ((retailPriceUsd - costUsd) / retailPriceUsd) * 100;
}
/**
 * Convert millimeters to pixels at a given DPI
 */
function mmToPx(mm, dpi = 300) {
    return Math.round((mm / 25.4) * dpi);
}
/**
 * Convert pixels to millimeters at a given DPI
 */
function pxToMm(px, dpi = 300) {
    return (px / dpi) * 25.4;
}
/**
 * Generate a short human-readable order ID
 * e.g. "POD-A3K9X"
 */
function generateOrderId() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let id = "POD-";
    for (let i = 0; i < 5; i++) {
        id += chars[Math.floor(Math.random() * chars.length)];
    }
    return id;
}
/**
 * Clamp a number between min and max
 */
function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}
