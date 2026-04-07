import sharp from "sharp";
import {
  MIN_PRINT_DPI,
  RECOMMENDED_PRINT_DPI,
  MAX_ARTWORK_SIZE_BYTES,
  SUPPORTED_ARTWORK_TYPES,
} from "@rabot-pod/shared";

export interface ArtworkValidationResult {
  valid: boolean;
  warnings: string[];
  errors: string[];
  metadata: {
    widthPx?: number;
    heightPx?: number;
    format?: string;
    sizeBytes: number;
    hasAlpha?: boolean;
    colorSpace?: string;
  };
}

export interface ValidateArtworkInput {
  filePath: string;
  sizeBytes: number;
  mimeType: string;
  /** Required minimum print area dimensions in mm */
  requiredWidthMm?: number;
  requiredHeightMm?: number;
  /** DPI to assume when checking resolution against mm requirements */
  targetDpi?: number;
}

/**
 * Validate artwork for print production.
 * Checks file type, size, dimensions, and resolution.
 * Returns warnings for quality issues that won't block production,
 * and errors for issues that must be fixed.
 */
export async function validateArtwork(
  input: ValidateArtworkInput
): Promise<ArtworkValidationResult> {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check file size
  if (input.sizeBytes > MAX_ARTWORK_SIZE_BYTES) {
    errors.push(
      `File size (${Math.round(input.sizeBytes / 1024 / 1024)}MB) exceeds the maximum allowed size (50MB).`
    );
  }

  // Check mime type
  const supportedTypes = SUPPORTED_ARTWORK_TYPES as readonly string[];
  if (!supportedTypes.includes(input.mimeType)) {
    errors.push(
      `File type "${input.mimeType}" is not supported. Use PNG, JPEG, SVG, or PDF.`
    );
  }

  // Get image metadata
  let imageMeta: sharp.Metadata | null = null;
  try {
    imageMeta = await sharp(input.filePath).metadata();
  } catch {
    errors.push("Could not read image file. The file may be corrupt.");
  }

  if (imageMeta) {
    const { width, height, density, hasAlpha, space } = imageMeta;

    // Check DPI (density metadata)
    const dpi = density ?? 72; // default to screen resolution if not set
    if (dpi < MIN_PRINT_DPI) {
      warnings.push(
        `Image resolution (${dpi} DPI) is below the minimum recommended ${MIN_PRINT_DPI} DPI for print. ` +
          `For best results, use artwork at ${RECOMMENDED_PRINT_DPI} DPI.`
      );
    }

    // Check dimensions against required print area
    if (input.requiredWidthMm && input.requiredHeightMm && width && height) {
      const targetDpi = input.targetDpi ?? RECOMMENDED_PRINT_DPI;
      const requiredWidthPx = Math.round(
        (input.requiredWidthMm / 25.4) * targetDpi
      );
      const requiredHeightPx = Math.round(
        (input.requiredHeightMm / 25.4) * targetDpi
      );

      if (width < requiredWidthPx || height < requiredHeightPx) {
        warnings.push(
          `Image dimensions (${width}×${height}px) may be too small for the print area ` +
            `(${input.requiredWidthMm}×${input.requiredHeightMm}mm at ${targetDpi} DPI requires ` +
            `${requiredWidthPx}×${requiredHeightPx}px). Output may appear pixelated.`
        );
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
}
