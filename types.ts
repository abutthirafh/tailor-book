// tailorbook/types.ts

export type ClothingType =
  "Kaftan" | "Agbada" | "Dress" | "Shirt" | "Trouser" | "Other";

export type OrderStatus =
  "Pending" | "In Progress" | "Ready" | "Completed" | "Cancelled";

export type PaymentStatus = "Unpaid" | "Partially Paid" | "Fully Paid";

export type CollectionStatus = "Collected" | "Not Collected" | "Delivered";

// 1. Customer record
export interface Customer {
  id: string;
  fullName: string;
  phoneNumber: string;
  address?: string;
  email?: string;
}

// 2. Tailoring order record
export interface TailoringOrder {
  id: string;
  customerId: string;
  clothingType: ClothingType;
  quantity: number;
  orderDate: string;
  dueDate: string;
  totalPrice: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  specialInstructions?: string;
}

// 3. Order progress record
export interface OrderProgress {
  id: string;
  orderId: string;
  stage: string;
  status: OrderStatus;
  updatedAt: string;
  notes?: string;
}

// 4. Collection and delivery record
export interface CollectionRecord {
  id: string;
  orderId: string;
  collectionStatus: CollectionStatus;
  collectionDate?: string;
  amountPaid: number;
  remainingBalance: number;
  notes?: string;
}

// Sample objects
export const sampleCustomer: Customer = {
  id: "CU001",
  fullName: "Ahmad Musa",
  phoneNumber: "08012345678",
  address: "Kano, Nigeria",
};

export const sampleOrder: TailoringOrder = {
  id: "TO001",
  customerId: "CU001",
  clothingType: "Kaftan",
  quantity: 2,
  orderDate: "2026-12-10",
  dueDate: "2026-12-20",
  totalPrice: 30000,
  status: "In Progress",
  paymentStatus: "Partially Paid",
};

export const sampleProgress: OrderProgress = {
  id: "OP001",
  orderId: "TO001",
  stage: "Sewing",
  status: "In Progress",
  updatedAt: "2026-12-17",
  notes: "Sewing is ongoing",
};

export const sampleCollection: CollectionRecord = {
  id: "CR001",
  orderId: "TO001",
  collectionStatus: "Not Collected",
  amountPaid: 15000,
  remainingBalance: 15000,
};
