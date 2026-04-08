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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resizeForPrint = resizeForPrint;
exports.generateThumbnail = generateThumbnail;
const sharp_1 = __importDefault(require("sharp"));
const shared_1 = require("@rabot-pod/shared");
/**
 * Resize an artwork image to fit a print area specification.
 * Converts mm dimensions to pixels at the target DPI.
 */
function resizeForPrint(input) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b;
        const { inputPath, widthMm, heightMm, dpi = 300, allowUpscale = true } = input;
        const targetWidthPx = (0, shared_1.mmToPx)(widthMm, dpi);
        const targetHeightPx = (0, shared_1.mmToPx)(heightMm, dpi);
        const buffer = yield (0, sharp_1.default)(inputPath)
            .resize(targetWidthPx, targetHeightPx, {
            fit: "inside",
            withoutEnlargement: !allowUpscale,
        })
            .png()
            .toBuffer();
        const meta = yield (0, sharp_1.default)(buffer).metadata();
        return {
            buffer,
            widthPx: (_a = meta.width) !== null && _a !== void 0 ? _a : targetWidthPx,
            heightPx: (_b = meta.height) !== null && _b !== void 0 ? _b : targetHeightPx,
            dpi,
            sizeBytes: buffer.length,
        };
    });
}
/**
 * Generate a thumbnail from an image
 */
function generateThumbnail(inputPath_1) {
    return __awaiter(this, arguments, void 0, function* (inputPath, size = 400) {
        return (0, sharp_1.default)(inputPath)
            .resize(size, size, { fit: "cover", position: "center" })
            .jpeg({ quality: 80 })
            .toBuffer();
    });
}
