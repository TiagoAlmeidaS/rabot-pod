import sharp from "sharp";
import { clamp } from "@rabot-pod/shared";

export interface MockupCompositeInput {
  /** Path or URL to the product base image (e.g. white t-shirt photo) */
  baseImagePath: string;
  /** Artwork to composite onto the product */
  artworkPath: string;
  /** Position of the print area on the base image (in pixels) */
  printArea: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  /** Output format */
  outputFormat?: "jpeg" | "png" | "webp";
  /** Output quality (1-100) */
  quality?: number;
}

export interface MockupResult {
  buffer: Buffer;
  width: number;
  height: number;
  format: string;
  sizeBytes: number;
}

/**
 * Composite artwork onto a product base image to generate a mockup.
 *
 * The artwork is resized to fit the print area while maintaining aspect ratio,
 * then composited onto the base image at the specified position.
 */
export async function generateMockup(
  input: MockupCompositeInput
): Promise<MockupResult> {
  const { baseImagePath, artworkPath, printArea, outputFormat = "jpeg", quality = 92 } = input;

  // Resize artwork to fit within print area (maintain aspect ratio)
  const artworkBuffer = await sharp(artworkPath)
    .resize(printArea.width, printArea.height, {
      fit: "inside",
      withoutEnlargement: false,
    })
    .toBuffer();

  // Get resized artwork metadata to center it in the print area
  const artworkMeta = await sharp(artworkBuffer).metadata();
  const artworkWidth = artworkMeta.width ?? printArea.width;
  const artworkHeight = artworkMeta.height ?? printArea.height;

  // Center the artwork within the print area
  const offsetX = printArea.x + Math.floor((printArea.width - artworkWidth) / 2);
  const offsetY = printArea.y + Math.floor((printArea.height - artworkHeight) / 2);

  // Composite artwork onto base image
  const outputBuffer = await sharp(baseImagePath)
    .composite([
      {
        input: artworkBuffer,
        left: clamp(offsetX, 0, 9999),
        top: clamp(offsetY, 0, 9999),
        blend: "over",
      },
    ])
    [outputFormat]({ quality })
    .toBuffer();

  const outputMeta = await sharp(outputBuffer).metadata();

  return {
    buffer: outputBuffer,
    width: outputMeta.width ?? 0,
    height: outputMeta.height ?? 0,
    format: outputFormat,
    sizeBytes: outputBuffer.length,
  };
}

/**
 * Generate multiple mockup views (e.g. front and back) in parallel
 */
export async function generateMockupSet(
  inputs: MockupCompositeInput[]
): Promise<MockupResult[]> {
  return Promise.all(inputs.map(generateMockup));
}
