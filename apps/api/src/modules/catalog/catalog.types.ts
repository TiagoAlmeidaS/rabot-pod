export type ProductCategory =
  | "apparel"
  | "accessories"
  | "packaging"
  | "labels";

export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  thumbnailUrl?: string;
  isActive: boolean;
  variants: ProductVariant[];
  printAreas: ProductPrintArea[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductVariant {
  id: string;
  productId: string;
  sku: string;
  color?: string;
  colorHex?: string;
  size?: string;
  material?: string;
  finish?: string;
  weightGrams?: number;
  isActive: boolean;
  mockupImageUrl?: string;
}

export interface ProductPrintArea {
  id: string;
  productId: string;
  name: string; // "front", "back", "left-chest", etc.
  widthMm: number;
  heightMm: number;
  widthPx: number; // at 300 DPI
  heightPx: number;
  previewOffsetX: number; // for mockup positioning
  previewOffsetY: number;
  previewWidth: number;
  previewHeight: number;
}

export interface CreateProductInput {
  name: string;
  description: string;
  category: ProductCategory;
  thumbnailUrl?: string;
}

export interface CreateVariantInput {
  productId: string;
  sku: string;
  color?: string;
  colorHex?: string;
  size?: string;
  material?: string;
  finish?: string;
  weightGrams?: number;
}

export interface ProductFilter {
  category?: ProductCategory;
  isActive?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}
