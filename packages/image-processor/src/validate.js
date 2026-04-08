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
exports.validateArtwork = validateArtwork;
const sharp_1 = __importDefault(require("sharp"));
const shared_1 = require("@rabot-pod/shared");
/**
 * Validate artwork for print production.
 * Checks file type, size, dimensions, and resolution.
 * Returns warnings for quality issues that won't block production,
 * and errors for issues that must be fixed.
 */
function validateArtwork(input) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        const errors = [];
        const warnings = [];
        // Check file size
        if (input.sizeBytes > shared_1.MAX_ARTWORK_SIZE_BYTES) {
            errors.push(`File size (${Math.round(input.sizeBytes / 1024 / 1024)}MB) exceeds the maximum allowed size (50MB).`);
        }
        // Check mime type
        const supportedTypes = shared_1.SUPPORTED_ARTWORK_TYPES;
        if (!supportedTypes.includes(input.mimeType)) {
            errors.push(`File type "${input.mimeType}" is not supported. Use PNG, JPEG, SVG, or PDF.`);
        }
        // Get image metadata
        let imageMeta = null;
        try {
            imageMeta = yield (0, sharp_1.default)(input.filePath).metadata();
        }
        catch (_b) {
            errors.push("Could not read image file. The file may be corrupt.");
        }
        if (imageMeta) {
            const { width, height, density, hasAlpha, space } = imageMeta;
            // Check DPI (density metadata)
            const dpi = density !== null && density !== void 0 ? density : 72; // default to screen resolution if not set
            if (dpi < shared_1.MIN_PRINT_DPI) {
                warnings.push(`Image resolution (${dpi} DPI) is below the minimum recommended ${shared_1.MIN_PRINT_DPI} DPI for print. ` +
                    `For best results, use artwork at ${shared_1.RECOMMENDED_PRINT_DPI} DPI.`);
            }
            // Check dimensions against required print area
            if (input.requiredWidthMm && input.requiredHeightMm && width && height) {
                const targetDpi = (_a = input.targetDpi) !== null && _a !== void 0 ? _a : shared_1.RECOMMENDED_PRINT_DPI;
                const requiredWidthPx = Math.round((input.requiredWidthMm / 25.4) * targetDpi);
                const requiredHeightPx = Math.round((input.requiredHeightMm / 25.4) * targetDpi);
                if (width < requiredWidthPx || height < requiredHeightPx) {
                    warnings.push(`Image dimensions (${width}×${height}px) may be too small for the print area ` +
                        `(${input.requiredWidthMm}×${input.requiredHeightMm}mm at ${targetDpi} DPI requires ` +
                        `${requiredWidthPx}×${requiredHeightPx}px). Output may appear pixelated.`);
                }
            }
            return {
                valid: errors.length === 0,
                warnings,
                errors,
                metadata: {
                    widthPx: width,
                    heightPx: height,
                    format: imageMeta.format,
                    sizeBytes: input.sizeBytes,
                    hasAlpha,
                    colorSpace: space,
                },
            };
        }
        return {
            valid: errors.length === 0,
            warnings,
            errors,
            metadata: { sizeBytes: input.sizeBytes },
        };
    });
}
