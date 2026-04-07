import sharp from "sharp";
import { mmToPx } from "@rabot-pod/shared";

export interface ResizeForPrintInput {
  inputPath: string;
  /** Target print area dimensions in mm */
  widthMm: number;
  heightMm: number;
  /** DPI for output (default 300) */
  dpi?: number;
  /** Whether to upscale if input is smaller than target */
  allowUpscale?: boolean;
}

export interface ResizedImage {
  buffer: Buffer;
  widthPx: number;
  heightPx: number;
  dpi: number;
  sizeBytes: number;
}

/**
 * Resize an artwork image to fit a print area specification.
 * Converts mm dimensions to pixels at the target DPI.
 */
export async function resizeForPrint(
  input: ResizeForPrintInput
): Promise<ResizedImage> {
  const { inputPath, widthMm, heightMm, dpi = 300, allowUpscale = true } = input;

  const targetWidthPx = mmToPx(widthMm, dpi);
  const targetHeightPx = mmToPx(heightMm, dpi);

  const buffer = await sharp(inputPath)
    .resize(targetWidthPx, targetHeightPx, {
      fit: "inside",
      withoutEnlargement: !allowUpscale,
    })
    .png()
    .toBuffer();

  const meta = await sharp(buffer).metadata();

  return {
    buffer,
    widthPx: meta.width ?? targetWidthPx,
    heightPx: meta.height ?? targetHeightPx,
    dpi,
    sizeBytes: buffer.length,
  };
}

/**
 * Generate a thumbnail from an image
 */
export async function generateThumbnail(
  inputPath: string,
  size = 400
): Promise<Buffer> {
  return sharp(inputPath)
    .resize(size, size, { fit: "cover", position: "center" })
    .jpeg({ quality: 80 })
    .toBuffer();
}
