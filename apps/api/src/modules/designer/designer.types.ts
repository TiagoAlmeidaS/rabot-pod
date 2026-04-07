export interface PrintArea {
  id: string;
  name: string; // e.g. "front", "back", "left-sleeve"
  widthPx: number;
  heightPx: number;
  widthMm: number;
  heightMm: number;
  dpi: number;
  offsetX: number;
  offsetY: number;
}

export interface DesignTemplate {
  id: string;
  name: string;
  productId: string;
  printAreas: PrintArea[];
  mockupImageUrl: string; // Base product photo for mockup compositing
  layers: TemplateLayer[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TemplateLayer {
  id: string;
  name: string;
  type: "artwork" | "text" | "background";
  printAreaId: string;
  zIndex: number;
  visible: boolean;
}

export interface Design {
  id: string;
  name: string;
  templateId: string;
  userId?: string;
  artworkLayers: ArtworkLayer[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ArtworkLayer {
  id: string;
  templateLayerId: string;
  artworkUrl: string;
  positionX: number;
  positionY: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
}

export interface MockupJob {
  id: string;
  designId: string;
  status: "queued" | "processing" | "completed" | "failed";
  resultUrl?: string;
  error?: string;
  createdAt: Date;
  completedAt?: Date;
}

export interface GenerateMockupInput {
  designId: string;
  templateId: string;
  variantId?: string; // for color-specific mockups
}
