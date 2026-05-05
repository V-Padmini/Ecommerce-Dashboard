// 🔹 CORE DATA TYPES

export interface Order {
  orderId: number;
  productId: number;
  customerId: number;
  paymentMethod: string;
  month: string;
}

export interface Product {
  productId: number;
  category: string;
  price: number;
}

export interface Customer {
  customerId: number;
  name: string;
  region: string;
}

// 🔹 MERGED DATA (STRICT + SAFE)

export interface MergedData {
  orderId: number;
  customerName: string;
  category: string;
  price: number; // always validated before use
  region: string;
  paymentMethod: string;
  month: string;
}

// 🔹 FILTER TYPES (STRONGER)

export type FilterValue = string | "All";

export interface FiltersType {
  category: FilterValue;
  region: FilterValue;
  paymentMethod: FilterValue;
  month: FilterValue;
}

// 🔹 GROUPED DATA TYPE (REUSABLE)

export type GroupedData = Record<string, number>;

// 🔹 ERROR TYPES (VERY IMPORTANT)

export interface AppErrorShape {
  name: string;
  message: string;
  statusCode?: number;
}

// Optional helper type for safer error handling
export type UnknownError = unknown;