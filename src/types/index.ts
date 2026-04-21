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

export interface MergedData {
  orderId: number;
  customerName: string;
  category: string;
  price: number;
  region: string;
  paymentMethod: string;
  month: string;
}

export interface FiltersType {
  category: string;
  region: string;
  paymentMethod: string;
  month: string;
}