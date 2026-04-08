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
exports.generateMockup = generateMockup;
exports.generateMockupSet = generateMockupSet;
const sharp_1 = __importDefault(require("sharp"));
const shared_1 = require("@rabot-pod/shared");
/**
 * Composite artwork onto a product base image to generate a mockup.
 *
 * The artwork is resized to fit the print area while maintaining aspect ratio,
 * then composited onto the base image at the specified position.
 */
function generateMockup(input) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c, _d;
        const { baseImagePath, artworkPath, printArea, outputFormat = "jpeg", quality = 92 } = input;
        // Resize artwork to fit within print area (maintain aspect ratio)
        const artworkBuffer = yield (0, sharp_1.default)(artworkPath)
            .resize(printArea.width, printArea.height, {
            fit: "inside",
            withoutEnlargement: false,
        })
            .toBuffer();
        // Get resized artwork metadata to center it in the print area
        const artworkMeta = yield (0, sharp_1.default)(artworkBuffer).metadata();
        const artworkWidth = (_a = artworkMeta.width) !== null && _a !== void 0 ? _a : printArea.width;
        const artworkHeight = (_b = artworkMeta.height) !== null && _b !== void 0 ? _b : printArea.height;
        // Center the artwork within the print area
        const offsetX = printArea.x + Math.floor((printArea.width - artworkWidth) / 2);
        const offsetY = printArea.y + Math.floor((printArea.height - artworkHeight) / 2);
        // Composite artwork onto base image
        const outputBuffer = yield (0, sharp_1.default)(baseImagePath)
            .composite([
            {
                input: artworkBuffer,
                left: (0, shared_1.clamp)(offsetX, 0, 9999),
                top: (0, shared_1.clamp)(offsetY, 0, 9999),
                blend: "over",
            },
        ])[outputFormat]({ quality })
            .toBuffer();
        const outputMeta = yield (0, sharp_1.default)(outputBuffer).metadata();
        return {
            buffer: outputBuffer,
            width: (_c = outputMeta.width) !== null && _c !== void 0 ? _c : 0,
            height: (_d = outputMeta.height) !== null && _d !== void 0 ? _d : 0,
            format: outputFormat,
            sizeBytes: outputBuffer.length,
        };
    });
}
/**
 * Generate multiple mockup views (e.g. front and back) in parallel
 */
function generateMockupSet(inputs) {
    return __awaiter(this, void 0, void 0, function* () {
        return Promise.all(inputs.map(generateMockup));
    });
}
