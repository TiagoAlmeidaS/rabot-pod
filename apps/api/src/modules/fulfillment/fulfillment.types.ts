export type ShipmentStatus =
  | "label_created"
  | "picked_up"
  | "in_transit"
  | "out_for_delivery"
  | "delivered"
  | "exception"
  | "returned";

export type ReturnStatus =
  | "requested"
  | "approved"
  | "rejected"
  | "received"
  | "reprinting"
  | "resolved";

export type QCStatus = "pending" | "approved" | "rejected";

export interface Shipment {
  id: string;
  orderId: string;
  status: ShipmentStatus;
  carrier: string;
  trackingNumber: string;
  labelUrl: string;
  estimatedDeliveryDate?: Date;
  shippedAt?: Date;
  deliveredAt?: Date;
  events: ShipmentEvent[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ShipmentEvent {
  timestamp: Date;
  status: string;
  description: string;
  location?: string;
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  lineItemIds: string[];
  reason: string;
  status: ReturnStatus;
  resolution?: "refund" | "reprint" | "credit";
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface QCItem {
  id: string;
  orderId: string;
  lineItemId: string;
  status: QCStatus;
  reviewedBy?: string;
  reviewNotes?: string;
  reviewedAt?: Date;
  createdAt: Date;
}

export interface GenerateLabelInput {
  orderId: string;
  carrier: string;
  service: string;
  fromAddress: Address;
  toAddress: Address;
  parcel: Parcel;
}

export interface Address {
  name: string;
  company?: string;
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
}

export interface Parcel {
  weightGrams: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
}
